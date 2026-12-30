
import type { Request, Response } from "express";

import {
    getOrders,
    getOrderSummary,
    createOrder,
    updateOrder,
    deleteOrder
} from "../Models/OrdersModels";

// Listar pedidos
export function listOrders(req: Request, res: Response) {
    try {
        return res.status(200).json(getOrders());
    } catch (error) {
        console.error("Erro ao listar pedidos:", error);

        return res.status(500).json({
            message: "Erro interno ao buscar pedidos."
        });
    }
}

// Resumo para o Dashboard
export function orderSummary(req: Request, res: Response) {
    try {
        return res.status(200).json(getOrderSummary());
    } catch (error) {
        console.error("Erro ao buscar resumo:", error);

        return res.status(500).json({
            message: "Erro ao buscar resumo dos pedidos."
        });
    }
}

// Criar pedido
export function registerOrder(req: Request, res: Response) {
    try {
        const { user_id, product_id, quantity } = req.body;

        if (
            !Number.isInteger(user_id) || user_id <= 0 ||
            !Number.isInteger(product_id) || product_id <= 0 ||
            !Number.isInteger(quantity) || quantity <= 0
        ) {
            return res.status(400).json({
                message: "Informe usuário, produto e quantidade válidos."
            });
        }

        const id = createOrder(user_id, product_id, quantity);

        return res.status(201).json({
            message: "Pedido criado com sucesso.",
            id
        });

    } catch (error) {
        console.error("Erro ao criar pedido:", error);

        if (error instanceof Error) {
            const messages: Record<string, string> = {
                PRODUCT_NOT_FOUND: "Produto não encontrado.",
                USER_NOT_FOUND: "Usuário não encontrado.",
                INSUFFICIENT_STOCK: "Estoque insuficiente."
            };

            if (messages[error.message]) {
                return res.status(
                    error.message === "INSUFFICIENT_STOCK" ? 409 : 404
                ).json({ message: messages[error.message] });
            }
        }

        return res.status(500).json({
            message: "Erro interno ao criar pedido."
        });
    }
}

// Editar pedido
export function editOrder(req: Request, res: Response) {
    try {
        const id = Number(req.params.id);
        const { user_id, product_id, quantity } = req.body;

        if (
            !Number.isInteger(id) || id <= 0 ||
            !Number.isInteger(user_id) || user_id <= 0 ||
            !Number.isInteger(product_id) || product_id <= 0 ||
            !Number.isInteger(quantity) || quantity <= 0
        ) {
            return res.status(400).json({
                message: "Dados do pedido inválidos."
            });
        }

        updateOrder(id, user_id, product_id, quantity);

        return res.status(200).json({
            message: "Pedido atualizado com sucesso."
        });

    } catch (error) {
        console.error("Erro ao editar pedido:", error);

        if (error instanceof Error) {
            const messages: Record<string, string> = {
                ORDER_NOT_FOUND: "Pedido não encontrado.",
                PRODUCT_NOT_FOUND: "Produto não encontrado.",
                USER_NOT_FOUND: "Usuário não encontrado.",
                INSUFFICIENT_STOCK: "Estoque insuficiente."
            };

            if (messages[error.message]) {
                const status = error.message === "INSUFFICIENT_STOCK"
                    ? 409
                    : 404;

                return res.status(status).json({
                    message: messages[error.message]
                });
            }
        }

        return res.status(500).json({
            message: "Erro interno ao editar pedido."
        });
    }
}

// Excluir pedido
export function removeOrder(req: Request, res: Response) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "ID do pedido inválido."
            });
        }

        deleteOrder(id);

        return res.status(200).json({
            message: "Pedido excluído com sucesso."
        });

    } catch (error) {
        console.error("Erro ao excluir pedido:", error);

        if (
            error instanceof Error &&
            error.message === "ORDER_NOT_FOUND"
        ) {
            return res.status(404).json({
                message: "Pedido não encontrado."
            });
        }

        return res.status(500).json({
            message: "Erro interno ao excluir pedido."
        });
    }
}
