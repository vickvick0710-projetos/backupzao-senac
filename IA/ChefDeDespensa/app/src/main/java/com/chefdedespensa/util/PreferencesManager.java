package com.chefdedespensa.util;

import android.content.Context;
import android.content.SharedPreferences;

/**
 * Gerenciador centralizado de SharedPreferences para o aplicativo Chef de Despensa.
 * Armazena restrições alimentares do usuário e configurações de alertas de validade.
 */
public class PreferencesManager {

    private static final String PREF_NAME = "chef_despensa_prefs";

    // Chaves de Restrições Alimentares
    private static final String KEY_SEM_LACTOSE = "pref_sem_lactose";
    private static final String KEY_SEM_GLUTEN = "pref_sem_gluten";
    private static final String KEY_VEGETARIANO = "pref_vegetariano";
    private static final String KEY_VEGANO = "pref_vegano";
    private static final String KEY_SEM_FRUTOS_MAR = "pref_sem_frutos_mar";

    // Chaves de Notificações e Alertas
    private static final String KEY_ALERTAS_ATIVOS = "pref_alertas_ativos";
    private static final String KEY_DIAS_ANTECEDENCIA = "pref_dias_antecedencia";

    private final SharedPreferences prefs;

    public PreferencesManager(Context context) {
        this.prefs = context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
    }

    // --- Restrições Alimentares ---

    public boolean isSemLactose() {
        return prefs.getBoolean(KEY_SEM_LACTOSE, false);
    }

    public void setSemLactose(boolean value) {
        prefs.edit().putBoolean(KEY_SEM_LACTOSE, value).apply();
    }

    public boolean isSemGluten() {
        return prefs.getBoolean(KEY_SEM_GLUTEN, false);
    }

    public void setSemGluten(boolean value) {
        prefs.edit().putBoolean(KEY_SEM_GLUTEN, value).apply();
    }

    public boolean isVegetariano() {
        return prefs.getBoolean(KEY_VEGETARIANO, false);
    }

    public void setVegetariano(boolean value) {
        prefs.edit().putBoolean(KEY_VEGETARIANO, value).apply();
    }

    public boolean isVegano() {
        return prefs.getBoolean(KEY_VEGANO, false);
    }

    public void setVegano(boolean value) {
        prefs.edit().putBoolean(KEY_VEGANO, value).apply();
    }

    public boolean isSemFrutosDoMar() {
        return prefs.getBoolean(KEY_SEM_FRUTOS_MAR, false);
    }

    public void setSemFrutosDoMar(boolean value) {
        prefs.edit().putBoolean(KEY_SEM_FRUTOS_MAR, value).apply();
    }

    // --- Notificações e Validade ---

    public boolean isAlertasAtivos() {
        return prefs.getBoolean(KEY_ALERTAS_ATIVOS, true);
    }

    public void setAlertasAtivos(boolean value) {
        prefs.edit().putBoolean(KEY_ALERTAS_ATIVOS, value).apply();
    }

    public int getDiasAntecedencia() {
        return prefs.getInt(KEY_DIAS_ANTECEDENCIA, 3);
    }

    public void setDiasAntecedencia(int dias) {
        prefs.edit().putInt(KEY_DIAS_ANTECEDENCIA, dias).apply();
    }

    // Limpar todas as preferências
    public void limparPreferencias() {
        prefs.edit().clear().apply();
    }
}
