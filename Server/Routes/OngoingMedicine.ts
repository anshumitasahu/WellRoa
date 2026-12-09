import express from "express";
import { middleWare } from "../Utils/middleware";
import { CreateOngoingMedicine, GetOngoingMedicine } from "../Controllers/OngoingMedicine";

const router = express.Router();

router.post("/create", middleWare, CreateOngoingMedicine);
router.get("/get", middleWare, GetOngoingMedicine);

export default router;