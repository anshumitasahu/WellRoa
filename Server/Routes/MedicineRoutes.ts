import express from "express";
import { middleWare } from "../Utils/middleware";
import { CreateMedicine, GetMedicine, UpdateMedicine } from "../Controllers/MedicineController";

const router = express.Router();

router.post("/create", middleWare, CreateMedicine);
router.get("/get", middleWare, GetMedicine);
router.patch("/update", middleWare, UpdateMedicine);

export default router;