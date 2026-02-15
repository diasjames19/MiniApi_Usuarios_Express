import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Usuario from "../models/usuario.js";


export async function criarUsuario(req, res) {

    try {
        const { nome, email,senha,mensagem} = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({ erro: "Nome e idade são obrigatórios" });
        }

    const existeusuario = await Usuario.findOne({email});
    if(existeusuario){
        return res.status(400).json({ erro: "Email já cadastrado" });
    }

    const senhaSegura = await bcrypt.hash(senha, 10);

    const novoUsuario = await Usuario.create({
      nome,
      email,
      senha: senhaSegura,
      mensagem
    });

    res.status(201).json(novoUsuario);
	res.json({
		mensagem: "Usuário cadastrado com Sucesso!",
		usuario: novoUsuario
	});
  } catch (erro) {
    res.status(500).json({ erro: "Erro interno no servidor" });
  }

}

export async function login(req, res) {
  try{
    const { email, senha } = req.body;

    const verificarEmail = await Usuario.findOne({email});

    if(!verificarEmail){
      return res.status(400).json({ erro: "Email não cadastrado" });
    }

    const senhaCorreta = await bcrypt.compare(senha, verificarEmail.senha);

    if(!senhaCorreta){
      return res.status(400).json({ erro: "Senha ou email incorreto" });
    }

    const token = jwt.sign(
      { id: verificarEmail._id },
      process.env.JWT_SECRET,
      { expiresIn: "30m" }
    );

    res.json({
      mensagem: "Login realizado com sucesso!",
      token
    });
  } catch (erro) {
    res.status(500).json({ erro: "Erro interno no servidor" });
  }
}

export async function listarUsuarios(req, res) {
  
    try {
    const usuarios = await Usuario.find();
    res.json({
		mensagem: "Lista de usuario cadastrados!",
		usuario: usuarios
	});
  } catch (erro) {
    res.status(500).json({ erro: "Erro ao buscar usuários" });
  }
}

export async function obterUsuarioPorId(req, res) {
  try {

    const { id } = req.params;

    const usuario = await Usuario.findById(id);

    if (!usuario) {
      return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    res.json({
		mensagem: "Usuário Encontara!",
		usuario: usuario
	});

  } catch (erro) {
    res.status(500).json({ erro: "Erro ao buscar usuário" });
  }
}  

export async function removerUsuario(req, res) {

    try {

    const { id } = req.params;

    const usuarioRemovido = await Usuario.findByIdAndDelete(id);

    if (!usuarioRemovido) {
      return res.status(404).json({ erro: "Usuário não encontrado" });
    }

	res.json({
		mensagem: "Usuário removido com sucesso",
		usuario: usuarioRemovido
	});

  } catch (erro) {
    res.status(500).json({ erro: "Erro ao buscar usuário" });
  }
}
export async function editarUsuario(req, res) {
try {

    const { id } = req.params;
    const { nome, email,senha } = req.body;

    // validação antes
    if (!email && !senha && !nome) {
      return res.status(400).json({ erro: "Informe pelo menos um campo para atualizar" });
    }

    const dadosAtualizados = {};
    if (nome) dadosAtualizados.nome = nome;
    if (email) dadosAtualizados.email = email;
    if(senha) dadosAtualizados.senha = await bcrypt.hash(senha, 10);
    const usuarioEditado = await Usuario.findByIdAndUpdate(
      id,
      dadosAtualizados,
      { new: true }
    );

    if (!usuarioEditado) {
      return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    res.json({
      mensagem: "Dados do Usuário atualizados!",
      usuario: usuarioEditado
    });

  } catch (erro) {
    res.status(500).json({ erro: "Erro ao editar usuário" });
  }
}

