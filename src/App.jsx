import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "../src/components/Layout";

import Dashboard from "../src/Pages/Dashboard";
import Users from "../src/Pages/Users";
import Products from "../src/Pages/Products";
import Orders from "../src/Pages/Orders";

import "./styles/index.css";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/users" element={<Users />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/orders" element={<Orders />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;