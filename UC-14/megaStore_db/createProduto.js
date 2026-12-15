//inserindo um produto no banco

db.produtos.insertOne(
    {
        nome: "Qboa",
        categoria: "limpeza",
        preco: "9.98"
    }
)

db.produtos.insertMany(
    [
        {
        nome: "Dragão",
        categoria: "Limpeza",
        preco: "10.90"
        },
        {
        nome: "Veja",
        categoria: "Limpeza",
        preco: "5.90"
        },
        {
        nome: "Minuano",
        categoria: "Limpeza",
        preco: "10.90"
        },
        {
        nome: "Protex",
        categoria: "Higiene Pessoal",
        preco: "7.90"
        },
        {
        nome: "Liza",
        categoria: "Alimentação",
        preco: "5.50",
        QTD: "1L"
        }
    ]
)