import type { Request, Response } from "express";
import { prisma } from "../../lib/prismaClient";

export const CreateVaccine = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id
    const healthProfileId = req.params.id
    const { takingFor, name } = req.body;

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
        name,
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

export const GetAllVaccines = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id

    if (!userId) {
      return res.status(401).json({
        message: "User Profile Id not found"
      })
    }

    const getAllVaccines = await prisma.vaccine.findMany({
      where: {
        userId: userId
      },
      include: {
        healthProfile: true,
        vaccineDoses: true
      }
    })

    return res.status(200).json({
      success: true,
      message: "Successfully fetched all Vaccines",
      data: getAllVaccines
    })
  } catch (error) {
    console.log("GetAllVaccines :", error)
    return res.status(500).json({
      success: false,
      message: "Internal Error: GetAllVaccines",
      data: null
    })
  }
}

export const GetVaccinesById = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id
    const healthProfileId = req.params.id

    if (!userId) {
      return res.status(401).json({
        message: "User Profile Id not found"
      })
    }

    if (typeof healthProfileId !== "string") {
      return res.status(400).json({
        message: "Invalid HealthProfile ID"
      });
    }

    const getVaccinesById = await prisma.vaccine.findMany({
      where: {
        userId: userId,
        healthProfileId: healthProfileId
      },
      include: {
        vaccineDoses: true
      }
    })

    return res.status(200).json({
      success: true,
      message: "Successfully fetched Vaccines by profile id",
      data: getVaccinesById
    })

  } catch (error) {
    console.log("GetVaccinesById :", error)
    return res.status(500).json({
      success: false,
      message: "Internal Error: GetVaccinesById",
      data: null
    })
  }
}