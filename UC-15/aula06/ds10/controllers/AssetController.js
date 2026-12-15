const Asset = require('../models/Asset')

let biblioteca = []

class AssetController {
    // Metodo POST: Criar Assets
    static catalogar(req, res) {
        const { nome, tipo_imagem_vetor, url_da_fonte } = req.body

        const id = biblioteca.length + 1

        // Verifica se ja existe esse asset pelo ID
        const assetExistente = biblioteca.find(a => a.id === id)

        if (assetExistente) {
            return res.status(400).json({ erro: "Não é possivel catalogar esse asset." })
        }

        // Criacao do Asset passando o ID corretamente
        const novoAsset = new Asset(id, nome, tipo_imagem_vetor, url_da_fonte)
        biblioteca.push(novoAsset) // Adiciona ao array

        return res.status(201).json({
            Mensagem: "Asset catalogado com sucesso!",
            Dados: novoAsset
        })
    }

    // Metodo GET: Listar Assets
    static listar(req, res) {
        return res.status(200).json({
            totalAssets: biblioteca.length,
            assets: biblioteca
        })
    }

    // Metodo PUT: Atualizar Asset
    static atualizar(req, res) {
        const { id } = req.params
        const { tipo_imagem_vetor } = req.body

        // Convertendo o id de string para Number para coincidir com o tipo do model
        const asset = biblioteca.find(a => a.id === Number(id))

        if (!asset) {
            return res.status(404).json({ erro: "Asset não encontrado!" })
        }

        asset.tipo_imagem_vetor = tipo_imagem_vetor || asset.tipo_imagem_vetor

        return res.status(200).json({
            Mensagem: "Tipo do asset atualizado com sucesso!",
            Dados: asset
        })
    }

    // Metodo DELETE: Remover Asset
    static remover(req, res) {
        const { id } = req.params

        // Convertendo o id de string para Number
        const index = biblioteca.findIndex(a => a.id === Number(id))

        if (index === -1) {
            return res.status(404).json({ erro: "Asset não encontrado para remoção!" })
        }

        biblioteca.splice(index, 1)

        
        return res.status(200).json({
            Mensagem: "Asset removido com sucesso!"
        })

        return res.status(204).send()
    }
}

module.exports = AssetController