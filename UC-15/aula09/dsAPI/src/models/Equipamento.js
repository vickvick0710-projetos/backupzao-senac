class Equipamento{
  constructor(id, patrimonio, descricao, laboratorio, status) {
    this.id = id;
    this.patrimonio = patrimonio;
    this.descricao = descricao; 
    this.laboratorio = laboratorio; 
    this.status = status; 
  }
}

module.exports = Equipamento;