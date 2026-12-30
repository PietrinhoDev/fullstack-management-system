import { Request, Response } from "express";
import bcrypt from "bcryptjs";

import {
    createUser,
    getUsers,
    updateUser,
    deleteUser
} from "../Models/UsersModels";
import { getOrders } from "../Models/OrdersModels";

// Valida nome e e-mail
function isValidUser(name: unknown, email: unknown): boolean {
    return typeof name === "string" && name.trim() !== "" &&
        typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

// CREATE
export function registerUser(req: Request, res: Response): void {
    const { name, email, password } = req.body;

    if (!isValidUser(name, email) || typeof password !== "string" || !password) {
        res.status(400).json({
            message: "Informe nome, e-mail e senha válidos."
        });
        return;
    }

    try {
        const hashedPassword = bcrypt.hashSync(password, 10);

        const result = createUser(name.trim(), email.trim(), hashedPassword);

        res.status(201).json({
            message: "Usuário cadastrado!",
            id: Number(result.lastInsertRowid)
        });

    } catch (error) {
        res.status(409).json({
            message: "Não foi possível cadastrar o usuário."
        });
    }
}

// READ
export function listUsers(req: Request, res: Response): void {
    try {
        const users = getUsers();

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: "Erro ao buscar usuários."
        });
    }
}

// UPDATE
export function editUser(req: Request, res: Response): void {
    const id = Number(req.params.id);
    const { name, email } = req.body;

    if (!Number.isInteger(id) || id <= 0 || !isValidUser(name, email)) {
        res.status(400).json({
            message: "Dados inválidos."
        });
        return;
    }

    try {
        const result = updateUser(id, name.trim(), email.trim());

        if (result.changes === 0) {
            res.status(404).json({
                message: "Usuário não encontrado."
            });
            return;
        }

        res.status(200).json({
            message: "Usuário atualizado!"
        });

    } catch (error) {
        if ((error as { code?: string }).code === "SQLITE_CONSTRAINT_UNIQUE") {
            res.status(409).json({
                message: "Este e-mail já está em uso."
            });
            return;
        }

        res.status(500).json({
            message: "Erro ao atualizar usuário."
        });
    }
}

// DELETE
export function removeUser(req: Request, res: Response): void {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({
            message: "ID inválido."
        });
        return;
    }

    try {
        if (getOrders().some((order) => (order as { user_id: number }).user_id === id)) {
            res.status(409).json({
                message: "Este usuário tem pedidos. Exclua os pedidos antes."
            });
            return;
        }

        const result = deleteUser(id);

        if (result.changes === 0) {
            res.status(404).json({
                message: "Usuário não encontrado."
            });
            return;
        }

        res.status(200).json({
            message: "Usuário excluído!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Erro ao excluir usuário."
        });
    }
}
