package com.chefdedespensa.ui;

import android.app.DatePickerDialog;
import android.os.Bundle;
import android.text.Editable;
import android.text.TextWatcher;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;

import com.chefdedespensa.R;
import com.chefdedespensa.model.CategoriaAlimento;
import com.chefdedespensa.model.Ingrediente;
import com.chefdedespensa.repository.IngredienteRepository;
import com.chefdedespensa.util.TradutorIngredientes;
import com.google.android.material.appbar.MaterialToolbar;
import com.google.android.material.button.MaterialButton;
import com.google.android.material.card.MaterialCardView;
import com.google.android.material.chip.Chip;
import com.google.android.material.chip.ChipGroup;
import com.google.android.material.textfield.TextInputEditText;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Locale;
import java.util.concurrent.TimeUnit;

/**
 * Activity para cadastro de novos ingredientes na despensa.
 * Inclui validação de dados, DatePickerDialog e integração com o repositório Room.
 */
public class CadastroIngredienteActivity extends AppCompatActivity {

    private TextInputEditText edtNomeAlimento;
    private TextInputEditText edtQuantidade;
    private ChipGroup chipGroupSugestoesRapidas;
    private ChipGroup chipGroupCategorias;
    private ChipGroup chipGroupUnidades;
    private MaterialCardView cardDataValidade;
    private TextView txtDataSelecionada;
    private TextView badgePrevisaoDias;
    private TextView txtDicaSustentavel;
    private MaterialButton btnSalvarIngrediente;

    private Calendar calendarValidade;
    private IngredienteRepository repository;

