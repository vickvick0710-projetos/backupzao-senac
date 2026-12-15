import os
import sqlite3
import google.generativeai as genai
from dotenv import load_dotenv

# Carrega o arquivo .env
load_dotenv()

# 1. Configuração da API (Lendo a chave correta do .env)
# Vamos garantir que ela pegue qualquer um dos nomes comuns (API_KEY ou GOOGLE_API_KEY)
api_key = os.getenv("API_KEY") or os.getenv("GOOGLE_API_KEY") or os.getenv("GEMINI_API_KEY")
genai.configure(api_key=api_key)

# 2. Criação de um Banco SQLite em Memória para a aula
conexao = sqlite3.connect(":memory:")
cursor = conexao.cursor()
cursor.execute("CREATE TABLE produtos (nome TEXT, estoque INTEGER)")
cursor.execute("INSERT INTO produtos VALUES ('Notebook', 15), ('Mouse', 0), ('Teclado', 40)")
conexao.commit()

# 3. A FERRAMENTA: Uma função Python tradicional com Type Hints
def consultar_estoque(nome_produto: str) -> str:
    """Consulta a quantidade em estoque de um produto específico no banco de dados."""
    print(f"\n[Sistema] A IA acionou a função buscando por: {nome_produto}")
    
    cursor.execute("SELECT estoque FROM produtos WHERE nome COLLATE NOCASE = ?", (nome_produto,))
    resultado = cursor.fetchone()

    if resultado:
        return f"O produto {nome_produto} possui {resultado[0]} unidades em estoque."
    else:
        return f"Produto {nome_produto} não encontrado no sistema."

# 4. Configurando o Agente e entregando a ferramenta
model = genai.GenerativeModel(
    model_name='gemini-3.5-flash-lite',
    tools=[consultar_estoque] # Transforma a função em uma Tool de IA
)

# 5. Interação com o usuário
print("Agente de Estoque Iniciado. Pergunte sobre produtos ou digite 'sair'.")
chat = model.start_chat(enable_automatic_function_calling=True)

while True:
    pergunta = input("\nVocê: ")
    if pergunta.lower() == 'sair':
        break

    try:
        resposta = chat.send_message(pergunta)
        print(f"IA: {resposta.text}")
    except Exception as e:
        print(f"Erro ao processar: {e}")