import { GoogleGenerativeAI } from '@google/generative-ai';
import express from 'express';
import dotenv from 'dotenv';

dotenv.config(); // Carrega a chave da API do arquivo .env

const app = express();
app.use(express.json());


// Agora você pode usar a chave em segurança
const minhaChave = process.env.API_KEY;

console.log("A chave carregada é válida (simulando):", minhaChave ? "Sim" : "Não");


// Inicializa a IA com a chave
const genAI = new GoogleGenerativeAI(process.env.API_KEY);

// Define as REGRAS DO SISTEMA (System Prompt)
const instrucaoSistema = `Você é um assistente virtual exclusivo do Sistema de RH da empresa.
Sua função é responder dúvidas sobre holerites, férias e benefícios.
Regra de Ouro: Se o usuário perguntar sobre qualquer outro assunto (como receitas de bolo, programação ou clima), responda educadamente que você é configurado apenas para assuntos de Recursos Humanos.`;

// Configura o modelo com a instrução do sistema
const model = genAI.getGenerativeModel({ 
    model: "gemini-3.5-flash-lite", 
    systemInstruction: instrucaoSistema
});

// Criação da rota da API local (MVP)
app.post('/api/chat', async (req, res) => {
    try {
        const { perguntaUsuario } = req.body;

        // Envia a pergunta para a IA
        const result = await model.generateContent(perguntaUsuario);
        const resposta = result.response.text();

        res.json({ resposta });
    } catch (error) {
        console.error("Erro detalhado da API:", error); // Imprime no terminal
        res.status(500).json({ 
            erro: "Falha ao consultar a IA.", 
            detalhes: error.message // Devolve o motivo no Postman/Insomnia
        });
    }
});

app.listen(3000, () => console.log('Servidor do Assistente de RH rodando na porta 3000!'));