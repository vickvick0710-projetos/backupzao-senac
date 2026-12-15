package com.chefdedespensa.util;

import java.util.HashMap;
import java.util.Map;

/**
 * Utilitário responsável pelo mapeamento de ingredientes (Português -> Inglês para TheMealDB)
 * e geração de dicas educativas de Zero Desperdício.
 */
public class TradutorIngredientes {

    private static final Map<String, String> DE_PARA_INGLES = new HashMap<>();
    private static final Map<String, String> DICAS_ZERO_DESPERDICIO = new HashMap<>();

    static {
        // Mapeamento PT -> EN
        DE_PARA_INGLES.put("tomate", "tomato");
        DE_PARA_INGLES.put("frango", "chicken");
        DE_PARA_INGLES.put("peito de frango", "chicken_breast");
        DE_PARA_INGLES.put("ovo", "eggs");
        DE_PARA_INGLES.put("ovos", "eggs");
        DE_PARA_INGLES.put("leite", "milk");
        DE_PARA_INGLES.put("queijo", "cheese");
        DE_PARA_INGLES.put("maca", "apple");
        DE_PARA_INGLES.put("maçã", "apple");
        DE_PARA_INGLES.put("cenoura", "carrot");
        DE_PARA_INGLES.put("batata", "potato");
        DE_PARA_INGLES.put("carne", "beef");
        DE_PARA_INGLES.put("arroz", "rice");
        DE_PARA_INGLES.put("feijao", "beans");
        DE_PARA_INGLES.put("feijão", "beans");
        DE_PARA_INGLES.put("cebola", "onion");
        DE_PARA_INGLES.put("alho", "garlic");
        DE_PARA_INGLES.put("banana", "banana");
        DE_PARA_INGLES.put("peixe", "fish");
        DE_PARA_INGLES.put("manteiga", "butter");
        DE_PARA_INGLES.put("macarrao", "pasta");
        DE_PARA_INGLES.put("macarrão", "pasta");

        // Dicas Zero Desperdício
        DICAS_ZERO_DESPERDICIO.put("tomate", "Guarde os tomates fora da geladeira em local arejado. O frio afeta a textura e o aroma natural!");
        DICAS_ZERO_DESPERDICIO.put("ovos", "Armazene os ovos na prateleira central da geladeira e evite a porta para diminuir o choque térmico.");
        DICAS_ZERO_DESPERDICIO.put("frango", "Congele em porções individuais o que não for consumir em 48 horas.");
        DICAS_ZERO_DESPERDICIO.put("queijo", "Envolva o queijo em papel manteiga para que ele respire sem ressecar ou mofar rapidamente.");
        DICAS_ZERO_DESPERDICIO.put("cenoura", "Retire as folhas e guarde as cenouras com um papel toalha para reter a umidade excessiva.");
        DICAS_ZERO_DESPERDICIO.put("batata", "Mantenha batatas em local escuro e ventilado, sempre longe das cebolas.");
        DICAS_ZERO_DESPERDICIO.put("banana", "Envolva os talos das bananas com papel filme para desacelerar o amadurecimento.");
        DICAS_ZERO_DESPERDICIO.put("leite", "Consuma em até 3 a 4 dias após aberto e mantenha sempre no fundo refrigerado.");
    }

    /**
     * Converte o nome do ingrediente para inglês para ser usado na TheMealDB API.
     */
    public static String traduzirParaIngles(String nomePt) {
        if (nomePt == null || nomePt.trim().isEmpty()) return "chicken"; // fallback popular

        String chave = nomePt.trim().toLowerCase();
        for (Map.Entry<String, String> entry : DE_PARA_INGLES.entrySet()) {
            if (chave.contains(entry.getKey())) {
                return entry.getValue();
            }
        }
        return chave.replaceAll("\\s+", "_");
    }

    /**
     * Retorna uma dica de conservação sustentável para o alimento digitado.
     */
    public static String obterDicaConservacao(String nomePt) {
        if (nomePt == null) return "Armazene em local seco, fresco e protegido da luz solar direta.";

        String chave = nomePt.trim().toLowerCase();
        for (Map.Entry<String, String> entry : DICAS_ZERO_DESPERDICIO.entrySet()) {
            if (chave.contains(entry.getKey())) {
                return entry.getValue();
            }
        }
        return "Alimentos bem acondicionados duram até o dobro do tempo. Observe o selo e o aspecto visual!";
    }
}
