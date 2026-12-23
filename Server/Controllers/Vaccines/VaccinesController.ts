import type { Request, Response } from "express";
import { prisma } from "../../lib/prismaClient";

export const CreateVaccine = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id
    const healthProfileId = req.params.id
    const { takingFor } = req.body;

    if (!healthProfileId) {
      return res.status(401).json({
        message: "Health Profile not found"
      })
    }

    if (!userId) {
      return res.status(401).json({
        message: "User Profile Id not found"
      })
    }
    if (typeof userId !== "string") {
      return res.status(400).json({
        message: "Invalid user ID"
      });
    }

    if (typeof healthProfileId !== "string") {
      return res.status(400).json({
        message: "Invalid HealthProfile ID"
      });
    }

    const createVaccine = await prisma.vaccine.create({
      data: {
        takingFor,
        userId: userId,
        healthProfileId: healthProfileId
      }
    })

    return res.status(200).json({
      success: true,
      message: "Vaccine Created Successfully",
      data: createVaccine
    })

  } catch (error) {
    console.log("createVaccine: ", error)
    return res.status(500).json({
      status: false,
      message: "Internal Error: CreateVaccine",
      data: error
    })
  }
}