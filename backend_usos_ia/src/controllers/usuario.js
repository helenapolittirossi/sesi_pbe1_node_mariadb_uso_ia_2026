const db = require("../db");

// Listar todos os usuários
exports.listar = (req, res) => {
    db.query("SELECT id, nome, email FROM usuario", (erro, resultados) => {
        if (erro) {
            return res.status(500).json(erro);
        }

        res.json(resultados);
    });
};

// Buscar usuário por ID
exports.buscarPorId = (req, res) => {
    const id = req.params.id;

    db.query(
        "SELECT id, nome, email FROM usuario WHERE id = ?",
        [id],
        (erro, resultados) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json(resultados);
        }
    );
};

// Cadastrar usuário
exports.cadastrar = (req, res) => {
    const { nome, email, senha } = req.body;

    db.query(
        "INSERT INTO usuario (nome, email, senha) VALUES (?, ?, PASSWORD(?))",
        [nome, email, senha],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.status(201).json({
                mensagem: "Usuário cadastrado com sucesso!",
                id: resultado.insertId
            });
        }
    );
};

// Atualizar usuário
exports.atualizar = (req, res) => {
    const id = req.params.id;
    const { nome, email, senha } = req.body;

    db.query(
        "UPDATE usuario SET nome = ?, email = ?, senha = PASSWORD(?) WHERE id = ?",
        [nome, email, senha, id],
        (erro) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({ mensagem: "Usuário atualizado com sucesso!" });
        }
    );
};

// Excluir usuário
exports.excluir = (req, res) => {
    const id = req.params.id;

    db.query(
        "DELETE FROM usuario WHERE id = ?",
        [id],
        (erro) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({ mensagem: "Usuário excluído com sucesso!" });
        }
    );
};

// Login
exports.login = (req, res) => {
    const { email, senha } = req.body;

    db.query(
        "SELECT id, nome, email FROM usuario WHERE email = ? AND senha = PASSWORD(?)",
        [email, senha],
        (erro, resultados) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            if (resultados.length === 0) {
                return res.status(401).json({
                    mensagem: "Email ou senha inválidos!"
                });
            }

            res.json({
                mensagem: "Login realizado com sucesso!",
                usuario: resultados[0]
            });
        }
    );
};