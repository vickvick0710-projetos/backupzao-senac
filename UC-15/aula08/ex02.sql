-- Tabela Independentes
CREATE TABLE Cargos (
    id_cargo INTEGER PRIMARY KEY AUTOINCREMENT,
    nome_cargo TEXT NOT NULL,
    salario_base REAL NOT NULL
);

CREATE TABLE Projetos (
    cod_projeto TEXT PRIMARY KEY,
    nome_projetos TEXT NOT NULL

);

--Tabela Dependente
CREATE TABLE Funcionario(
    matricula INTEGER PRIMARY KEY,
    nome_dev TEXT NOT NULL,
    id_cargo INTEGER,
    FOREIGN KEY (id_cargo) REFERENCES Cargos (id_cargo)
);

--Tabela Associativa
CREATE TABLE Alocacao(
    matricula INTEGER,
    cod_projeto TEXT,
    horas_alocadas INTEGER NOT NULL,
    PRIMARY KEY (matricula, cod_projeto),
    FOREIGN KEY (matricula) REFERENCES Funcionario(matricula),
    FOREIGN KEY (cod_projeto) REFERENCES Projetos(cod_projeto)
);