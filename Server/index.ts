console.log("Hello via Bun!");

import express, { type Express, type Request, type Response } from 'express';
import cors from "cors";
import cookieParser from "cookie-parser"
import RegisterRoutes from "./Routes/Auth/RegisterRoutes";
import LoginRoutes from "./Routes/Auth/LoginRouter";
import UserRoutes from "./Routes/UserRoutes";
import HealthProfileRoutes from "./Routes/HealthProfileRoutes";
import MedicineRoutes from "./Routes/MedicineRoutes";
import OngoingMedicine from "./Routes/OngoingMedicine";
import VaccineRoutes from "./Routes/VaccinesRoutes";

const app: Express = express();
const PORT = 3000;

app.use(express.json());
app.use(cors({
    origin: true,
    credentials: true
}));

app.use(cookieParser());

app.use('/auth', RegisterRoutes);
app.use('/auth/user', LoginRoutes);
app.use('/user', UserRoutes);
app.use('/api/healthProfile', HealthProfileRoutes);
app.use('/api/medicine', MedicineRoutes);
app.use('/api/ongoingMeds', OngoingMedicine);
app.use('/api/vaccine', VaccineRoutes);

app.get("/", (req: Request, res: Response) => {
    res.json({
        status: "OK",
        runtime: "Bun",
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});