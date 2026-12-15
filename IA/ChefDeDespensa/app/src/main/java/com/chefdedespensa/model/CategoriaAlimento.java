package com.chefdedespensa.model;

/**
 * Categorias de alimentos para organização na despensa.
 */
public enum CategoriaAlimento {
    HORTIFRUTI("Hortifrúti", "🍅"),
    LATICINIOS("Laticínios", "🧀"),
    CARNES("Carnes & Proteínas", "🥩"),
    GRAOS_MERCEARIA("Grãos & Mercearia", "🌾"),
    BEBIDAS("Bebidas", "🧃"),
    OUTROS("Outros", "📦");

    private final String nomeExibicao;
    private final String emoji;

    CategoriaAlimento(String nomeExibicao, String emoji) {
        this.nomeExibicao = nomeExibicao;
        this.emoji = emoji;
    }

    public String getNomeExibicao() {
        return nomeExibicao;
    }

    public String getEmoji() {
        return emoji;
    }

    @Override
    public String toString() {
        return emoji + " " + nomeExibicao;
    }
}
