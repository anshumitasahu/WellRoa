import express from "express";
import { UserRegister } from "../../Controllers/Auth/RegisterController";

const router = express.Router();

router.post('/register', UserRegister);

export default router;