import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true
    },
     email: {
        type: String,
        required: true
    },
     senha: {
        type: String,
        required: true
    },
    mensagem: {
        type: String,
        required: false
    }
},{ timestamps: true });

export default mongoose.model("Usuario", usuarioSchema);
