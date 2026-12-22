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
        console.log("getUser: ", error)
        return res.status(500).json({
            success: false,
            message: "Internal Error: GetUser",
            data: error
        })
    }
}

export const UpdateUser = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;

        if (!userId) {
            return res.status(404).json({
                success: false,
                message: "Id not found",
                data: null
            })
        }


        const { name, email, password } = req.body;

        const updateUser = await prisma.user.update({
            where: {
                id: userId
            },
            data: {
                name,
                email,
                password
            }
        })

        return res.status(201).json({
            status: true,
            message: "Updated User's Profile",
            data: updateUser
        })
    } catch (error) {
        console.log("UpdateUser: ", error);
        return res.status(500).json({
            status: false,
            message: "Internal Error: UpdateUser",
            data: error
        })
    }
}