import type { Request, Response } from "express";
import { prisma } from "../lib/prismaClient";

export const CreateOngoingMedicine = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        if (!id) {
            return res.status(0).json({
                success: false,
                message: "User not found"
            })
        }

        if (typeof id !== "string") {
            return res.status(400).json({ message: "Invalid HealthProfile ID" });
        }

        const { medicineId, startedAt, dosage, frequency } = req.body;

        const createOngoingMedicine = await prisma.ongoingMedicine.create({
            data: {
                medicineId,
                startedAt: new Date(startedAt),
                dosage,
                frequency,
                healthProfileId: id
            },
            include: {
                medicine: {
                    select: {
                        name: true
                    }
                }
            }
        })

        return res.status(200).json({
            success: true,
            message: "OngoingMedicine added to profile successfully",
            data: createOngoingMedicine
        })
    } catch (error) {
        console.log("CreateHealthProfile error: ", error);
        return res.status(500).json({
            success: false,
            message: "OngoingMedicine can't be created",
            data: error
        })
    }
}

export const GetOngoingMedicinesById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const userId = req.user?.id;

        // console.log("Received ID:", req.params.id);

        if (typeof id !== "string") {
            return res.status(400).json({ message: "Invalid HealthProfile ID" });
        }
        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "UserId not found"
            })
        }

        const getOngoingMedicinesById = await prisma.ongoingMedicine.findFirst({
            where: {
                id,
                healthProfile: {
                    is: {
                        userId
                    }
                }
            },
            include: {
                medicine: true
            }
        })


        return res.status(200).json({
            success: true,
            message: "Ongoing Medicines by id fetched successfully",
            data: getOngoingMedicinesById
        })

    } catch (error) {
        console.log("getOngoingMedicinesById: ", error)
        return res.status(500).json({
            success: false,
            message: "OngoingMedicineById cant be fetched: Internal Error",
            data: error
        })
    }
}