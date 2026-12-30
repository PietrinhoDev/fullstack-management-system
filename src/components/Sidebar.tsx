
import { NavLink } from "react-router-dom";

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-icon">D</div>
                <div>
                    <h2>DataPanel</h2>
                    <span>Management System</span>
                </div>
            </div>

            <span className="menu-label">MENU PRINCIPAL</span>

            <nav className="navigation">
                <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                    <span>⌂</span> Dashboard
                </NavLink>

                <NavLink to="/users" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                    <span>♙</span> Usuários
                </NavLink>

                <NavLink to="/products" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                    <span>▦</span> Produtos
                </NavLink>

                <NavLink to="/orders" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                    <span>▤</span> Pedidos
                </NavLink>
            </nav>

            <div className="sidebar-footer">
                <span className="status-dot"></span>
                Sistema operacional
            </div>
        </aside>
    );
}
