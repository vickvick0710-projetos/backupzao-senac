-- Tabela Clientes
CREATE TABLE Clientes (
    id_cliente INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL
);

-- Tabela Produtos
CREATE TABLE Produtos (
    id_produto INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    preco_unitario REAL NOT NULL
);

-- Tabela Pedidos
CREATE TABLE Pedidos (
    id_pedido INTEGER PRIMARY KEY AUTOINCREMENT,
    data_compra TEXT NOT NULL,
    valor_total REAL NOT NULL,
    id_cliente INTEGER,
    FOREIGN KEY (id_cliente) REFERENCES Clientes (id_cliente)
);

-- Tabela Associativa
CREATE TABLE Itens_Pedido (
    id_cliente INTEGER,
    id_produto INTEGER,
    quantidade INTEGER NOT NULL,
    PRIMARY KEY (id_pedido,  id_produto),
    FOREIGN KEY (id_pedido) REFERENCES Pedidos (id_pedido),
    FOREIGN KEY (id_produto) REFERENCES Produtos (id_produto)
);