package com.chefdedespensa.database;

import androidx.lifecycle.LiveData;
import androidx.room.Dao;
import androidx.room.Delete;
import androidx.room.Insert;
import androidx.room.Query;
import androidx.room.Update;

import com.chefdedespensa.model.Ingrediente;

import java.util.List;

/**
 * Data Access Object (DAO) para operações de banco com os Ingredientes.
 */
@Dao
public interface IngredienteDao {

    // Retorna todos os alimentos disponíveis no estoque ordenados pela validade (mais urgentes primeiro)
    @Query("SELECT * FROM ingredientes WHERE consumido = 0 ORDER BY dataValidade ASC")
    LiveData<List<Ingrediente>> listarTodosEmEstoque();

    // Retorna a lista síncrona (para chamadas em background/repositório)
    @Query("SELECT * FROM ingredientes WHERE consumido = 0 ORDER BY dataValidade ASC")
    List<Ingrediente> listarTodosEmEstoqueSync();

    // Retorna apenas os ingredientes críticos (vencendo até a data limite em millis)
    @Query("SELECT * FROM ingredientes WHERE consumido = 0 AND dataValidade <= :limiteMillis ORDER BY dataValidade ASC")
    LiveData<List<Ingrediente>> listarItensVencendo(long limiteMillis);

    // Filtra alimentos por categoria
    @Query("SELECT * FROM ingredientes WHERE consumido = 0 AND categoria = :categoria ORDER BY dataValidade ASC")
    LiveData<List<Ingrediente>> listarPorCategoria(String categoria);

    // Busca um ingrediente específico por ID
    @Query("SELECT * FROM ingredientes WHERE id = :id LIMIT 1")
    Ingrediente buscarPorId(int id);

    // Insere um novo ingrediente
    @Insert
    long inserir(Ingrediente ingrediente);

    // Atualiza dados de um ingrediente existente
    @Update
    void atualizar(Ingrediente ingrediente);

    // Marca um ingrediente como consumido (evitando desperdício)
    @Query("UPDATE ingredientes SET consumido = 1 WHERE id = :id")
    void marcarComoConsumido(int id);

    // Remove um ingrediente
    @Delete
    void deletar(Ingrediente ingrediente);

    // Conta quantos alimentos foram consumidos com sucesso (Métrica Zero Desperdício)
    @Query("SELECT COUNT(*) FROM ingredientes WHERE consumido = 1")
    LiveData<Integer> contarAlimentosSalvos();
}
