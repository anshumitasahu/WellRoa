import type { Request, Response } from "express"
import { prisma } from "../lib/prismaClient"

export const CreateHealthProfile = async (req: Request, res: Response) => {
    try {
        const { name, dateOfBirth, type } = req.body
        const userId = req.user?.id

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User Id not found",
                data: null
            })
        }

        const createHealthProfile = await prisma.healthProfile.create({
            data: {
                name,
                userId,
                dateOfBirth: new Date(req.body.dateOfBirth),
                type
            }
        })

        return res.status(201).json({
            success: true,
            message: "Health Profile created successfully",
            data: createHealthProfile
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Error: CreateHealthProfile",
            data: null
        })
    }
}

export const GetHealthProfile = async (req: Request, res: Response) => {
    try {
        const getHealthProfile = await prisma.healthProfile.findMany();

        return res.status(200).json({
            success: true,
            message: "Health Profiles fetched successfully",
            data: getHealthProfile
        })
    } catch (error) {
        return res.status(500).json({
            success: true,
            message: "Internal Error: GetHealthProfile",
            data: null
        })
    }
}