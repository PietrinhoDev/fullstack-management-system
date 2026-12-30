
import db from "../../DB/db_connection";

export function getProducts() {
    return db.prepare(`
        SELECT id, name, price, stock
        FROM products
        ORDER BY id DESC
    `).all();
}

export function createProduct(
    name: string,
    price: number,
    stock: number
) {
    const result = db.prepare(`
        INSERT INTO products (name, price, stock)
        VALUES (?, ?, ?)
    `).run(name, price, stock);

    return result.lastInsertRowid;
}

export function updateProduct(
    id: number,
    name: string,
    price: number,
    stock: number
) {
    return db.prepare(`
        UPDATE products
        SET name = ?, price = ?, stock = ?
        WHERE id = ?
    `).run(name, price, stock, id);
}
