
import { useEffect, useState, type FormEvent } from "react";

type Order = {
    id: number;
    user_id: number;
    user_name: string;
    product_id: number;
    product_name: string;
    quantity: number;
    total: number;
};

type User = {
    id: number;
    name: string;
};

type Product = {
    id: number;
    name: string;
    price: number;
    stock: number;
};

export default function Orders() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [products, setProducts] = useState<Product[]>([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [editingOrder, setEditingOrder] = useState<number | null>(null);

    const [formData, setFormData] = useState({
        user_id: "",
        product_id: "",
        quantity: "1"
    });

    async function fetchData() {
        try {
            setError("");

            const [ordersResponse, usersResponse, productsResponse] =
                await Promise.all([
                    fetch("http://localhost:3000/orders"),
                    fetch("http://localhost:3000/users"),
                    fetch("http://localhost:3000/products")
                ]);

            if (
                !ordersResponse.ok ||
                !usersResponse.ok ||
                !productsResponse.ok
            ) {
                throw new Error("Erro ao carregar os dados.");
            }

            const ordersData: Order[] = await ordersResponse.json();
            const usersData: User[] = await usersResponse.json();
            const productsData: Product[] = await productsResponse.json();

            setOrders(ordersData);
            setUsers(usersData);
            setProducts(productsData);

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Erro inesperado ao carregar pedidos."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    function resetForm() {
        setShowForm(false);
        setEditingOrder(null);
        setFormData({
            user_id: "",
            product_id: "",
            quantity: "1"
        });
    }

    function handleEditClick(order: Order) {
        setEditingOrder(order.id);

        setFormData({
            user_id: String(order.user_id),
            product_id: String(order.product_id),
            quantity: String(order.quantity)
        });

        setShowForm(true);
    }

    async function handleSubmitOrder(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (
            !formData.user_id ||
            !formData.product_id ||
            Number(formData.quantity) < 1
        ) {
            alert("Preencha todos os campos corretamente.");
            return;
        }

        setSaving(true);

        try {
            const isEditing = editingOrder !== null;

            const response = await fetch(
                isEditing
                    ? `http://localhost:3000/orders/${editingOrder}`
                    : "http://localhost:3000/orders",
                {
                    method: isEditing ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        user_id: Number(formData.user_id),
                        product_id: Number(formData.product_id),
                        quantity: Number(formData.quantity)
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Não foi possível salvar o pedido."
                );
            }

            resetForm();
            await fetchData();

        } catch (error) {
            alert(
                error instanceof Error
                    ? error.message
                    : "Erro inesperado."
            );
        } finally {
            setSaving(false);
        }
    }

    async function handleDeleteOrder(id: number) {
        const confirmed = window.confirm(
            "Tem certeza que deseja excluir este pedido?"
        );

        if (!confirmed) return;

        try {
            const response = await fetch(
                `http://localhost:3000/orders/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Não foi possível excluir o pedido."
                );
            }

            await fetchData();

        } catch (error) {
            alert(
                error instanceof Error
                    ? error.message
                    : "Erro inesperado."
            );
        }
    }

    return (
        <div>
            <div className="page-heading">
                <div>
                    <h1>Pedidos</h1>
                    <p>Gerencie os pedidos realizados no sistema.</p>
                </div>

                <button
                    className="primary-button"
                    onClick={() => {
                        resetForm();
                        setShowForm(true);
                    }}
                >
                    + Novo pedido
                </button>
            </div>

            {showForm && (
                <form
                    className="order-form"
                    onSubmit={handleSubmitOrder}
                >
                    <h2>
                        {editingOrder !== null
                            ? "Editar pedido"
                            : "Novo pedido"}
                    </h2>

                    <div className="order-form-grid">
                        <label>
                            Usuário

                            <select
                                value={formData.user_id}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        user_id: e.target.value
                                    })
                                }
                                required
                            >
                                <option value="">Selecione um usuário</option>

                                {users.map((user) => (
                                    <option
                                        key={user.id}
                                        value={user.id}
                                    >
                                        {user.name}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label>
                            Produto

                            <select
                                value={formData.product_id}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        product_id: e.target.value
                                    })
                                }
                                required
                            >
                                <option value="">Selecione um produto</option>

                                {products.map((product) => (
                                    <option
                                        key={product.id}
                                        value={product.id}
                                    >
                                        {product.name} (estoque: {product.stock}) — {product.price.toLocaleString(
                                            "pt-BR",
                                            {
                                                style: "currency",
                                                currency: "BRL"
                                            }
                                        )}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label>
                            Quantidade

                            <input
                                type="number"
                                min="1"
                                step="1"
                                value={formData.quantity}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        quantity: e.target.value
                                    })
                                }
                                required
                            />
                        </label>
                    </div>

                    <div className="order-form-actions">
                        <button
                            type="button"
                            className="action-button"
                            onClick={resetForm}
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            className="primary-button"
                            disabled={saving}
                        >
                            {saving
                                ? "Salvando..."
                                : editingOrder !== null
                                    ? "Salvar alterações"
                                    : "Criar pedido"}
                        </button>
                    </div>
                </form>
            )}

            <div className="table-container">
                <div className="table-header">
                    <h2>Todos os pedidos</h2>
                    <span>{orders.length} pedidos</span>
                </div>

                {loading ? (
                    <p className="orders-message">
                        Carregando pedidos...
                    </p>
                ) : error ? (
                    <p className="orders-message orders-error">
                        {error}
                    </p>
                ) : orders.length === 0 ? (
                    <p className="orders-message">
                        Nenhum pedido cadastrado.
                    </p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Usuário</th>
                                <th>Produto</th>
                                <th>Quantidade</th>
                                <th>Valor total</th>
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody>
                            {orders.map((order) => (
                                <tr key={order.id}>
                                    <td>#{order.id}</td>
                                    <td>{order.user_name}</td>
                                    <td>{order.product_name}</td>
                                    <td>{order.quantity}</td>
                                    <td>
                                        {order.total.toLocaleString(
                                            "pt-BR",
                                            {
                                                style: "currency",
                                                currency: "BRL"
                                            }
                                        )}
                                    </td>
                                    <td>
                                        <button
                                            className="action-button edit-button"
                                            onClick={() =>
                                                handleEditClick(order)
                                            }
                                        >
                                            Editar
                                        </button>

                                        <button
                                            className="action-button delete-button"
                                            onClick={() =>
                                                handleDeleteOrder(order.id)
                                            }
                                        >
                                            Excluir
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
