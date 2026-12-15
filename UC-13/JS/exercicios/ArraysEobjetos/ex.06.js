const candidatos = [
    {nome: 'Ana', nota: 8},
    {nome: 'Vinny', nota: 6},
    {nome: 'Lucca', nota: 5}
]
 
const aprovados = candidatos.filter(estudantes => estudantes.nota > 6
)
 
console.log(aprovados)