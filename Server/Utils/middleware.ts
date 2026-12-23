import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

const secret = process.env.JWT_SECRET;
if (!secret) {
    throw new Error("JWT_SECRET token not found")
}

interface DecodedUser {
    id: string
}

export const middleWare = (req: Request, res: Response, next: NextFunction) => {
    try {
        const header = req.headers.authorization;
        const token = header?.split(" ")[1] || req.cookies?.token;

        if (!token) {
            return res.status(400).json({
                success: false,
                message: "Token not found",
                data: null
            })
        }

        const decoded = jwt.verify(token, secret) as DecodedUser;

        req.user = decoded;

        next();
    } catch (error) {
        console.log("MiddleWare: ", error)
        return res.status(500).json({
            success: false,
            message: "Internal Error: MiddleWare"
        })
    }
}