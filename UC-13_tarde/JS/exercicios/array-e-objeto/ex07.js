//Cenário (RH): O departamento pessoal precisa localizar a ficha exata de um funcionário através do seu ID/CPF para emitir o holerite.

//Enunciado: Dado o array de funcionários, use o método .find() para localizar o colaborador que possui o id: 102.

//criando objeto
const funcionariosDP = [
    {id: '504', nome: 'Anna', funcao: 'Front-End Developer', salario: 8500},
    {id: '352', nome: 'Vini', funcao: 'Back-End Developer', salario: 5900},
    {id: '286', nome: 'Lucca', funcao: 'FullStack Developer', salario: 9500},
    {id: '745', nome: 'David', funcao: 'Web Developer', salario: 10500},
    {id: '102', nome: 'Regina', funcao: 'Mobile Developer', salario: 4500}
]

    const acharFuncionario = funcionariosDP.find(colaborador => colaborador.id === '102')

    console.log(acharFuncionario)