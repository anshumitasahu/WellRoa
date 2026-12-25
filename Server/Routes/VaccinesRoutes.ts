import express from "express";
import { middleWare } from "../Utils/middleware";
import { CreateVaccine, GetAllVaccines, GetVaccinesById } from "../Controllers/Vaccines/VaccinesController";
import { CreateVaccineDose, GetVaccineDose } from "../Controllers/Vaccines/VaccineDoseController";

const router = express.Router();

router.post("/post/:id", middleWare, CreateVaccine);
router.post("/postDose/:id", middleWare, CreateVaccineDose);
router.get("/get", middleWare, GetAllVaccines);
router.get("/get/dose/:id", middleWare, GetVaccineDose)
router.get("/get/:id", middleWare, GetVaccinesById)

export default router;