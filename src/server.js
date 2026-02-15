import ConexaoDb from "./database/connection.js";
import app from "./app.js";
import dotenv from "dotenv";
dotenv.config();


const connectPort = process.env.PORT;

async function startServer() {
  await ConexaoDb();

  app.listen(connectPort, () => {
    console.log(`Servidor rodando na porta ${connectPort}`);
  });
}

startServer();
