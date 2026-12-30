
import { Router } from "express";

import {
    registerUser,
    listUsers,
    editUser,
    removeUser
} from "../Controllers/UsersControllers";

const router = Router();

// GET - Listar usuários
router.get("/", listUsers);

// POST - Cadastrar usuário
router.post("/", registerUser);

// PUT - Atualizar usuário
router.put("/:id", editUser);

// DELETE - Excluir usuário
router.delete("/:id", removeUser);

export default router;
