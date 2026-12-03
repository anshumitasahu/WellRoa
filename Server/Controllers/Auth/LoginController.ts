import type { Request, Response } from "express";
import { prisma } from "../../lib/prismaClient";

export const Login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Enter passwaord and email",
                data: null
            })
        }

        const LoginUser = await prisma.user.findUnique({
            where: {
                email
            }
        })

        return res.status(200).json({
            success: true,
            message: "Login Successfull",
            data: {
                id: LoginUser?.id,
                name: LoginUser?.name,
                email: LoginUser?.email,
                createdAt: LoginUser?.createdAt,
                createdBy: LoginUser?.createdBy,
                isAcitve: LoginUser?.isActive
            }
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Error"
        })
    }
}