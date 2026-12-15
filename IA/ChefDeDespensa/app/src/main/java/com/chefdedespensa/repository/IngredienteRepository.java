package com.chefdedespensa.repository;

import android.app.Application;

import androidx.lifecycle.LiveData;

import com.chefdedespensa.database.AppDatabase;
import com.chefdedespensa.database.IngredienteDao;
import com.chefdedespensa.model.Ingrediente;

import java.util.Calendar;
import java.util.List;

/**
 * Padrão Repository: abstrai o acesso às fontes de dados (Room Local).
 */
public class IngredienteRepository {

    private final IngredienteDao ingredienteDao;
    private final LiveData<List<Ingrediente>> todosIngredientes;
    private final LiveData<Integer> alimentosSalvos;

    public IngredienteRepository(Application application) {
        AppDatabase db = AppDatabase.getDatabase(application);
        ingredienteDao = db.ingredienteDao();
        todosIngredientes = ingredienteDao.listarTodosEmEstoque();
        alimentosSalvos = ingredienteDao.contarAlimentosSalvos();
    }

    public LiveData<List<Ingrediente>> getTodosIngredientes() {
        return todosIngredientes;
    }

    public LiveData<Integer> getAlimentosSalvos() {
        return alimentosSalvos;
    }

    public LiveData<List<Ingrediente>> getItensVencendoEm(int dias) {
        Calendar cal = Calendar.getInstance();
        cal.add(Calendar.DAY_OF_YEAR, dias);
        return ingredienteDao.listarItensVencendo(cal.getTimeInMillis());
    }

    public LiveData<List<Ingrediente>> getPorCategoria(String categoria) {
        return ingredienteDao.listarPorCategoria(categoria);
    }

    public void inserir(final Ingrediente ingrediente) {
        AppDatabase.databaseWriteExecutor.execute(() -> {
            ingredienteDao.inserir(ingrediente);
        });
    }

    public void marcarComoConsumido(final int id) {
        AppDatabase.databaseWriteExecutor.execute(() -> {
            ingredienteDao.marcarComoConsumido(id);
        });
    }

    public void deletar(final Ingrediente ingrediente) {
        AppDatabase.databaseWriteExecutor.execute(() -> {
            ingredienteDao.deletar(ingrediente);
        });
    }
}
