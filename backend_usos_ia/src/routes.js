const express = require("express");
const router = express.Router();

const usuario = require("./controllers/usuario");
const usoia = require("./controllers/usoia");

// Rotas de usuários
router.get("/usuarios", usuario.listar);
router.get("/usuarios/:id", usuario.buscarPorId);
router.post("/usuarios", usuario.cadastrar);
router.put("/usuarios/:id", usuario.atualizar);
router.delete("/usuarios/:id", usuario.excluir);
router.post("/login", usuario.login);

// Rotas de uso de IA
router.get("/usoia", usoia.listar);
router.get("/usoia/:id", usoia.buscarPorId);
router.post("/usoia", usoia.cadastrar);
router.put("/usoia/:id", usoia.atualizar);
router.delete("/usoia/:id", usoia.excluir);

// Resumo dos níveis de risco
router.get("/usoia/resumo/riscos", usoia.resumo);

module.exports = router;