    private final SimpleDateFormat dateFormat = new SimpleDateFormat("dd 'de' MMMM 'de' yyyy", new Locale("pt", "BR"));

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_cadastro_ingrediente);

        repository = new IngredienteRepository(getApplication());
        inicializarComponentes();
        configurarToolbar();
        configurarDataValidadeInicial();
        configurarChipsRapidos();
        configurarEscutaTexto();
        configurarBotaoSalvar();
    }

    private void inicializarComponentes() {
        edtNomeAlimento = findViewById(R.id.edtNomeAlimento);
        edtQuantidade = findViewById(R.id.edtQuantidade);
        chipGroupSugestoesRapidas = findViewById(R.id.chipGroupSugestoesRapidas);
        chipGroupCategorias = findViewById(R.id.chipGroupCategorias);
        chipGroupUnidades = findViewById(R.id.chipGroupUnidades);
        cardDataValidade = findViewById(R.id.cardDataValidade);
        txtDataSelecionada = findViewById(R.id.txtDataSelecionada);
        badgePrevisaoDias = findViewById(R.id.badgePrevisaoDias);
        txtDicaSustentavel = findViewById(R.id.txtDicaSustentavel);
        btnSalvarIngrediente = findViewById(R.id.btnSalvarIngrediente);
    }

    private void configurarToolbar() {
        MaterialToolbar toolbar = findViewById(R.id.toolbarCadastro);
        toolbar.setNavigationOnClickListener(v -> finish());
    }

    private void configurarDataValidadeInicial() {
        // Padrão inicial: 3 dias a partir de hoje
        calendarValidade = Calendar.getInstance();
        calendarValidade.add(Calendar.DAY_OF_YEAR, 3);
        atualizarVisualizacaoData();

        cardDataValidade.setOnClickListener(v -> abrirDatePicker());
    }

    private void abrirDatePicker() {
        DatePickerDialog datePickerDialog = new DatePickerDialog(
                this,
                (view, year, month, dayOfMonth) -> {
                    calendarValidade.set(Calendar.YEAR, year);
                    calendarValidade.set(Calendar.MONTH, month);
                    calendarValidade.set(Calendar.DAY_OF_MONTH, dayOfMonth);
                    atualizarVisualizacaoData();
                },
                calendarValidade.get(Calendar.YEAR),
                calendarValidade.get(Calendar.MONTH),
                calendarValidade.get(Calendar.DAY_OF_MONTH)
        );
        datePickerDialog.show();
    }

    private void atualizarVisualizacaoData() {
        txtDataSelecionada.setText(dateFormat.format(calendarValidade.getTime()));

        // Calcula dias restantes em relação a hoje
        Calendar hoje = Calendar.getInstance();
        long diffMillis = calendarValidade.getTimeInMillis() - hoje.getTimeInMillis();
        long dias = TimeUnit.MILLISECONDS.toDays(diffMillis);

        if (dias <= 0) {
            badgePrevisaoDias.setText("Hoje / Vencido");
        } else if (dias == 1) {
            badgePrevisaoDias.setText("1 dia");
        } else {
            badgePrevisaoDias.setText(dias + " dias");
        }
    }

    private void configurarChipsRapidos() {
        findViewById(R.id.chipRapidoTomate).setOnClickListener(v -> preencherRapido("Tomate Italiano", R.id.chipCatHortifruti, R.id.chipG, "400"));
        findViewById(R.id.chipRapidoOvos).setOnClickListener(v -> preencherRapido("Ovos Brancos", R.id.chipCatLaticinios, R.id.chipUn, "6"));
        findViewById(R.id.chipRapidoFrango).setOnClickListener(v -> preencherRapido("Peito de Frango", R.id.chipCatCarnes, R.id.chipG, "500"));
        findViewById(R.id.chipRapidoQueijo).setOnClickListener(v -> preencherRapido("Queijo Muçarela", R.id.chipCatLaticinios, R.id.chipG, "200"));
        findViewById(R.id.chipRapidoMaca).setOnClickListener(v -> preencherRapido("Maçã Gala", R.id.chipCatHortifruti, R.id.chipUn, "4"));
    }

    private void preencherRapido(String nome, int catChipId, int unitChipId, String quantidade) {
        edtNomeAlimento.setText(nome);
        edtQuantidade.setText(quantidade);
        chipGroupCategorias.check(catChipId);
        chipGroupUnidades.check(unitChipId);
        txtDicaSustentavel.setText(TradutorIngredientes.obterDicaConservacao(nome));
    }

    private void configurarEscutaTexto() {
        edtNomeAlimento.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {}

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                if (s.length() > 2) {
                    txtDicaSustentavel.setText(TradutorIngredientes.obterDicaConservacao(s.toString()));
                }
            }

            @Override
            public void afterTextChanged(Editable s) {}
        });
    }

    private void configurarBotaoSalvar() {
        btnSalvarIngrediente.setOnClickListener(v -> validarESalvar());
    }

    private void validarESalvar() {
        String nome = edtNomeAlimento.getText() != null ? edtNomeAlimento.getText().toString().trim() : "";
        String strQtd = edtQuantidade.getText() != null ? edtQuantidade.getText().toString().trim() : "";

        // 1. Validação de Nome
        if (nome.isEmpty()) {
            edtNomeAlimento.setError("Informe o nome do alimento");
            edtNomeAlimento.requestFocus();
            return;
        }

        // 2. Validação de Quantidade
        double quantidade;
        try {
            quantidade = Double.parseDouble(strQtd);
            if (quantidade <= 0) {
                edtQuantidade.setError("Quantidade deve ser maior que 0");
                edtQuantidade.requestFocus();
                return;
            }
        } catch (NumberFormatException e) {
            edtQuantidade.setError("Quantidade inválida");
            edtQuantidade.requestFocus();
            return;
        }

        // 3. Obtenção da Categoria Selecionada
        String categoria = CategoriaAlimento.HORTIFRUTI.getNomeExibicao();
        int catId = chipGroupCategorias.getCheckedChipId();
        if (catId == R.id.chipCatLaticinios) {
            categoria = CategoriaAlimento.LATICINIOS.getNomeExibicao();
        } else if (catId == R.id.chipCatCarnes) {
            categoria = CategoriaAlimento.CARNES.getNomeExibicao();
        } else if (catId == R.id.chipCatGraos) {
            categoria = CategoriaAlimento.GRAOS_MERCEARIA.getNomeExibicao();
        }

        // 4. Obtenção da Unidade de Medida
        String unidade = "un";
        int unitId = chipGroupUnidades.getCheckedChipId();
        if (unitId != -1) {
            Chip chipSelecionado = findViewById(unitId);
            if (chipSelecionado != null) {
                unidade = chipSelecionado.getText().toString();
            }
        }

        // 5. Tradução automática para consulta na API TheMealDB
        String nomeIngles = TradutorIngredientes.traduzirParaIngles(nome);

        // 6. Criação do Objeto de Modelo POO
        Ingrediente novoIngrediente = new Ingrediente(
                nome,
                nomeIngles,
                categoria,
                quantidade,
                unidade,
                calendarValidade.getTimeInMillis()
        );

        // 7. Persistência no Banco Room
        repository.inserir(novoIngrediente);

        Toast.makeText(this, "🌿 " + nome + " guardado na despensa com sucesso!", Toast.LENGTH_SHORT).show();
        finish();
    }
}
