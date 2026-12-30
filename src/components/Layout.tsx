
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
    return (
        <div className="app-layout">
            <Sidebar />

            <main className="main-content">
                <header className="topbar">
                    <div>
                        <span className="topbar-label">WORKSPACE / ADMIN</span>
                        <h2>Painel administrativo</h2>
                    </div>

                    <div className="admin-profile">
                        <div className="avatar">A</div>
                        <div>
                            <strong>Administrador</strong>
                            <span>Admin</span>
                        </div>
                    </div>
                </header>

                <section className="page-content">
                    <Outlet />
                </section>
            </main>
        </div>
    );
}
