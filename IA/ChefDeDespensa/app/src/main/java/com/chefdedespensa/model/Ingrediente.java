package com.chefdedespensa.model;

import androidx.room.Entity;
import androidx.room.PrimaryKey;

import java.io.Serializable;
import java.util.Calendar;
import java.util.concurrent.TimeUnit;

/**
 * Entidade Room e Modelo de Negócio representando um alimento na despensa.
 */
@Entity(tableName = "ingredientes")
public class Ingrediente implements Serializable {

    @PrimaryKey(autoGenerate = true)
    private int id;

    private String nome;

    // Nome em inglês para facilitar a busca de receitas no Retrofit (TheMealDB)
    private String nomeIngles;

    private String categoria; // Nome da CategoriaAlimento

    private double quantidade;

    private String unidadeMedida; // Ex: "un", "kg", "g", "L", "ml"

    private long dataValidade; // Timestamp em milissegundos

    private long dataCadastro; // Timestamp de quando foi adicionado

    private boolean consumido; // false = em estoque, true = já consumido

    // Construtor vazio exigido pelo Room
    public Ingrediente() {
    }

    // Construtor completo para criação facilitada
    public Ingrediente(String nome, String nomeIngles, String categoria, double quantidade, 
                       String unidadeMedida, long dataValidade) {
        this.nome = nome;
        this.nomeIngles = nomeIngles;
        this.categoria = categoria;
        this.quantidade = quantidade;
        this.unidadeMedida = unidadeMedida;
        this.dataValidade = dataValidade;
        this.dataCadastro = System.currentTimeMillis();
        this.consumido = false;
    }

    // --- Métodos de Regra de Negócio (POO) ---

    /**
     * Calcula quantos dias faltam para o ingrediente vencer.
     * Zera as horas para comparar apenas os dias de calendário.
     */
    public long calcularDiasRestantes() {
        Calendar hoje = Calendar.getInstance();
        hoje.set(Calendar.HOUR_OF_DAY, 0);
        hoje.set(Calendar.MINUTE, 0);
        hoje.set(Calendar.SECOND, 0);
        hoje.set(Calendar.MILLISECOND, 0);

        Calendar validade = Calendar.getInstance();
        validade.setTimeInMillis(this.dataValidade);
        validade.set(Calendar.HOUR_OF_DAY, 0);
        validade.set(Calendar.MINUTE, 0);
        validade.set(Calendar.SECOND, 0);
        validade.set(Calendar.MILLISECOND, 0);

        long diferencaMillis = validade.getTimeInMillis() - hoje.getTimeInMillis();
        return TimeUnit.MILLISECONDS.toDays(diferencaMillis);
    }

    /**
     * Retorna o status visual no semáforo de validade.
     */
    public StatusValidade obterStatusValidade() {
        return StatusValidade.calcularStatus(calcularDiasRestantes());
    }

    /**
     * Retorna uma representação amigável da quantidade (Ex: "2 un", "500 g").
     */
    public String getQuantidadeFormatada() {
        if (quantidade == (long) quantidade) {
            return String.format("%d %s", (long) quantidade, unidadeMedida != null ? unidadeMedida : "");
        } else {
            return String.format("%.1f %s", quantidade, unidadeMedida != null ? unidadeMedida : "");
        }
    }

    /**
     * Retorna o texto formatado para o badge de validade (Ex: "Vence hoje", "Vence em 3 dias").
     */
    public String getTextoValidadeFormatado() {
        long dias = calcularDiasRestantes();
        if (dias < 0) {
            return String.format("Venceu há %d dia(s)", Math.abs(dias));
        } else if (dias == 0) {
            return "Vence hoje!";
        } else if (dias == 1) {
            return "Vence amanhã!";
        } else {
            return String.format("Vence em %d dias", dias);
        }
    }

    // --- Getters e Setters ---

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getNomeIngles() {
        return nomeIngles;
    }

    public void setNomeIngles(String nomeIngles) {
        this.nomeIngles = nomeIngles;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public double getQuantidade() {
        return quantidade;
    }

    public void setQuantidade(double quantidade) {
        this.quantidade = quantidade;
    }

    public String getUnidadeMedida() {
        return unidadeMedida;
    }

    public void setUnidadeMedida(String unidadeMedida) {
        this.unidadeMedida = unidadeMedida;
    }

    public long getDataValidade() {
        return dataValidade;
    }

    public void setDataValidade(long dataValidade) {
        this.dataValidade = dataValidade;
    }

    public long getDataCadastro() {
        return dataCadastro;
    }

    public void setDataCadastro(long dataCadastro) {
        this.dataCadastro = dataCadastro;
    }

    public boolean isConsumido() {
        return consumido;
    }

    public void setConsumido(boolean consumido) {
        this.consumido = consumido;
    }
}
