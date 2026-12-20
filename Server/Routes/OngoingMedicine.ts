import express from "express";
import { middleWare } from "../Utils/middleware";
import { CreateOngoingMedicine, GetOngoingMedicinesById } from "../Controllers/OngoingMedicine";

const router = express.Router();

router.post("/create/:id", middleWare, CreateOngoingMedicine);
router.get("/getById/:id", middleWare, GetOngoingMedicinesById)

export default router;