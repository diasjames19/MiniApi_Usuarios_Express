import { Router } from "express";
import { 
    criarUsuario, 
    listarUsuarios, 
    obterUsuarioPorId, 
    removerUsuario, 
    editarUsuario,
    login } from "../controllers/usuarioController.js";
import { autenticarToken } from "../middlewares/middlewares.js";

    const router = Router();


    router.post("/", criarUsuario);
    router.get("/", listarUsuarios);
    router.get("/:id", obterUsuarioPorId);
    router.delete("/:id", removerUsuario);
    router.put("/:id", editarUsuario);
    router.post("/login", login);
    router.get("/", autenticarToken, listarUsuarios);   


    export default router;