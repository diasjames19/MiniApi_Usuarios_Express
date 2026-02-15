import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();



const stringDeConexao = process.env.mongoConnectionString;
export  async function conectarAoBanco() {
    try {
        await mongoose.connect(stringDeConexao);
        console.log("Conexão com MongoDB estabelecida com sucesso!");
    } catch (error) {
        console.error("Erro ao conectar ao MongoDB:", error);
        process.exit(1); // Encerra o processo em caso de erro
    }
}

export default conectarAoBanco;