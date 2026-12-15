// const Veiculo = require('../model/Veiculo')
const AppError = require("../utils/AppError");
const conectarBanco = require("../database/sqlite");
// Simulando frota de veiculos
// let frota = []

// classe controladora
class VeiculoController {
  // POST: Criar veiculos
  static async cadastrar(req, res, next) {
    try {
      const { placa, modelo, capacidadeCarga } = req.body;

      // 1-verificando de placa ou modelo está faltando
      if (!placa || !modelo) {
        throw new AppError("A placa e o modelo são obrigatórios!", 400);
      }

      // conectando ao banco de dados
      const db = await conectarBanco();

      // verifica se já existe essa placa
      // const veiculoExistente = frota.find(v => v.placa === placa)
      const veiculoExistente = await db.get(
        `SELECT placa FROM Veiculos WHERE placa = ?`,
        [placa],
      );
      if (veiculoExistente) {
        throw new AppError(
          "Já existe um veículo cadastrado com esta placa!",
          409,
        );
      }
      // criação do veiculos
      // const novoVeiculo = new Veiculo(placa, modelo, capacidadeCarga)
      // frota.push(novoVeiculo)
      await db.run(
        `INSERT INTO Veiculos (placa, modelo, capacidadeCarga) VALUES (?, ?, ?)`,
        [placa, modelo, capacidadeCarga],
      );

      return res.status(201).json({
        mensagem: "Veiculo integrado a frota com sucesso!",
        dados: { placa, modelo, capacidadeCarga },
      });
    } catch (erro) {
      next(erro);
    }
  }

  // GET: Listar toda a frota
  static async listar(req, res, next) {
    try {
      const db = await conectarBanco();

      // Buscar todas as linhas da tabela
      const frota = await db.all(`SELECT * FROM Veiculos`);

      return res.status(200).json({
        totalVeiculos: frota.length,
        veiculos: frota,
      });
    } catch (erro) {
      next(erro);
    }
  }

  // PUT: Atualizar dados do veículo pela placa
  static async atualizar(req, res, next) {
    try {
      const { placa } = req.params;
      const { capacidadeCarga } = req.body;
      // verificando o veiculo pela placa
      // const veiculo = frota.find(v => v.placa === placa)

      // if(!veiculo) {
      //     return res.status(400).json({erro: "Veículo não encontrado!"})
      // }
      if (!capacidadeCarga) {
        throw new AppError("Informe a nova capacidade de carga.", 400);
      }

      const db = await conectarBanco();

      // Executar o update e capturar o resultado para verificar se alguma linha foi afetada
      const resultado = await db.run(
        `UPDATE Veiculos SET capacidadeCarga = ? WHERE placa = ?`,
        [capacidadeCarga, placa]
      );

      if (resultado.changes === 0) {
        throw new AppError("Veiculo não encontrado na frota!", 404);
      }

      // atualizar a capacidade da carga
      // veiculo.capacidadeCarga = capacidadeCarga

      return res.status(200).json({
        mensagem: "Capacidade de carga atualizada com sucesso!",
      });
    } catch (erro) {
      next(erro);
    }
  }

  // DELETE: Remover um veículo da frota
  static async remover(req, res, next) {
    try {
      const { placa } = req.params;
      // const index = frota.findIndex(v => v.placa === placa)
      // if(index === -1){
      //     return res.status(404).json({erro: "Veiculo não encontrado para remoção!"})
      // }
      // frota.splice(index, 1)
      const db = await conectarBanco();

      const resultado = await db.run(`DELETE FROM Veiculos WHERE placa = ?`, [
        placa,
      ]);

      if (resultado.changes === 0) {
        throw new AppError("Veiculo não encontrado para remoção!", 404);
      }

      return res.status(204).send();
    } catch (erro) {
      next(erro);
    }
  }
}

module.exports = VeiculoController;
