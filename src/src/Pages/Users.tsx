
import { useEffect, useState, type FormEvent } from "react";

type User = {
    id: number;
    name: string;
    email: string;
};

export default function Users() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingUser, setEditingUser] = useState<number | null>(null);

    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [saving, setSaving] = useState(false);

    async function fetchUsers() {
        try {
            const response = await fetch("http://localhost:3000/users");

            if (!response.ok) {
                throw new Error("Erro ao buscar usuários.");
            }

            const data: User[] = await response.json();

            setUsers(data);

        } catch (error) {
            setError("Não foi possível carregar os usuários.");
            console.error(error);

        } finally {
            setLoading(false);
        }
    }

    async function handleCreateUser(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setSaving(true);

        try {
            const response = await fetch("http://localhost:3000/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erro ao cadastrar usuário.");
            }

            setFormData({
                name: "",
                email: "",
                password: ""
            });

            setShowForm(false);

            await fetchUsers();

        } catch (error) {
            alert(error instanceof Error ? error.message : "Erro inesperado.");
        } finally {
            setSaving(false);
        }
    }

    function handleEditClick(user: User) {
        setEditingUser(user.id);

        setFormData({
            name: user.name,
            email: user.email,
            password: ""
        });

        setShowForm(true);
    }

    async function handleUpdateUser(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (editingUser === null) return;

        setSaving(true);

        try {
            const response = await fetch(
                `http://localhost:3000/users/${editingUser}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: formData.name,
                        email: formData.email
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erro ao atualizar usuário.");
            }

            setShowForm(false);
            setEditingUser(null);

            setFormData({
                name: "",
                email: "",
                password: ""
            });

            await fetchUsers();

        } catch (error) {
            alert(error instanceof Error ? error.message : "Erro inesperado.");
        } finally {
            setSaving(false);
        }
    }

    function handleCancelForm() {
        setShowForm(false);
        setEditingUser(null);

        setFormData({
            name: "",
            email: "",
            password: ""
        });
    }

    async function handleDeleteUser(id: number) {
        const confirmed = window.confirm(
            "Tem certeza que deseja excluir este usuário?"
        );

        if (!confirmed) return;

        try {
            const response = await fetch(`http://localhost:3000/users/${id}`, {
                method: "DELETE"
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erro ao excluir usuário.");
            }

            await fetchUsers();

        } catch (error) {
            alert(error instanceof Error ? error.message : "Erro inesperado.");
        }
    }

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div>
            <div className="page-heading">
                <div>
                    <span className="eyebrow">GERENCIAMENTO</span>
                    <h1>Usuários</h1>
                    <p>Gerencie os usuários cadastrados no sistema.</p>
                </div>

                <button
                    className="primary-button"
                    onClick={() => setShowForm(true)}
                >
                    + Novo usuário
                </button>
            </div>

            {showForm && (
                <form
                    className="user-form"
                    onSubmit={editingUser !== null ? handleUpdateUser : handleCreateUser}
                >
                    <h2>{editingUser !== null ? "Editar usuário" : "Novo usuário"}</h2>

                    <label>Nome completo</label>
                    <input
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                        }
                        required
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                        }
                        required
                    />

                    <label>Senha</label>
                    <input
                        type="password"
                        value={formData.password}
                        onChange={(e) =>
                            setFormData({ ...formData, password: e.target.value })
                        }
                        required
                    />

                    <div className="form-actions">
                        <button type="button" onClick={handleCancelForm}>
                            Cancelar
                        </button>

                        <button type="submit" disabled={saving}>
                            {saving
                                ? "Salvando..."
                                : editingUser !== null
                                    ? "Salvar alterações"
                                    : "Cadastrar usuário"}
                        </button>
                    </div>
                </form>
            )}

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>NOME</th>
                            <th>EMAIL</th>
                            <th>AÇÕES</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={4} className="empty-state">
                                    Carregando usuários...
                                </td>
                            </tr>
                        ) : error ? (
                            <tr>
                                <td colSpan={4} className="empty-state">
                                    {error}
                                </td>
                            </tr>
                        ) : users.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="empty-state">
                                    Nenhum usuário cadastrado.
                                </td>
                            </tr>
                        ) : (
                            users.map((user) => (
                                <tr key={user.id}>
                                    <td>#{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>
                                        <button
                                            className="action-button edit-button"
                                            onClick={() => handleEditClick(user)}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            className="action-button delete-button"
                                            onClick={() => handleDeleteUser(user.id)}
                                        >
                                            Excluir
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
