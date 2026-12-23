import express from "express";
import { middleWare } from "../Utils/middleware";
import { CreateVaccine } from "../Controllers/Vaccines/VaccinesController";
import { CreateVaccineDose } from "../Controllers/Vaccines/VaccineDoseController";

const router = express.Router();

router.post("/post/:id", middleWare, CreateVaccine);
router.post("/postDose/:id", middleWare, CreateVaccineDose);

export default router;