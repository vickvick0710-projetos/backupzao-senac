const Veiculo = require("./veiculo");

const moto = new Veiculo("ABC-1234", "Fazer FZ-15", 11.9, 50);
const carro = new Veiculo("DEF-5678", "FestBack", 50, 10);

console.log(`A autonomia da ${moto.modelo}: ${moto.calcularAutonomia()} km`)
console.log(`A autonomia da ${carro.modelo}:                                                            ${carro.calcularAutonomia()} km`)