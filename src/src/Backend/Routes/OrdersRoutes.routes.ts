
import { Router } from "express";

import {
    listOrders,
    orderSummary,
    registerOrder,
    editOrder,
    removeOrder
} from "../Controllers/OrdersControllers";

const router = Router();

router.get("/", listOrders);
router.get("/summary", orderSummary);

router.post("/", registerOrder);
router.put("/:id", editOrder);
router.delete("/:id", removeOrder);

export default router;
