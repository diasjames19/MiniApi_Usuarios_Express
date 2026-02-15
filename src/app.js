import express from "express";
import UsuarioRouter from "./routes/usuarioRoutes.js";
const app = express();

app.use(express.json());

app.use("/usuarios", UsuarioRouter);



export default app;