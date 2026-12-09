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
        const { healthProfileId } = req.body;
        const userId = req.user?.id;

        const medicine = await prisma.medicine.findFirst({
            where: {
                id: healthProfileId,
                userId
            }
        })

        const healthProfile = healthProfileId ? await prisma.healthProfile.findFirst({
            where: {
                id: healthProfileId,
                userId
            }
        }) : null;

        return res.status(200).json({
            success: true,
            message: "Ongoing Medicines fetched successfully",
            data: healthProfile,
            data2: medicine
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