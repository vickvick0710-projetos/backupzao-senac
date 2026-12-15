package com.chefdedespensa.viewmodel;

import android.app.Application;

import androidx.annotation.NonNull;
import androidx.lifecycle.AndroidViewModel;
import androidx.lifecycle.LiveData;
import androidx.lifecycle.MutableLiveData;

import com.chefdedespensa.model.Ingrediente;
import com.chefdedespensa.model.MealDto;
import com.chefdedespensa.model.MealResponse;
import com.chefdedespensa.network.RetrofitClient;
import com.chefdedespensa.repository.IngredienteRepository;

import java.util.Collections;
import java.util.List;

import retrofit2.Call;
import retrofit2.Callback;
import retrofit2.Response;

/**
 * ViewModel responsável pela lógica de consulta à API TheMealDB e cruzamento com a despensa local.
 */
public class ReceitasViewModel extends AndroidViewModel {

    private final IngredienteRepository repository;
    private final LiveData<List<Ingrediente>> ingredientesDespensa;

    private final MutableLiveData<List<MealDto>> receitasLiveData = new MutableLiveData<>();
    private final MutableLiveData<Boolean> isLoadingLiveData = new MutableLiveData<>(false);
    private final MutableLiveData<String> erroLiveData = new MutableLiveData<>(null);
    private final MutableLiveData<String> ingredienteAtualLiveData = new MutableLiveData<>("");

    public ReceitasViewModel(@NonNull Application application) {
        super(application);
        repository = new IngredienteRepository(application);
        ingredientesDespensa = repository.getTodosIngredientes();
    }

    public LiveData<List<Ingrediente>> getIngredientesDespensa() {
        return ingredientesDespensa;
    }

    public LiveData<List<MealDto>> getReceitas() {
        return receitasLiveData;
    }

    public LiveData<Boolean> getIsLoading() {
        return isLoadingLiveData;
    }

    public LiveData<String> getErro() {
        return erroLiveData;
    }

    public LiveData<String> getIngredienteAtual() {
        return ingredienteAtualLiveData;
    }

    /**
     * Dispara a chamada de rede no Retrofit para o TheMealDB.
     *
     * @param nomePt    Nome em português para exibição na UI.
     * @param termoApi  Termo em inglês para o endpoint filter.php?i={termoApi}.
     */
    public void buscarReceitas(String nomePt, String termoApi) {
        if (termoApi == null || termoApi.trim().isEmpty()) {
            termoApi = "chicken";
        }

        ingredienteAtualLiveData.setValue(nomePt);
        isLoadingLiveData.setValue(true);
        erroLiveData.setValue(null);

        RetrofitClient.getApi().buscarReceitasPorIngrediente(termoApi.trim().toLowerCase())
                .enqueue(new Callback<MealResponse>() {
                    @Override
                    public void onResponse(@NonNull Call<MealResponse> call, @NonNull Response<MealResponse> response) {
                        isLoadingLiveData.setValue(false);
                        if (response.isSuccessful() && response.body() != null) {
                            List<MealDto> lista = response.body().getMeals();
                            if (lista != null && !lista.isEmpty()) {
                                receitasLiveData.setValue(lista);
                            } else {
                                receitasLiveData.setValue(Collections.emptyList());
                                erroLiveData.setValue("Nenhuma receita encontrada especificamente com " + nomePt + ". Tente outro item!");
                            }
                        } else {
                            receitasLiveData.setValue(Collections.emptyList());
                            erroLiveData.setValue("Falha ao carregar receitas do servidor.");
                        }
                    }

                    @Override
                    public void onFailure(@NonNull Call<MealResponse> call, @NonNull Throwable t) {
                        isLoadingLiveData.setValue(false);
                        receitasLiveData.setValue(Collections.emptyList());
                        erroLiveData.setValue("Sem conexão com a internet ou erro no serviço: " + t.getMessage());
                    }
                });
    }
}
