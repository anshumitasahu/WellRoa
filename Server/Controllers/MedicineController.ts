import type { Request, Response } from "express"
import { prisma } from "../lib/prismaClient"

export const CreateMedicine = async (req: Request, res: Response) => {
    try {
        const { name, genericName, dateOfExpiry, dateOfManufacture, usage, quantityType, initialQuantity, remainingQuantity } = req.body

        const userId = req.user?.id

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User Id not found",
                data: null
            })
        }

        const createMedicine = await prisma.medicine.create({
            data: {
                name,
                genericName,
                dateOfExpiry: new Date(req.body.dateOfExpiry),
                dateOfManufacture: new Date(req.body.dateOfManufacture),
                usage,
                quantityType,
                initialQuantity,
                remainingQuantity,
                user: {
                    connect: {
                        id: userId
                    }
                }
            }
        })

        return res.status(201).json({
            success: true,
            message: "Medicine created successfully",
            data: createMedicine
        })
    } catch (error) {
        console.log("CreateError:", error)
        return res.status(500).json({
            success: false,
            message: "Internal Error: CreateMedicine",
            data: error
        })
    }
}

export const GetMedicine = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id

        const getMedicine = await prisma.medicine.findMany({
            where: {
                userId
            },
            include: {
                ongoingMedicines: {
                    include: {
                        healthProfile: true
                    }
                }
            }
        });

        const count = await prisma.medicine.count()

        return res.status(200).json({
            success: true,
            message: "Medicine fetched successfully",
            data: getMedicine,
            count: count
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Error: GetMedicine",
            data: null
        })
    }
}

export const UpdateMedicine = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;

        const { remainingQuantity, initialQuantity } = req.body

        const updateMedicine = await prisma.medicine.update({
            where: {
                id: userId
            },
            data: {
                remainingQuantity,
                initialQuantity,
            }
        })

        return res.status(201).json({
            success: true,
            message: "Medicne updated successfully",
            data: updateMedicine
        })
    } catch (error) {
        console.log("UpdateMedicine: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal Error: UpdateMedicine",
            data: null
        })
    }
}