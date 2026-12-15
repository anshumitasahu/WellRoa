import express from "express";
import { middleWare } from "../Utils/middleware";
import { CreateOngoingMedicine, GetOngoingMedicine, GetOngoingMedicinesById } from "../Controllers/OngoingMedicine";

const router = express.Router();

router.post("/create", middleWare, CreateOngoingMedicine);
router.get("/get", middleWare, GetOngoingMedicine);
router.get("/getById/:id", middleWare, GetOngoingMedicinesById)

export default router;