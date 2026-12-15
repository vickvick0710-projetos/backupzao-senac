class Veiculo {
    constructor (placa, modelo, capcidadeTanque, consumoPorKm){
        this.placa = placa
        this.modelo = modelo
        this.capcidadeTanque = capcidadeTanque
        this.consumoPorKm = consumoPorKm
    }

    calcularAutonomia(){
        return this.capcidadeTanque * this.consumoPorKm
    }
}

module.exports = Veiculo