package com.chefdedespensa.ui;

import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;
import androidx.lifecycle.ViewModelProvider;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.chefdedespensa.R;
import com.chefdedespensa.adapter.IngredienteAdapter;
import com.chefdedespensa.model.CategoriaAlimento;
import com.chefdedespensa.model.Ingrediente;
import com.chefdedespensa.viewmodel.DespensaViewModel;
import com.google.android.material.card.MaterialCardView;
import com.google.android.material.chip.ChipGroup;
import com.google.android.material.floatingactionbutton.FloatingActionButton;

/**
 * Activity principal da Despensa.
 * Observa o ViewModel e atualiza o RecyclerView com os itens cadastrados.
 */
public class DespensaActivity extends AppCompatActivity implements IngredienteAdapter.OnIngredienteClickListener {

    private DespensaViewModel viewModel;
    private IngredienteAdapter adapter;

    private MaterialCardView cardAlertaUrgente;
    private TextView txtTituloAlerta;
    private TextView txtDescricaoAlerta;
    private RecyclerView recyclerIngredientes;
    private LinearLayout layoutEmptyState;
    private ChipGroup chipGroupFiltros;
    private FloatingActionButton fabAdicionar;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_despensa);

        inicializarComponentes();
        configurarRecyclerView();
        configurarViewModel();
        configurarFiltros();
        configurarAcoes();
    }

    private void inicializarComponentes() {
        cardAlertaUrgente = findViewById(R.id.cardAlertaUrgente);
        txtTituloAlerta = findViewById(R.id.txtTituloAlerta);
        txtDescricaoAlerta = findViewById(R.id.txtDescricaoAlerta);
        recyclerIngredientes = findViewById(R.id.recyclerIngredientes);
        layoutEmptyState = findViewById(R.id.layoutEmptyState);
        chipGroupFiltros = findViewById(R.id.chipGroupFiltros);
        fabAdicionar = findViewById(R.id.fabAdicionar);
    }

    private void configurarRecyclerView() {
        adapter = new IngredienteAdapter(this);
        recyclerIngredientes.setLayoutManager(new LinearLayoutManager(this));
        recyclerIngredientes.setAdapter(adapter);
    }

    private void configurarViewModel() {
        viewModel = new ViewModelProvider(this).get(DespensaViewModel.class);

        // Observa a lista de todos os ingredientes em estoque
        viewModel.getTodosIngredientes().observe(this, ingredientes -> {
            if (ingredientes == null || ingredientes.isEmpty()) {
                layoutEmptyState.setVisibility(View.VISIBLE);
                recyclerIngredientes.setVisibility(View.GONE);
            } else {
                layoutEmptyState.setVisibility(View.GONE);
                recyclerIngredientes.setVisibility(View.VISIBLE);
                adapter.setIngredientes(ingredientes);
            }
        });

        // Observa itens críticos para alimentar o banner de alerta
        viewModel.getItensCriticos().observe(this, criticos -> {
            if (criticos != null && !criticos.isEmpty()) {
                cardAlertaUrgente.setVisibility(View.VISIBLE);
                txtTituloAlerta.setText(String.format("🚨 %d alimento(s) vencendo logo!", criticos.size()));
                txtDescricaoAlerta.setText(String.format("Ex: %s precisa de atenção para evitar o desperdício.", criticos.get(0).getNome()));
            } else {
                cardAlertaUrgente.setVisibility(View.GONE);
            }
        });
    }

    private void configurarFiltros() {
        chipGroupFiltros.setOnCheckedStateChangeListener((group, checkedIds) -> {
            if (checkedIds.isEmpty()) return;
            int id = checkedIds.get(0);

            if (id == R.id.chipTodos) {
                viewModel.getTodosIngredientes().observe(this, adapter::setIngredientes);
            } else if (id == R.id.chipVencendoLogo) {
                viewModel.getItensCriticos().observe(this, adapter::setIngredientes);
            } else if (id == R.id.chipHortifruti) {
                viewModel.filtrarPorCategoria(CategoriaAlimento.HORTIFRUTI.getNomeExibicao()).observe(this, adapter::setIngredientes);
            } else if (id == R.id.chipLaticinios) {
                viewModel.filtrarPorCategoria(CategoriaAlimento.LATICINIOS.getNomeExibicao()).observe(this, adapter::setIngredientes);
            } else if (id == R.id.chipProteinas) {
                viewModel.filtrarPorCategoria(CategoriaAlimento.CARNES.getNomeExibicao()).observe(this, adapter::setIngredientes);
            }
        });
    }

    private void configurarAcoes() {
        fabAdicionar.setOnClickListener(v -> {
            Intent intent = new Intent(DespensaActivity.this, CadastroIngredienteActivity.class);
            startActivity(intent);
        });

        findViewById(R.id.btnVerSugestoesAlerta).setOnClickListener(v -> {
            Intent intent = new Intent(DespensaActivity.this, SugestoesReceitasActivity.class);
            startActivity(intent);
        });

        com.google.android.material.bottomnavigation.BottomNavigationView bottomNav = findViewById(R.id.bottomNavigation);
        bottomNav.setOnItemSelectedListener(item -> {
            if (item.getItemId() == R.id.nav_receitas) {
                Intent intent = new Intent(DespensaActivity.this, SugestoesReceitasActivity.class);
                startActivity(intent);
                return true;
            }
            return item.getItemId() == R.id.nav_despensa;
        });
    }

    // --- Callbacks do Adapter ---

    @Override
    public void onItemClick(Ingrediente ingrediente) {
        Toast.makeText(this, "Item: " + ingrediente.getNome(), Toast.LENGTH_SHORT).show();
    }

    @Override
    public void onMarcarConsumidoClick(Ingrediente ingrediente) {
        viewModel.marcarComoConsumido(ingrediente);
        Toast.makeText(this, ingrediente.getNome() + " marcado como consumido! 🌿 Zero Desperdício!", Toast.LENGTH_SHORT).show();
    }
}
