import type { Request, Response } from "express"
import { prisma } from "../lib/prismaClient"

export const CreateHealthProfile = async (req: Request, res: Response) => {
    try {
        const { name, dateOfBirth, type, ongoingHealthIssue, medicalHistory } = req.body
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
                type,
                ongoingHealthIssue,
                medicalHistory
            },
            include: {
                user: true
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
        const userId = req.user?.id;

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "UserId not found"
            })
        }

        const getHealthProfile = await prisma.healthProfile.findMany({
            where: {
                userId: userId
            }
        });

        return res.status(200).json({
            success: true,
            message: "Health Profiles fetched successfully",
            data: getHealthProfile
        })
    } catch (error) {
        console.log("GetHealthProfile:", error)
        return res.status(500).json({
            success: false,
            message: "Internal Error: GetHealthProfile",
            data: error
        })
    }
}

export const GetHealthProfileById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const userId = req.user?.id;

        if (typeof id !== "string") {
            return res.status(400).json({ message: "Invalid HealthProfile ID" });
        }
        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "UserId not found"
            })
        }

        const getHealthProfileById = await prisma.healthProfile.findFirst({
            where: {
                id: id,
                userId: userId
            }
        });

        return res.status(200).json({
            success: true,
            message: "Health Profiles fetched successfully",
            data: getHealthProfileById
        })
    } catch (error) {
        console.log("GetHealthProfileByID:", error)
        return res.status(500).json({
            success: false,
            message: "Internal Error: GetHealthProfileById",
            data: error
        })
    }
}