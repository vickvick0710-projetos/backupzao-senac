import dotenv from 'dotenv';
dotenv.config();

async function descobrirModelos(){
    console.log("Consultando o Google sobre os modelos disponíveis...\n");

    // Fazemos a requisição GET direta para a API REST do Google
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.API_KEY}`;

    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();

        if (dados.error) {
            console.error("Erro na API:", dados.error.message);
            return;
        }

        console.log("=== MODELOS QUE SUPORTAM GERAÇÃO DE TEXTO ===");
        // Filtramos apenas os modelos que servem para o nosso código
        dados.models.forEach(modelo => {
            if (modelo.supportedGenerationMethods.includes("generateContent")) {
                // Removemos o prefixo "models/" para ficar mais fácil de ler
                const nomeLimpo = modelo.name.replace('models/', '');
                console.log(`- ${nomeLimpo}`);
            }
        });
        console.log("=============================================");

    } catch (erro) {
        console.error("Falha ao conectar com o Google:", erro);
    }
}

descobrirModelos();