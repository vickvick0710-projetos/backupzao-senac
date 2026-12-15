package com.chefdedespensa.adapter;

import android.content.Context;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ImageView;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;

import com.bumptech.glide.Glide;
import com.bumptech.glide.load.resource.bitmap.CenterCrop;
import com.bumptech.glide.load.resource.bitmap.RoundedCorners;
import com.chefdedespensa.R;
import com.chefdedespensa.model.MealDto;

import java.util.ArrayList;
import java.util.List;

/**
 * Adapter do RecyclerView para exibição dos cards de receitas sugeridas pela TheMealDB.
 */
public class ReceitaAdapter extends RecyclerView.Adapter<ReceitaAdapter.ReceitaViewHolder> {

    public interface OnReceitaClickListener {
        void onReceitaClick(MealDto receita);
    }

    private List<MealDto> receitas = new ArrayList<>();
    private final OnReceitaClickListener listener;
    private String ingredienteAtual = "";

    public ReceitaAdapter(OnReceitaClickListener listener) {
        this.listener = listener;
    }

    public void setReceitas(List<MealDto> novasReceitas, String ingredienteDestaque) {
        this.receitas = (novasReceitas != null) ? novasReceitas : new ArrayList<>();
        this.ingredienteAtual = (ingredienteDestaque != null) ? ingredienteDestaque : "";
        notifyDataSetChanged();
    }

    @NonNull
    @Override
    public ReceitaViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext())
                .inflate(R.layout.item_receita, parent, false);
        return new ReceitaViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull ReceitaViewHolder holder, int position) {
        MealDto meal = receitas.get(position);
        holder.bind(meal, ingredienteAtual, listener);
    }

    @Override
    public int getItemCount() {
        return receitas.size();
    }

    static class ReceitaViewHolder extends RecyclerView.ViewHolder {

        private final ImageView imgReceita;
        private final TextView txtTituloReceita;
        private final TextView txtOrigemReceita;
        private final TextView badgeAproveitamento;

        public ReceitaViewHolder(@NonNull View itemView) {
            super(itemView);
            imgReceita = itemView.findViewById(R.id.imgReceita);
            txtTituloReceita = itemView.findViewById(R.id.txtTituloReceita);
            txtOrigemReceita = itemView.findViewById(R.id.txtOrigemReceita);
            badgeAproveitamento = itemView.findViewById(R.id.badgeAproveitamento);
        }

        public void bind(final MealDto meal, String ingrediente, final OnReceitaClickListener listener) {
            Context context = itemView.getContext();

            txtTituloReceita.setText(meal.getStrMeal());
            txtOrigemReceita.setText(meal.getStrCategory() != null ? meal.getStrCategory() : "Receita Fácil");

            if (!ingrediente.isEmpty()) {
                badgeAproveitamento.setText("🌱 Usa o seu: " + ingrediente);
            }

            // Carregamento assíncrono da imagem via Glide com cache automático
            Glide.with(context)
                    .load(meal.getStrMealThumb())
                    .placeholder(android.R.drawable.ic_menu_gallery)
                    .error(android.R.drawable.ic_dialog_alert)
                    .centerCrop()
                    .into(imgReceita);

            itemView.setOnClickListener(v -> {
                if (listener != null) {
                    listener.onReceitaClick(meal);
                }
            });
        }
    }
}
