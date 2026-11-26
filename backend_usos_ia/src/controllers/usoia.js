const db = require("../db");

// Listar todos os registros de uso de IA
exports.listar = (req, res) => {
    db.query("SELECT * FROM usoia", (erro, resultados) => {
        if (erro) {
            return res.status(500).json(erro);
        }

        res.json(resultados);
    });
};

// Buscar registro por ID
exports.buscarPorId = (req, res) => {
    const id = req.params.id;

    db.query(
        "SELECT * FROM usoia WHERE id = ?",
        [id],
        (erro, resultados) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json(resultados);
        }
    );
};

// Cadastrar registro de uso de IA
exports.cadastrar = (req, res) => {
    const {
        usuarioId,
        sistema,
        tipo,
        finalidade,
        tecnologia,
        nivelRisco,
        revisaoHumana
    } = req.body;

    db.query(
        `INSERT INTO usoia
        (usuarioId, sistema, tipo, finalidade, tecnologia, nivelRisco, revisaoHumana)
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [usuarioId, sistema, tipo, finalidade, tecnologia, nivelRisco, revisaoHumana],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.status(201).json({
                mensagem: "Registro de uso de IA cadastrado com sucesso!",
                id: resultado.insertId
            });
        }
    );
};

// Atualizar registro
exports.atualizar = (req, res) => {
    const id = req.params.id;

    const {
        usuarioId,
        sistema,
        tipo,
        finalidade,
        tecnologia,
        nivelRisco,
        revisaoHumana
    } = req.body;

    db.query(
        `UPDATE usoia SET
        usuarioId = ?, sistema = ?, tipo = ?, finalidade = ?,
        tecnologia = ?, nivelRisco = ?, revisaoHumana = ?
        WHERE id = ?`,
        [usuarioId, sistema, tipo, finalidade, tecnologia, nivelRisco, revisaoHumana, id],
        (erro) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({ mensagem: "Registro atualizado com sucesso!" });
        }
    );
};

// Excluir registro
exports.excluir = (req, res) => {
    const id = req.params.id;

    db.query(
        "DELETE FROM usoia WHERE id = ?",
        [id],
        (erro) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({ mensagem: "Registro excluído com sucesso!" });
        }
    );
};

// Resumo da contagem dos níveis de risco
exports.resumo = (req, res) => {
    db.query(
        `SELECT nivelRisco, COUNT(*) AS total
        FROM usoia
        GROUP BY nivelRisco
        ORDER BY FIELD(nivelRisco, 'Alto', 'Medio', 'Baixo')`,
        (erro, resultados) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json(resultados);
        }
    );
};