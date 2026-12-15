import type { Request, Response } from "express";
import { prisma } from "../lib/prismaClient";

export const CreateOngoingMedicine = async (req: Request, res: Response) => {
    try {
        const { medicineId, startedAt, dosage, frequency, healthProfileId } = req.body;

        const createOngoingMedicine = await prisma.ongoingMedicine.create({
            data: {
                medicineId,
                startedAt: new Date(startedAt),
                dosage,
                frequency,
                healthProfileId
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

export const GetOngoingMedicine = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;


        const ongoingMedicine = await prisma.ongoingMedicine.findMany({
            where: {
                medicine: {
                    is: {
                        userId: userId
                    }
                }
            },
            include: {
                medicine: true,
                healthProfile: true
            }
        })

        return res.status(200).json({
            success: true,
            message: "Ongoing Medicines fetched successfully",
            data: ongoingMedicine
        })

    } catch (error) {
        console.log("OngoingMedicine: ", error)
        return res.status(500).json({
            success: false,
            message: "OngoingMedicine cant be fetched: Internal Error",
            data: error
        })
    }
}

export const GetOngoingMedicinesById = async (req: Request, res: Response) => {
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

        const getOngoingMedicinesById = await prisma.ongoingMedicine.findMany({
            where: {
                healthProfile: {
                    is: {
                        id,
                        userId
                    }
                }
            },
            include: {
                medicine: true,
                healthProfile: true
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