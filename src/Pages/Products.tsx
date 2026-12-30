
import { useEffect, useState, type FormEvent } from "react";
type Product = {
    id: number;
    name: string;
    price: number;
    stock: number;
};

export default function Products() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [saving, setSaving] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        stock: ""
    });

    const [editingProduct, setEditingProduct] = useState<number | null>(null);

    async function fetchProducts() {
        try {
            const response = await fetch("http://localhost:3000/products");

            if (!response.ok) {
                throw new Error("Erro ao buscar produtos.");
            }

            const data: Product[] = await response.json();
            setProducts(data);
            setError("");
        } catch (error) {
            setError("Não foi possível carregar os produtos.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    async function handleCreateProduct(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setSaving(true);

        try {
            const response = await fetch("http://localhost:3000/products", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: formData.name,
                    price: Number(formData.price),
                    stock: Number(formData.stock)
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erro ao cadastrar produto.");
            }

            setFormData({ name: "", price: "", stock: "" });
            setShowForm(false);
            await fetchProducts();

        } catch (error) {
            alert(error instanceof Error ? error.message : "Erro inesperado.");
        } finally {
            setSaving(false);
        }
    }

    function handleEditClick(product: Product) {
        setEditingProduct(product.id);

        setFormData({
            name: product.name,
            price: String(product.price),
            stock: String(product.stock)
        });

        setShowForm(true);
    }

    async function handleUpdateProduct(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (editingProduct === null) return;

        setSaving(true);

        try {
            const response = await fetch(
                `http://localhost:3000/products/${editingProduct}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: formData.name,
                        price: Number(formData.price),
                        stock: Number(formData.stock)
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erro ao atualizar produto.");
            }

            setShowForm(false);
            setEditingProduct(null);
            setFormData({ name: "", price: "", stock: "" });

            await fetchProducts();

        } catch (error) {
            alert(error instanceof Error ? error.message : "Erro inesperado.");
        } finally {
            setSaving(false);
        }
    }

    function handleCancelForm() {
        setShowForm(false);
        setEditingProduct(null);
        setFormData({ name: "", price: "", stock: "" });
    }

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div>
            <div className="page-heading">
                <div>
                    <h1>Produtos</h1>
                    <p>Gerencie os produtos cadastrados no sistema.</p>
                </div>

                <button
                    className="primary-button"
                    onClick={() => setShowForm(true)}
                >
                    + Novo produto
                </button>
            </div>

            {showForm && (
                <form
                    className="user-form"
                    onSubmit={editingProduct !== null ? handleUpdateProduct : handleCreateProduct}
                >
                    <h2>{editingProduct !== null ? "Editar produto" : "Novo produto"}</h2>        <h2>Novo produto</h2>

                    <input
                        type="text"
                        placeholder="Nome do produto"
                        value={formData.name}
                        onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                        }
                        required
                    />

                    <input
                        type="number"
                        placeholder="Preço"
                        min="0.01"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) =>
                            setFormData({ ...formData, price: e.target.value })
                        }
                        required
                    />

                    <input
                        type="number"
                        placeholder="Estoque"
                        min="0"
                        step="1"
                        value={formData.stock}
                        onChange={(e) =>
                            setFormData({ ...formData, stock: e.target.value })
                        }
                        required
                    />

                    <button
                        type="button"
                        className="action-button"
                        onClick={handleCancelForm}
                    >
                        Cancelar
                    </button>

                    <button type="submit" className="primary-button" disabled={saving}>
                        {saving
                            ? "Salvando..."
                            : editingProduct !== null
                                ? "Salvar alterações"
                                : "Cadastrar produto"}
                    </button>
                </form>
            )}

            <div className="table-container">
                <div className="table-header">
                    <h2>Todos os produtos</h2>
                    <span>{products.length} produtos</span>
                </div>

                {loading ? (
                    <p>Carregando produtos...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : products.length === 0 ? (
                    <p>Nenhum produto cadastrado.</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Produto</th>
                                <th>Preço</th>
                                <th>Estoque</th>
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id}>
                                    <td>#{product.id}</td>
                                    <td>{product.name}</td>
                                    <td>
                                        {product.price.toLocaleString("pt-BR", {
                                            style: "currency",
                                            currency: "BRL"
                                        })}
                                    </td>
                                    <td>{product.stock} unidades</td>
                                    <td>
                                        <button
                                            className="action-button edit-button"
                                            onClick={() => handleEditClick(product)}
                                        >
                                            Editar
                                        </button>

                                        <button className="action-button delete-button">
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
