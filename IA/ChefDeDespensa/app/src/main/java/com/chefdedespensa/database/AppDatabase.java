package com.chefdedespensa.database;

import android.content.Context;

import androidx.room.Database;
import androidx.room.Room;
import androidx.room.RoomDatabase;

import com.chefdedespensa.model.Ingrediente;

import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Banco de Dados Room local do aplicativo Chef de Despensa.
 * Implementa o padrão Singleton para evitar múltiplas instâncias abertas.
 */
@Database(entities = {Ingrediente.class}, version = 1, exportSchema = false)
public abstract class AppDatabase extends RoomDatabase {

    public abstract IngredienteDao ingredienteDao();

    private static volatile AppDatabase INSTANCIA;
    private static final int NUMERO_DE_THREADS = 4;
    public static final ExecutorService databaseWriteExecutor = Executors.newFixedThreadPool(NUMERO_DE_THREADS);

    public static AppDatabase getDatabase(final Context context) {
        if (INSTANCIA == null) {
            synchronized (AppDatabase.class) {
                if (INSTANCIA == null) {
                    INSTANCIA = Room.databaseBuilder(
                            context.getApplicationContext(),
                            AppDatabase.class,
                            "chef_despensa_db"
                    ).fallbackToDestructiveMigration()
                     .build();
                }
            }
        }
        return INSTANCIA;
    }
}
