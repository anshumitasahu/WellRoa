import jwt from "jsonwebtoken";

const secret = process.env.JWT_SECRET;

if (!secret) {
    throw new Error("JWT Secret not found")
}

const expiry = "7d";

export const generateToken = (id: string) => {
    const token = jwt.sign({ id }, secret, { expiresIn: expiry });

    return token;
}