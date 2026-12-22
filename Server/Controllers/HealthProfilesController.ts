import type { Request, Response } from "express"
import { prisma } from "../lib/prismaClient"

export const CreateHealthProfile = async (req: Request, res: Response) => {
    try {
        const { name, dateOfBirth, type, ongoingHealthIssue, medicalHistory, symptoms, gender, bloodGroup } = req.body
        const userId = req.user?.id

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User Id not found",
                data: null
            })
        }

        const ownerProfile = await prisma.healthProfile.findFirst({
            where: {
                userId,
                isOwner: true
            }
        })

        const createHealthProfile = await prisma.healthProfile.create({
            data: {
                name,
                userId,
                dateOfBirth: new Date(req.body.dateOfBirth),
                gender,
                type,
                bloodGroup,
                ongoingHealthIssue,
                medicalHistory,
                symptoms,
                isOwner: !ownerProfile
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
        console.log("CreateHealtProfile: ", error)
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
        const id = req.body

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "UserId not found"
            })
        }

        const getHealthProfile = await prisma.healthProfile.findMany({
            where: {
                userId: userId
            },
            include: {
                ongoingMedicines: {
                    select: {
                        id,
                        medicine: {
                            select: {
                                name: true,
                                id: true
                            }
                        }
                    }
                }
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
            },
            include: {
                ongoingMedicines: {
                    include: {
                        medicine: true
                    }
                }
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

export const UpdateHealthProfile = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        const id = req.params.id;

        const { name, dateOfBirth, ongoingHealthIssue, medicalHistory, ongoingMedicines } = req.body

        if (!id) {
            return res.status(401).json({
                message: "Health Profile not found"
            })
        }

        if (typeof id !== "string") {
            return res.status(400).json({
                message: "Invalid HealthProfile ID"
            });
        }

        const updateHealthProfile = await prisma.healthProfile.update({
            where: {
                id,
                userId
            },
            data: {
                name,
                dateOfBirth: new Date(req.body.dateOfBirth),
                ongoingHealthIssue,
                medicalHistory
            },
            include: {
                ongoingMedicines: true
            }
        })

        return res.status(201).json({
            status: true,
            message: "Updated Health Profile successfully",
            data: updateHealthProfile
        })

    } catch (error) {
        console.log("UpdateHealthProfile:", error)
        return res.status(500).json({
            status: false,
            message: "Internal Error: UpdateHealthProfile",
            data: error
        })
    }
}

export const DeleteHealthProfile = async (req: Request, res: Response) => {
    try {
        const id = req.params?.id;
        const userId = req.user?.id;

        if (!id) {
            return res.status(401).json({
                message: "Health Profile not found"
            })
        }

        if (typeof id !== "string") {
            return res.status(400).json({
                message: "Invalid HealthProfile ID"
            });
        }

        const deleteHealthProfile = await prisma.healthProfile.delete({
            where: {
                id,
                userId
            },
            select: {
                id: true,
                userId: true
            }
        })

        return res.status(200).json({
            success: true,
            message: "successfully deleted health profile",
            data: null
        })

    } catch (error) {
        console.log("DeleteHealthProfile: ", error)
        return res.status(500).json({
            success: false,
            message: "Internal Error: DeleteHealthProfile",
            data: null
        })
    }
}