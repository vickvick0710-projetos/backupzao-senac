package com.chefdedespensa.network;

import com.chefdedespensa.model.MealResponse;

import retrofit2.Call;
import retrofit2.http.GET;
import retrofit2.http.Query;

/**
 * Interface Retrofit com os contratos de endpoint da TheMealDB API.
 */
public interface TheMealDbApi {

    /**
     * Filtra receitas ilustradas com base em um ingrediente principal.
     * Exemplo: https://www.themealdb.com/api/json/v1/1/filter.php?i=chicken_breast
     */
    @GET("filter.php")
    Call<MealResponse> buscarReceitasPorIngrediente(@Query("i") String ingrediente);

    /**
     * Obtém os detalhes completos (ingredientes, quantidades e modo de preparo) por ID da receita.
     * Exemplo: https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772
     */
    @GET("lookup.php")
    Call<MealResponse> buscarDetalhesPorId(@Query("i") String idMeal);
}
