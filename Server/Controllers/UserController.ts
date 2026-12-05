import type { Request, Response } from "express";
import { prisma } from "../lib/prismaClient";

export const GetUser = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id
        const user = await prisma.user.findUnique({
            where: {
                id: userId
            },
            select: {
                id: true,
                name: true,
                email: true
            }
        })

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User not found",
                data: null
            })
        }

        return res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
            }
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Error: GetUser",
            data: error
        })
    }
}