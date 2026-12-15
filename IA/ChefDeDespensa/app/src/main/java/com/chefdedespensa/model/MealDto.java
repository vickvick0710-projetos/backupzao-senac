package com.chefdedespensa.model;

import com.google.gson.annotations.SerializedName;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

/**
 * Data Transfer Object (DTO) representando uma refeição retornada pela API TheMealDB.
 */
public class MealDto implements Serializable {

    @SerializedName("idMeal")
    private String idMeal;

    @SerializedName("strMeal")
    private String strMeal;

    @SerializedName("strMealThumb")
    private String strMealThumb;

    @SerializedName("strCategory")
    private String strCategory;

    @SerializedName("strArea")
    private String strArea;

    @SerializedName("strInstructions")
    private String strInstructions;

    @SerializedName("strYoutube")
    private String strYoutube;

    // Ingredientes mapeados da API TheMealDB (strIngredient1 até strIngredient20)
    @SerializedName("strIngredient1") private String strIngredient1;
    @SerializedName("strIngredient2") private String strIngredient2;
    @SerializedName("strIngredient3") private String strIngredient3;
    @SerializedName("strIngredient4") private String strIngredient4;
    @SerializedName("strIngredient5") private String strIngredient5;
    @SerializedName("strIngredient6") private String strIngredient6;
    @SerializedName("strIngredient7") private String strIngredient7;
    @SerializedName("strIngredient8") private String strIngredient8;

    @SerializedName("strMeasure1") private String strMeasure1;
    @SerializedName("strMeasure2") private String strMeasure2;
    @SerializedName("strMeasure3") private String strMeasure3;
    @SerializedName("strMeasure4") private String strMeasure4;

    public MealDto() {
    }

    public MealDto(String idMeal, String strMeal, String strMealThumb) {
        this.idMeal = idMeal;
        this.strMeal = strMeal;
        this.strMealThumb = strMealThumb;
    }

    public String getIdMeal() {
        return idMeal;
    }

    public void setIdMeal(String idMeal) {
        this.idMeal = idMeal;
    }

    public String getStrMeal() {
        return strMeal;
    }

    public void setStrMeal(String strMeal) {
        this.strMeal = strMeal;
    }

    public String getStrMealThumb() {
        return strMealThumb;
    }

    public void setStrMealThumb(String strMealThumb) {
        this.strMealThumb = strMealThumb;
    }

    public String getStrCategory() {
        return strCategory != null ? strCategory : "Geral";
    }

    public void setStrCategory(String strCategory) {
        this.strCategory = strCategory;
    }

    public String getStrArea() {
        return strArea != null ? strArea : "Internacional";
    }

    public void setStrArea(String strArea) {
        this.strArea = strArea;
    }

    public String getStrInstructions() {
        return strInstructions;
    }

    public void setStrInstructions(String strInstructions) {
        this.strInstructions = strInstructions;
    }

    public String getStrYoutube() {
        return strYoutube;
    }

    public void setStrYoutube(String strYoutube) {
        this.strYoutube = strYoutube;
    }

    /**
     * Retorna a lista dos primeiros ingredientes não nulos para conferência na despensa.
     */
    public List<String> getListaIngredientes() {
        List<String> list = new ArrayList<>();
        adicionarSeValido(list, strIngredient1, strMeasure1);
        adicionarSeValido(list, strIngredient2, strMeasure2);
        adicionarSeValido(list, strIngredient3, strMeasure3);
        adicionarSeValido(list, strIngredient4, strMeasure4);
        adicionarSeValido(list, strIngredient5, null);
        adicionarSeValido(list, strIngredient6, null);
        adicionarSeValido(list, strIngredient7, null);
        adicionarSeValido(list, strIngredient8, null);
        return list;
    }

    private void adicionarSeValido(List<String> list, String ingrediente, String medida) {
        if (ingrediente != null && !ingrediente.trim().isEmpty()) {
            if (medida != null && !medida.trim().isEmpty()) {
                list.add(medida.trim() + " " + ingrediente.trim());
            } else {
                list.add(ingrediente.trim());
            }
        }
    }
}
