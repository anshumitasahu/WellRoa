import express from "express";
import { CreateHealthProfile, GetHealthProfile } from "../Controllers/HealthProfilesController";
import { middleWare } from "../Utils/middleware";

const router = express.Router();

router.post("/create", middleWare, CreateHealthProfile);
router.get("/get", middleWare, GetHealthProfile)

export default router;