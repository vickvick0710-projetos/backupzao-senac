const conectarBanco = require("../database/sqlite")
 
class PontoController  {
 
    static async baterPonto (req, res, next) {
         try {
            // pegando o id do colaborador
            const idColaborador = req.session.colaboradorId
            //pegando a data e hora atual
            const agora = new Date()
            // Formatando a data e hora
            const dataFormatada = agora.toLocaleDateString('pt-BR')
            const horaFormatada = agora.toLocaleTimeString('pt-BR')
 
            const db = await conectarBanco()
 
            await db.run('INSERT INTO Registros_Ponto (id_colaborador, data, hora) VALUES (?, ?, ?)', [idColaborador, dataFormatada, horaFormatada])
 
            return res.status(201).json({
                message: 'Ponto registrado com sucesso' ,
                data: dataFormatada,
                hora: horaFormatada            
            })
         } catch (error) {
          next(error)  
         }
    }
 
    static async emitirRelatorio (req, res, next) {
        try {
            const idColaborador = req.session.colaboradorId
            const db = await conectarBanco()
 
            const registros = await db.all('SELECT data, hora FROM Registros_Ponto WHERE id_colaborador = ? ORDER BY id DESC', [idColaborador])
 
            return res.status(200).json({ registros })
 
        } catch (error) {
            next(error)
        }
    }
}
module.exports = PontoController