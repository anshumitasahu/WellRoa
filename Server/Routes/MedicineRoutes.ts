import express from "express";
import { middleWare } from "../Utils/middleware";
import { CreateMedicine, GetMedicine } from "../Controllers/MedicineController";

const router = express.Router();

router.post("/create", middleWare, CreateMedicine);
router.get("/get", middleWare, GetMedicine);

export default router;