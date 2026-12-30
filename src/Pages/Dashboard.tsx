
import { useEffect, useState } from "react";

type User = {
    id: number;
    name: string;
    email: string;
};

type Product = {
    id: number;
    name: string;
    price: number;
    stock: number;
};

type Orders = {
    userId: number,
    productId: number,
    quantity: number
};

type OrderSummary = {
  totalOrders: number;
  totalValue: number;
};

export default function Dashboard() {
    const [totalUsers, setTotalUsers] = useState(0);
    const [totalProducts, setTotalProducts] = useState(0);
    const [totalOrders, setTotalOrders] = useState(0);
    const [totalValue, setTotalValue] = useState(0);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchDashboardData() {
            try {
                const response = await fetch("http://localhost:3000/users");

                if (!response.ok) {
                    throw new Error("Erro ao buscar usuários.");
                }

                const users: User[] = await response.json();
                setTotalUsers(users.length);

            } catch (error) {
                console.error("Erro no Dashboard:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchDashboardData();
    }, []);

     useEffect(() => {
        async function fetchDashboardData() {
            try {
                const response = await fetch("http://localhost:3000/products");

                if (!response.ok) {
                    throw new Error("Erro ao buscar produtos.");
                }

                const products: Product[] = await response.json();
                setTotalProducts(products.length);

            } catch (error) {
                console.error("Erro no Dashboard:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchDashboardData();
    }, []);

    useEffect(() => {
        async function fetchDashboardData() {
            try {
               const ordersResponse = await fetch(
  "http://localhost:3000/orders/summary"
);

if (!ordersResponse.ok) {
  throw new Error("Erro ao buscar resumo dos pedidos.");
}

const orderSummary: OrderSummary = await ordersResponse.json();

setTotalOrders(orderSummary.totalOrders);
setTotalValue(orderSummary.totalValue);
            } catch (error) {
                console.error("Erro no Dashboard:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchDashboardData();
    }, []);

    return (
        <div>
            <div className="page-heading">
                <div>
                    <h1>Dashboard</h1>
                    <p>Visão geral do seu sistema.</p>
                </div>
            </div>

            <div className="dashboard-grid">
                <div className="dashboard-card">
                    <span>Total de usuários</span>
                    <h2>{loading ? "..." : totalUsers}</h2>
                    <p>Usuários cadastrados</p>
                </div>

                <div className="dashboard-card">
                    <span>total produtos</span>
                    <h2>{loading ? "..." : totalProducts}</h2>
                    <p>Produtos cadastrados</p>
                </div>

                <div className="dashboard-card">
                    <span>Total de pedidos</span>
                    <h2>{loading ? "..." : totalOrders}</h2>
                    <p>Pedidos em Destaque</p>
                </div>

                <div className="dashboard-card">
                    <span>Valor dos pedidos</span>
                    <h2>
  {totalValue.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })}
</h2>
                </div>
            </div>
        </div>
    );
}
