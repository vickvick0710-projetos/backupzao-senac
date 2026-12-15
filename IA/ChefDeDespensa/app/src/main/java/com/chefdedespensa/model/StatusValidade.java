package com.chefdedespensa.model;

import com.chefdedespensa.R;

/**
 * Representa os níveis do semáforo de validade para o combate ao desperdício.
 */
public enum StatusValidade {
    VENCIDO("Vencido", R.color.badge_expired_bg, R.color.badge_expired_text),
    URGENTE("Vence logo!", R.color.badge_critical_bg, R.color.badge_critical_text),
    ATENCAO("Atenção", R.color.badge_warning_bg, R.color.badge_warning_text),
    SEGURO("Em dia", R.color.badge_safe_bg, R.color.badge_safe_text);

    private final String rotulo;
    private final int corFundoResId;
    private final int corTextoResId;

    StatusValidade(String rotulo, int corFundoResId, int corTextoResId) {
        this.rotulo = rotulo;
        this.corFundoResId = corFundoResId;
        this.corTextoResId = corTextoResId;
    }

    public String getRotulo() {
        return rotulo;
    }

    public int getCorFundoResId() {
        return corFundoResId;
    }

    public int getCorTextoResId() {
        return corTextoResId;
    }

    /**
     * Calcula o status com base no número de dias restantes até a validade.
     *
     * @param diasRestantes Diferença em dias entre hoje e a validade.
     * @return StatusValidade correspondente.
     */
    public static StatusValidade calcularStatus(long diasRestantes) {
        if (diasRestantes < 0) {
            return VENCIDO;
        } else if (diasRestantes <= 2) {
            return URGENTE;
        } else if (diasRestantes <= 5) {
            return ATENCAO;
        } else {
            return SEGURO;
        }
    }
}
