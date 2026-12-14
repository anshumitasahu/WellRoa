import express from "express";
import { CreateHealthProfile, GetHealthProfile, GetHealthProfileById, UpdateHealthProfile } from "../Controllers/HealthProfilesController";
import { middleWare } from "../Utils/middleware";

const router = express.Router();

router.post("/create", middleWare, CreateHealthProfile);
router.get("/get", middleWare, GetHealthProfile);
router.get("/get/:id", middleWare, GetHealthProfileById);
router.patch("/update/:id", middleWare, UpdateHealthProfile);

export default router;