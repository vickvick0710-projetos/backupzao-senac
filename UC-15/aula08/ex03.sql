-- Tabelas Independentes
CREATE TABLE Medicos (
    crm TEXT PRIMARY KEY,
    nome_medico TEXT NOT NULL
);
 
CREATE TABLE Pacientes (
    cpf_paciente TEXT PRIMARY KEY,
    nome_paciente TEXT NOT NULL
)
 
CREATE TABLE Medicamentos (
    id_medicamentos INTEGER PRIMARY KEY AUTOINCREMENT,
    nome_medicamento TEXT NOT NULL
)
 
-- Tabelas dependentes
 
-- tabela dependente Consulta
CREATE TABLE Telefones_paciente (
    id_telefone INTEGER PRIMARY KEY AUTOINCREMENT,
    numero TEXT NOT NULL,
    cpf_paciente TEXT,
    FOREIGN KEY (cpf_paciente) REFERENCES Pacientes(cpf_paciente)
)
 
CREATE TABLE Consultas (
    id_consulta INTEGER PRIMARY KEY AUTOINCREMENT,
    data_hora TEXT NOT NULL,
    crm_medico TEXT,
    cpf_paciente TEXT,
    FOREIGN KEY (crm_medico) REFERENCES Medicos(crm_medico)
    FOREIGN KEY (cpf_paciente) REFERENCES Pacientes(cpf_paciente)
)

-- Tabela Associativa
CREATE TABLE Receituario(
    id_consulta INTEGER,
    id_medicamentos INTEGER,
    PRIMARY KEY (id_consulta, id_medicamentos),
    FOREIGN KEY (id_consulta) REFERENCES Consultas (id_consulta),
    FOREIGN KEY (medicamentos) REFERENCES Medicamentos (medicamentos)
)