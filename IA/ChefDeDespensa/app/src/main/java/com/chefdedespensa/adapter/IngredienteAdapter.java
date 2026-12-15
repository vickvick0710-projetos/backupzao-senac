package com.chefdedespensa.adapter;

import android.content.Context;
import android.content.res.ColorStateList;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import android.widget.ImageButton;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.core.content.ContextCompat;
import androidx.recyclerview.widget.RecyclerView;

import com.chefdedespensa.R;
import com.chefdedespensa.model.CategoriaAlimento;
import com.chefdedespensa.model.Ingrediente;
import com.chefdedespensa.model.StatusValidade;

import java.util.ArrayList;
import java.util.List;

/**
 * Adapter para gerenciar a exibição dos itens na despensa com suporte ao semáforo de validade.
 */
public class IngredienteAdapter extends RecyclerView.Adapter<IngredienteAdapter.IngredienteViewHolder> {

    public interface OnIngredienteClickListener {
        void onItemClick(Ingrediente ingrediente);
        void onMarcarConsumidoClick(Ingrediente ingrediente);
    }

    private List<Ingrediente> ingredientes = new ArrayList<>();
    private final OnIngredienteClickListener listener;

    public IngredienteAdapter(OnIngredienteClickListener listener) {
        this.listener = listener;
    }

    public void setIngredientes(List<Ingrediente> novosIngredientes) {
        this.ingredientes = (novosIngredientes != null) ? novosIngredientes : new ArrayList<>();
        notifyDataSetChanged();
    }

    @NonNull
    @Override
    public IngredienteViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext())
                .inflate(R.layout.item_ingrediente, parent, false);
        return new IngredienteViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull IngredienteViewHolder holder, int position) {
        Ingrediente ingrediente = ingredientes.get(position);
        holder.bind(ingrediente, listener);
    }

    @Override
    public int getItemCount() {
        return ingredientes.size();
    }

    static class IngredienteViewHolder extends RecyclerView.ViewHolder {

        private final TextView txtEmojiCategoria;
        private final TextView txtNomeIngrediente;
        private final TextView txtQuantidade;
        private final TextView badgeValidade;
        private final ImageButton btnConsumir;

        public IngredienteViewHolder(@NonNull View itemView) {
            super(itemView);
            txtEmojiCategoria = itemView.findViewById(R.id.txtEmojiCategoria);
            txtNomeIngrediente = itemView.findViewById(R.id.txtNomeIngrediente);
            txtQuantidade = itemView.findViewById(R.id.txtQuantidade);
            badgeValidade = itemView.findViewById(R.id.badgeValidade);
            btnConsumir = itemView.findViewById(R.id.btnConsumir);
        }

        public void bind(final Ingrediente ingrediente, final OnIngredienteClickListener listener) {
            Context context = itemView.getContext();

            // 1. Nome e Quantidade
            txtNomeIngrediente.setText(ingrediente.getNome());
            txtQuantidade.setText(String.format("%s • %s", 
                    ingrediente.getQuantidadeFormatada(), 
                    ingrediente.getCategoria() != null ? ingrediente.getCategoria() : "Geral"));

            // 2. Emoji da Categoria
            String emoji = "📦";
            for (CategoriaAlimento cat : CategoriaAlimento.values()) {
                if (cat.name().equalsIgnoreCase(ingrediente.getCategoria()) ||
                    cat.getNomeExibicao().equalsIgnoreCase(ingrediente.getCategoria())) {
                    emoji = cat.getEmoji();
                    break;
                }
            }
            txtEmojiCategoria.setText(emoji);

            // 3. Status de Validade Dinâmico (Semáforo do Stitch)
            StatusValidade status = ingrediente.obterStatusValidade();
            badgeValidade.setText(ingrediente.getTextoValidadeFormatado());

            int corFundo = ContextCompat.getColor(context, status.getCorFundoResId());
            int corTexto = ContextCompat.getColor(context, status.getCorTextoResId());

            badgeValidade.setBackgroundTintList(ColorStateList.valueOf(corFundo));
            badgeValidade.setTextColor(corTexto);

            // 4. Ações de clique
            itemView.setOnClickListener(v -> {
                if (listener != null) {
                    listener.onItemClick(ingrediente);
                }
            });

            btnConsumir.setOnClickListener(v -> {
                if (listener != null) {
                    listener.onMarcarConsumidoClick(ingrediente);
                }
            });
        }
    }
}
