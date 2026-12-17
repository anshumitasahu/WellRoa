import express from "express";
import { middleWare } from "../Utils/middleware";
import { GetUser, UpdateUser } from "../Controllers/UserController";

const router = express.Router();

router.get("/me", middleWare, GetUser);
router.patch("/update/me", middleWare, UpdateUser);

export default router;