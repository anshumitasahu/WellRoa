import type { Request, Response } from "express";
import { prisma } from "../../lib/prismaClient";

export const UserRegister = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password
            }
        });

        return res.status(201).json({
            success: true,
            message: "User Registered Successfully",
            data: user
        })
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "User can not be Registered"
        })
    }
};