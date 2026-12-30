
import db from "../../DB/db_connection";

export function getOrders() {
    return db.prepare(`
        SELECT
            orders.id,
            orders.user_id,
            users.name AS user_name,
            orders.product_id,
            products.name AS product_name,
            orders.quantity,
            orders.total
        FROM orders
        LEFT JOIN users ON orders.user_id = users.id
        LEFT JOIN products ON orders.product_id = products.id
        ORDER BY orders.id DESC
    `).all();
}

export function getOrderSummary() {
    return db.prepare(`
        SELECT
            COUNT(*) AS totalOrders,
            COALESCE(SUM(total), 0) AS totalValue
        FROM orders
    `).get();
}

// Criar pedido
export function createOrder(
    userId: number,
    productId: number,
    quantity: number
) {
    const transaction = db.transaction(() => {
        const product = db.prepare(`
            SELECT id, price, stock
            FROM products
            WHERE id = ?
        `).get(productId) as
            | { id: number; price: number; stock: number }
            | undefined;

        if (!product) {
            throw new Error("PRODUCT_NOT_FOUND");
        }

        if (product.stock < quantity) {
            throw new Error("INSUFFICIENT_STOCK");
        }

        const user = db.prepare(`
            SELECT id FROM users WHERE id = ?
        `).get(userId);

        if (!user) {
            throw new Error("USER_NOT_FOUND");
        }

        const total = product.price * quantity;

        db.prepare(`
            UPDATE products
            SET stock = stock - ?
            WHERE id = ?
        `).run(quantity, productId);

        const result = db.prepare(`
            INSERT INTO orders (user_id, product_id, quantity, total)
            VALUES (?, ?, ?, ?)
        `).run(userId, productId, quantity, total);

        return Number(result.lastInsertRowid);
    });

    return transaction();
}

// Atualizar pedido
export function updateOrder(
    id: number,
    userId: number,
    productId: number,
    quantity: number
) {
    const transaction = db.transaction(() => {
        const oldOrder = db.prepare(`
            SELECT id, product_id, quantity
            FROM orders
            WHERE id = ?
        `).get(id) as
            | { id: number; product_id: number; quantity: number }
            | undefined;

        if (!oldOrder) {
            throw new Error("ORDER_NOT_FOUND");
        }

        const user = db.prepare(`
            SELECT id FROM users WHERE id = ?
        `).get(userId);

        if (!user) {
            throw new Error("USER_NOT_FOUND");
        }

        const product = db.prepare(`
            SELECT id, price, stock
            FROM products
            WHERE id = ?
        `).get(productId) as
            | { id: number; price: number; stock: number }
            | undefined;

        if (!product) {
            throw new Error("PRODUCT_NOT_FOUND");
        }

        // Devolve ao estoque a quantidade do pedido antigo.
        db.prepare(`
            UPDATE products
            SET stock = stock + ?
            WHERE id = ?
        `).run(oldOrder.quantity, oldOrder.product_id);

        // Confere e desconta a nova quantidade.
        const stockUpdate = db.prepare(`
            UPDATE products
            SET stock = stock - ?
            WHERE id = ? AND stock >= ?
        `).run(quantity, productId, quantity);

        if (stockUpdate.changes === 0) {
            throw new Error("INSUFFICIENT_STOCK");
        }

        const total = product.price * quantity;

        db.prepare(`
            UPDATE orders
            SET user_id = ?, product_id = ?, quantity = ?, total = ?
            WHERE id = ?
        `).run(userId, productId, quantity, total, id);
    });

    transaction();
}

// Excluir pedido
export function deleteOrder(id: number) {
    const transaction = db.transaction(() => {
        const order = db.prepare(`
            SELECT product_id, quantity
            FROM orders
            WHERE id = ?
        `).get(id) as
            | { product_id: number; quantity: number }
            | undefined;

        if (!order) {
            throw new Error("ORDER_NOT_FOUND");
        }

        // Devolve os itens ao estoque.
        db.prepare(`
            UPDATE products
            SET stock = stock + ?
            WHERE id = ?
        `).run(order.quantity, order.product_id);

        db.prepare(`
            DELETE FROM orders
            WHERE id = ?
        `).run(id);
    });

    transaction();
}
