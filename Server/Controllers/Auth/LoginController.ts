import type { Request, Response } from "express";
import { prisma } from "../../lib/prismaClient";
import { generateToken } from "../../Utils/jwt";
import { Cookie } from "bun";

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

        if (!LoginUser) {
            return res.status(400).json({
                success: false,
                message: "No user exists",
                data: null
            })
        }


        const token = generateToken(LoginUser?.id);

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json({
            success: true,
            message: "Login Successful",
            data: {
                id: LoginUser?.id,
                name: LoginUser?.name,
                email: LoginUser?.email,
                createdAt: LoginUser?.createdAt,
                createdBy: LoginUser?.createdBy,
                isAcitve: LoginUser?.isActive,
                Cookie: token
            }
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Error"
        })
    }
}