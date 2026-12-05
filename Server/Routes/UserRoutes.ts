import express from "express";
import { middleWare } from "../Utils/middleware";
import { GetUser } from "../Controllers/UserController";

const router = express.Router();

router.get("/me", middleWare, GetUser);

export default router;