import express from "express";
import { CreateHealthProfile } from "../Controllers/HealthProfilesController";
import { middleWare } from "../Utils/middleware";

const router = express.Router();

router.post("/create", middleWare, CreateHealthProfile);

export default router;