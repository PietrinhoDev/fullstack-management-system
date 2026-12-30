import express from "express";
import cors from "cors";
import UsersRoutes from "./src/Backend/Routes/UsersRoutes.routes";
import ProductRoutes from "./src/Backend/Routes/ProductRoutes.routes";
import OrdersRoutes from "./src/Backend/Routes/OrdersRoutes.routes";

const
 app = express();

app.use(cors());
app.use(express.json());

app.use("/users", UsersRoutes);
app.use("/products", ProductRoutes);
app.use("/orders", OrdersRoutes);


app.listen(3000, () => {
    console.log("Servidor iniciado na porta 3000");
});