console.log("Hello via Bun!");

import express, { type Express, type Request, type Response } from 'express';
import cors from "cors";
import RegisterRoutes from "./Routes/ReegisterRoutes";
import LoginRoutes from "./Routes/LoginRouter";

const app: Express = express();
const PORT = 3000;

app.use(express.json());
app.use(cors({
    origin: ["http://localhost:5173", "https://hoppscotch.io"],
    credentials: true
}));

app.use('/auth', RegisterRoutes);
app.use('/auth/user', LoginRoutes);



app.get("/", (req: Request, res: Response) => {
    res.json({
        status: "OK",
        runtime: "Bun",
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});