import type { Request, Response } from "express";
import { prisma } from "../../lib/prismaClient";

export const CreateVaccineDose = async (req: Request, res: Response) => {
  try {
    const vaccineId = req.params.id

    const { doseNumber, scheduledDate, takenAt, notes } = req.body

    if (typeof vaccineId !== "string") {
      return res.status(400).json({
        message: "Invalid vaccine id"
      });
    }

    const createVaccineDose = await prisma.vaccineDose.create({
      data: {
        doseNumber,
        scheduledDate,
        takenAt,
        notes,
        vaccineId
      }
    })

    return res.status(200).json({
      success: true,
      message: "Vaccine Dose reated Successfully",
      data: createVaccineDose
    })
  } catch (error) {
    console.log("CreateVaccineDose: ", error)
    return res.status(500).json({
      success: false,
      message: "Internal Error: CreateVaccineDose",
      data: null
    })
  }
}

export const GetVaccineDose = async (req: Request, res: Response) => {
  try {
    const vaccineId = req.params.id;

    if (typeof vaccineId !== "string") {
      return res.status(400).json({
        message: "Invalid vaccine id"
      });
    }

    const getVaccineDose = await prisma.vaccineDose.findMany({
      where: {
        vaccineId: vaccineId
      },
      include: {
        vaccine: true
      },
      orderBy: {
        scheduledDate: "asc"
      }
    })

    return res.status(200).json({
      success: true,
      message: "Vaccine Dose fetched successfully",
      data: getVaccineDose
    })
  } catch (error) {
    console.log("GetVaccineDose: ", error)
    return res.status(500).json({
      success: false,
      message: "Internal Error: GetVaccineDose",
      data: null
    })
  }
}