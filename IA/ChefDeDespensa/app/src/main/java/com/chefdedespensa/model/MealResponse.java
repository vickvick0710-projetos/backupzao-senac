package com.chefdedespensa.model;

import com.google.gson.annotations.SerializedName;

import java.util.List;

/**
 * Resposta raiz do JSON retornado pela API TheMealDB.
 * Formato padrão: { "meals": [ ... ] }
 */
public class MealResponse {

    @SerializedName("meals")
    private List<MealDto> meals;

    public List<MealDto> getMeals() {
        return meals;
    }

    public void setMeals(List<MealDto> meals) {
        this.meals = meals;
    }
}
