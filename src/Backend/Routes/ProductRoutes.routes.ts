
import { Router } from "express";
import {
    listProducts,
    registerProduct,
    editProduct
} from "../Controllers/ProductControllers";

const router = Router();

router.get("/", listProducts);
router.post("/", registerProduct);
router.put("/:id", editProduct);

export default router;
