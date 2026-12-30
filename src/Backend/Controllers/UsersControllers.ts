import { Request, Response } from "express";
import bcrypt from "bcryptjs";

import {
    createUser,
    getUsers,
    updateUser,
    deleteUser
} from "../Models/UsersModels";

// CREATE
export function registerUser(req: Request, res: Response): void {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        res.status(400).json({
            message: "Preencha todos os campos."
        });
        return;
    }

    try {
        const hashedPassword = bcrypt.hashSync(password, 10);

        const result = createUser(name, email, hashedPassword);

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

    if (!Number.isInteger(id) || id <= 0 || !name || !email) {
        res.status(400).json({
            message: "Dados inválidos."
        });
        return;
    }

    try {
        const result = updateUser(id, name, email);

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
