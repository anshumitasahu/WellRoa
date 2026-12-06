import type { Request, Response } from "express";
import { prisma } from "../../lib/prismaClient";
import { generateToken } from "../../Utils/jwt";

export const UserRegister = async (req: Request, res: Response) => {
    try {
        const { name, email, password, dateOfBirth } = req.body;

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password,
                dateOfBirth: new Date(req.body.dateOfBirth)
            }
        });

        const token = generateToken(user.id);

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(201).json({
            success: true,
            message: "User Registered Successfully",
            data: user
        })
    } catch (error) {
        console.log("RegisterController:", error)
        return res.status(400).json({
            success: false,
            message: "User can not be Registered",
            data: error
        })
    }
};