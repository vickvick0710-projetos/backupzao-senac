package com.chefdedespensa.viewmodel;

import android.app.Application;

import androidx.annotation.NonNull;
import androidx.lifecycle.AndroidViewModel;
import androidx.lifecycle.LiveData;

import com.chefdedespensa.model.Ingrediente;
import com.chefdedespensa.repository.IngredienteRepository;

import java.util.List;

/**
 * ViewModel para a tela de Despensa.
 * Mantém os dados sobrevivendo a rotações de tela e desconecta a UI do banco.
 */
public class DespensaViewModel extends AndroidViewModel {

    private final IngredienteRepository repository;
    private final LiveData<List<Ingrediente>> todosIngredientes;
    private final LiveData<List<Ingrediente>> itensCriticos;
    private final LiveData<Integer> alimentosSalvos;

    public DespensaViewModel(@NonNull Application application) {
        super(application);
        repository = new IngredienteRepository(application);
        todosIngredientes = repository.getTodosIngredientes();
        // Considera crítico itens vencendo nos próximos 2 dias
        itensCriticos = repository.getItensVencendoEm(2);
        alimentosSalvos = repository.getAlimentosSalvos();
    }

    public LiveData<List<Ingrediente>> getTodosIngredientes() {
        return todosIngredientes;
    }

    public LiveData<List<Ingrediente>> getItensCriticos() {
        return itensCriticos;
    }

    public LiveData<Integer> getAlimentosSalvos() {
        return alimentosSalvos;
    }

    public LiveData<List<Ingrediente>> filtrarPorCategoria(String categoria) {
        return repository.getPorCategoria(categoria);
    }

    public void marcarComoConsumido(Ingrediente ingrediente) {
        repository.marcarComoConsumido(ingrediente.getId());
    }

    public void adicionarIngrediente(Ingrediente ingrediente) {
        repository.inserir(ingrediente);
    }
}
