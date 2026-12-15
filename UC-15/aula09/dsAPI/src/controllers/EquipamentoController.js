const AppError = require("../utils/AppError");
const conectarBanco = require("../database/sqlite");

class EquipamentoController {
  // POST: Criar equipamento
  static async cadastrar(req, res, next) {
    try {
      const { patrimonio, descricao, laboratorio, status } = req.body;

      // 1. Verificando campos obrigatórios
      if (!patrimonio || !descricao || !laboratorio || !status) {
        throw new AppError("Todos os campos são obrigatórios!", 400);
      }

      const db = await conectarBanco();

      // Verifica se já existe esse patrimônio
      const equipamentoExistente = await db.get(
        "SELECT patrimonio FROM Equipamentos WHERE patrimonio = ?",
        [patrimonio]
      );

      if (equipamentoExistente) {
        throw new AppError(
          "Já existe um equipamento cadastrado com este patrimônio!",
          409
        );
      }

      // Inserção no banco (com os 4 placeholders '?')
      await db.run(
        "INSERT INTO Equipamentos (patrimonio, descricao, laboratorio, status) VALUES (?, ?, ?, ?)",
        [patrimonio, descricao, laboratorio, status]
      );

      return res.status(201).json({
        mensagem: "Equipamento criado com sucesso!",
        dados: { patrimonio, descricao, laboratorio, status },
      });
    } catch (erro) {
      next(erro);
    }
  }

  // GET: Listar todos
  static async listar(req, res, next) {
    try {
      const db = await conectarBanco();

      const equipamentos = await db.all("SELECT * FROM Equipamentos");

      return res.status(200).json(equipamentos);
    } catch (erro) {
      next(erro);
    }
  }

  // GET: Buscar um único equipamento por patrimônio
  static async buscarPorPatrimonio(req, res, next) {
    try {
      const { patrimonio } = req.params;
      const db = await conectarBanco();

      const equipamento = await db.get(
        "SELECT * FROM Equipamentos WHERE patrimonio = ?",
        [patrimonio]
      );

      if (!equipamento) {
        throw new AppError("Equipamento não encontrado!", 404);
      }

      return res.status(200).json(equipamento);
    } catch (erro) {
      next(erro);
    }
  }

  // PUT: Atualizar laboratório e/ou status
  static async atualizar(req, res, next) {
    try {
      const { patrimonio } = req.params;
      const { laboratorio, status } = req.body;

      if (!laboratorio && !status) {
        throw new AppError(
          "Informe pelo menos o laboratório ou o status para atualizar!",
          400
        );
      }

      const db = await conectarBanco();

      const equipamento = await db.get(
        "SELECT * FROM Equipamentos WHERE patrimonio = ?",
        [patrimonio]
      );

      if (!equipamento) {
        throw new AppError("Equipamento não encontrado para atualização!", 404);
      }

      const novoLaboratorio = laboratorio || equipamento.laboratorio;
      const novoStatus = status || equipamento.status;

      await db.run(
        "UPDATE Equipamentos SET laboratorio = ?, status = ? WHERE patrimonio = ?",
        [novoLaboratorio, novoStatus, patrimonio]
      );

      return res.status(200).json({
        mensagem: "Equipamento atualizado com sucesso!",
      });
    } catch (erro) {
      next(erro);
    }
  }

  // DELETE: Remover um equipamento
  static async remover(req, res, next) {
    try {
      const { patrimonio } = req.params;

      const db = await conectarBanco();

      // Busca o equipamento primeiro
      const equipamento = await db.get(
        "SELECT * FROM Equipamentos WHERE patrimonio = ?",
        [patrimonio]
      );

      if (!equipamento) {
        throw new AppError("Equipamento não encontrado para remoção!", 404);
      }

      // Regra de Segurança: Equipamentos em manutenção não podem ser excluídos
      if (equipamento.status === "Em Manutenção") {
        throw new AppError(
          "Equipamentos em manutenção não podem ser excluídos do inventário.",
          400
        );
      }

      await db.run("DELETE FROM Equipamentos WHERE patrimonio = ?", [
        patrimonio,
      ]);

      return res.status(204).send();
    } catch (erro) {
      next(erro);
    }
  }
}

module.exports = EquipamentoController;