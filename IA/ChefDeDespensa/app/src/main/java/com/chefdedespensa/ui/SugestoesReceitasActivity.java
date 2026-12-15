package com.chefdedespensa.ui;

import android.os.Bundle;
import android.view.View;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;
import androidx.lifecycle.ViewModelProvider;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.chefdedespensa.R;
import com.chefdedespensa.adapter.ReceitaAdapter;
import com.chefdedespensa.model.Ingrediente;
import com.chefdedespensa.model.MealDto;
import com.chefdedespensa.viewmodel.ReceitasViewModel;
import com.google.android.material.appbar.MaterialToolbar;
import com.google.android.material.chip.Chip;
import com.google.android.material.chip.ChipGroup;

import java.util.List;

/**
 * Activity que exibe receitas sugeridas pela API TheMealDB baseadas nos ingredientes da despensa.
 */
public class SugestoesReceitasActivity extends AppCompatActivity implements ReceitaAdapter.OnReceitaClickListener {

    private ReceitasViewModel viewModel;
    private ReceitaAdapter adapter;

    private TextView txtIngredienteFoco;
    private ChipGroup chipGroupIngredientesDespensa;
    private ProgressBar progressBarReceitas;
    private RecyclerView recyclerReceitas;
    private LinearLayout layoutEmptyReceitas;
    private TextView txtMensagemVazio;
    private TextView txtSubmensagemVazio;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_sugestoes_receitas);

        inicializarComponentes();
        configurarToolbar();
        configurarRecyclerView();
        configurarViewModel();
    }

    private void inicializarComponentes() {
        txtIngredienteFoco = findViewById(R.id.txtIngredienteFoco);
        chipGroupIngredientesDespensa = findViewById(R.id.chipGroupIngredientesDespensa);
        progressBarReceitas = findViewById(R.id.progressBarReceitas);
        recyclerReceitas = findViewById(R.id.recyclerReceitas);
        layoutEmptyReceitas = findViewById(R.id.layoutEmptyReceitas);
        txtMensagemVazio = findViewById(R.id.txtMensagemVazio);
        txtSubmensagemVazio = findViewById(R.id.txtSubmensagemVazio);
    }

    private void configurarToolbar() {
        MaterialToolbar toolbar = findViewById(R.id.toolbarReceitas);
        toolbar.setNavigationOnClickListener(v -> finish());
    }

    private void configurarRecyclerView() {
        adapter = new ReceitaAdapter(this);
        recyclerReceitas.setLayoutManager(new LinearLayoutManager(this));
        recyclerReceitas.setAdapter(adapter);
    }

    private void configurarViewModel() {
        viewModel = new ViewModelProvider(this).get(ReceitasViewModel.class);

        // 1. Observa os ingredientes locais da despensa para preencher os chips
        viewModel.getIngredientesDespensa().observe(this, this::popularChipsIngredientes);

        // 2. Observa a lista de receitas retornadas da TheMealDB
        viewModel.getReceitas().observe(this, receitas -> {
            String ingrediente = viewModel.getIngredienteAtual().getValue();
            if (receitas == null || receitas.isEmpty()) {
                recyclerReceitas.setVisibility(View.GONE);
                layoutEmptyReceitas.setVisibility(View.VISIBLE);
            } else {
                layoutEmptyReceitas.setVisibility(View.GONE);
                recyclerReceitas.setVisibility(View.VISIBLE);
                adapter.setReceitas(receitas, ingrediente);
            }
        });

        // 3. Observa o estado de carregamento
        viewModel.getIsLoading().observe(this, isLoading -> {
            progressBarReceitas.setVisibility(isLoading ? View.VISIBLE : View.GONE);
            if (isLoading) {
                recyclerReceitas.setVisibility(View.GONE);
                layoutEmptyReceitas.setVisibility(View.GONE);
            }
        });

        // 4. Observa erros de rede
        viewModel.getErro().observe(this, erro -> {
            if (erro != null) {
                txtMensagemVazio.setText("Ops, algo deu errado");
                txtSubmensagemVazio.setText(erro);
                layoutEmptyReceitas.setVisibility(View.VISIBLE);
            }
        });

        // 5. Atualiza o texto de cabeçalho
        viewModel.getIngredienteAtual().observe(this, ingrediente -> {
            if (ingrediente != null && !ingrediente.isEmpty()) {
                txtIngredienteFoco.setText("🍳 Receitas aproveitando o seu: " + ingrediente);
            }
        });
    }

    private void popularChipsIngredientes(List<Ingrediente> ingredientes) {
        chipGroupIngredientesDespensa.removeAllViews();

        if (ingredientes == null || ingredientes.isEmpty()) {
            txtIngredienteFoco.setText("Despensa Vazia");
            txtMensagemVazio.setText("Nenhum alimento cadastrado");
            txtSubmensagemVazio.setText("Cadastre alimentos na sua despensa para receber sugestões personalizadas de combate ao desperdício.");
            layoutEmptyReceitas.setVisibility(View.VISIBLE);
            return;
        }

        // Cria dinamicamente um chip para cada item cadastrado
        for (int i = 0; i < ingredientes.size(); i++) {
            Ingrediente item = ingredientes.get(i);
            Chip chip = new Chip(this, null, com.google.android.material.R.style.Widget_Material3_Chip_Filter);
            chip.setText(item.getNome());
            chip.setCheckable(true);
            chip.setId(View.generateViewId());

            final String nomePt = item.getNome();
            final String termoApi = item.getNomeIngles() != null ? item.getNomeIngles() : item.getNome();

            chip.setOnClickListener(v -> viewModel.buscarReceitas(nomePt, termoApi));

            chipGroupIngredientesDespensa.addView(chip);

            // O primeiro ingrediente (mais urgente por ordenação do Room) é selecionado por padrão!
            if (i == 0) {
                chip.setChecked(true);
                viewModel.buscarReceitas(nomePt, termoApi);
            }
        }
    }

    @Override
    public void onReceitaClick(MealDto receita) {
        // Exibição simplificada para o fluxo MVP
        Toast.makeText(this, "Selecionado: " + receita.getStrMeal(), Toast.LENGTH_SHORT).show();
    }
}
