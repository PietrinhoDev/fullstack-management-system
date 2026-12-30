
import type { Request, Response } from "express";
import {
    getProducts,
    createProduct,
    updateProduct
} from "../Models/ProductModels";

export function listProducts(req: Request, res: Response) {
    try {
        const products = getProducts();
        return res.status(200).json(products);
    } catch (error) {
        console.error("Erro ao listar produtos:", error);
        return res.status(500).json({
            message: "Erro interno ao buscar produtos."
        });
    }
}

export function registerProduct(req: Request, res: Response) {
    try {
        const { name, price, stock } = req.body;

        if (
            typeof name !== "string" ||
            !name.trim() ||
            !Number.isFinite(price) ||
            price <= 0 ||
            !Number.isInteger(stock) ||
            stock < 0
        ) {
            return res.status(400).json({
                message: "Dados do produto inválidos."
            });
        }

        const id = createProduct(name.trim(), price, stock);

        return res.status(201).json({
            message: "Produto cadastrado com sucesso.",
            id
        });

    } catch (error) {
        console.error("Erro ao cadastrar produto:", error);

        return res.status(500).json({
            message: "Erro interno ao cadastrar produto."
        });
    }
}

export function editProduct(req: Request, res: Response) {
    try {
        const id = Number(req.params.id);
        const { name, price, stock } = req.body;

        if (
            !Number.isInteger(id) ||
            id <= 0 ||
            typeof name !== "string" ||
            !name.trim() ||
            !Number.isFinite(price) ||
            price <= 0 ||
            !Number.isInteger(stock) ||
            stock < 0
        ) {
            return res.status(400).json({
                message: "Dados do produto inválidos."
            });
        }

        const result = updateProduct(id, name.trim(), price, stock);

        if (result.changes === 0) {
            return res.status(404).json({
                message: "Produto não encontrado."
            });
        }

        return res.status(200).json({
            message: "Produto atualizado com sucesso."
        });

    } catch (error) {
        console.error("Erro ao atualizar produto:", error);

        return res.status(500).json({
            message: "Erro interno ao atualizar produto."
        });
    }
}
