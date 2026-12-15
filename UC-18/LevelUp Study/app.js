import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar,
  Modal,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';

export default function App() {
  const [tarefas, setTarefas] = useState([
    { id: '1', materia: 'Biologia', descricao: 'Caderno e ciclo celular', concluida: false, recompensa: 50 },
    { id: '2', materia: 'Matemática', descricao: 'Exercícios de cálculo', concluida: false, recompensa: 75 },
    { id: '3', materia: 'História', descricao: 'Fichamento do capítulo 4', concluida: true, recompensa: 30 },
  ]);

  // Estados do Modal de Criação / Edição
  const [modalVisivel, setModalVisivel] = useState(false);
  const [idEditando, setIdEditando] = useState(null);
  const [materiaInput, setMateriaInput] = useState('');
  const [descricaoInput, setDescricaoInput] = useState('');
  const [recompensaSelecionada, setRecompensaSelecionada] = useState(50);

  // Abrir Modal para Nova Missão
  const abrirModalCriar = () => {
    setIdEditando(null);
    setMateriaInput('');
    setDescricaoInput('');
    setRecompensaSelecionada(50);
    setModalVisivel(true);
  };

  // Abrir Modal para Editar Missão Existente
  const abrirModalEditar = (item) => {
    setIdEditando(item.id);
    setMateriaInput(item.materia);
    setDescricaoInput(item.descricao);
    setRecompensaSelecionada(item.recompensa);
    setModalVisivel(true);
  };

  // Salvar (Criar ou Atualizar)
  const salvarMissao = () => {
    if (materiaInput.trim() === '' || descricaoInput.trim() === '') {
      Alert.alert('Ops!', 'Preencha a matéria e a descrição da missão.');
      return;
    }

    if (idEditando) {
      // Atualizar tarefa existente
      setTarefas(tarefas.map(t => 
        t.id === idEditando 
          ? { ...t, materia: materiaInput, descricao: descricaoInput, recompensa: recompensaSelecionada }
          : t
      ));
    } else {
      // Criar nova tarefa
      const novoItem = {
        id: Date.now().toString(),
        materia: materiaInput,
        descricao: descricaoInput,
        concluida: false,
        recompensa: recompensaSelecionada,
      };
      setTarefas([novoItem, ...tarefas]);
    }

    setModalVisivel(false);
  };

  // Alternar Status de Conclusão
  const alternarStatus = (id) => {
    setTarefas(tarefas.map(t => t.id === id ? { ...t, concluida: !t.concluida } : t));
  };

  // Métricas
  const total = tarefas.length;
  const concluidas = tarefas.filter(t => t.concluida).length;
  const pendentes = total - concluidas;
  const xpTotalConcluido = tarefas
    .filter(t => t.concluida)
    .reduce((acumulado, t) => acumulado + t.recompensa, 0);
  const porcentagem = total > 0 ? Math.round((concluidas / total) * 100) : 0;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF8E7" />

      {/* Cabeçalho / HUD de Jogo */}
      <View style={styles.cardHUD}>
        <View style={styles.hudLinhaSuperior}>
          <Text style={styles.hudNivel}>⭐ Nív. 3 • Mochila de Estudos</Text>
          <Text style={styles.hudXp}>✨ +{xpTotalConcluido} XP</Text>
        </View>

        <View style={styles.contadoresContainer}>
          <View style={styles.pillContador}>
            <Text style={styles.textoContador}>🌸 Concluídas: {concluidas}</Text>
          </View>
          <View style={styles.pillContador}>
            <Text style={styles.textoContador}>⏳ Pendentes: {pendentes}</Text>
          </View>
        </View>

        {/* Barra de Progresso Arredondada (XP / Meta) */}
        <View style={styles.barraFundo}>
          <View style={[styles.barraPreenchimento, { width: `${porcentagem}%` }]} />
        </View>
        <Text style={styles.porcentagemTexto}>{porcentagem}% da jornada hoje</Text>
      </View>

      {/* Botão de Ação Principal (CTA) */}
      <TouchableOpacity 
        style={styles.botaoCTA} 
        onPress={abrirModalCriar}
        activeOpacity={0.85}
      >
        <Text style={styles.textoBotaoCTA}>+ Nova Missão</Text>
      </TouchableOpacity>

      {/* Título da Seção */}
      <Text style={styles.secaoTitulo}>Missões da Semana</Text>

      {/* Lista de Tarefas (Cards em Pílula) */}
      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <View style={[styles.cardItem, item.concluida && styles.cardItemConcluido]}>
            {/* Marcador Circular / Checkbox */}
            <TouchableOpacity 
              style={[styles.checkbox, item.concluida && styles.checkboxAtivo]} 
              onPress={() => alternarStatus(item.id)}
              activeOpacity={0.8}
            >
              {item.concluida ? (
                <Text style={styles.checkIcon}>★</Text>
              ) : (
                <View style={styles.checkboxInterior} />
              )}
            </TouchableOpacity>

            {/* Conteúdo Textual */}
            <View style={styles.corpoItem}>
              <Text style={[styles.materiaTexto, item.concluida && styles.textoConcluido]}>
                {item.materia}
              </Text>
              <Text style={[styles.descricaoTexto, item.concluida && styles.textoConcluido]}>
                {item.descricao}
              </Text>
            </View>

            {/* Badge de Recompensa */}
            <View style={styles.badgeRecompensa}>
              <Text style={styles.textoBadgeRecompensa}>+{item.recompensa} ⭐</Text>
            </View>

            {/* Ação de Editar */}
            <TouchableOpacity 
              style={styles.botaoEditar} 
              onPress={() => abrirModalEditar(item)}
              activeOpacity={0.7}
            >
              <Text style={styles.iconeEditar}>✏️</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Modal / Popup de Criação e Edição */}
      <Modal
        visible={modalVisivel}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisivel(false)}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
          style={styles.modalFundo}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitulo}>
              {idEditando ? 'Editar Missão' : 'Nova Missão'}
            </Text>

            {/* Input Matéria */}
            <Text style={styles.labelInput}>Matéria</Text>
            <TextInput
              style={styles.inputModal}
              placeholder="Ex: Biologia, Redação..."
              placeholderTextColor="#A48E7F"
              value={materiaInput}
              onChangeText={setMateriaInput}
            />

            {/* Input Descrição */}
            <Text style={styles.labelInput}>O que precisa ser feito?</Text>
            <TextInput
              style={styles.inputModal}
              placeholder="Ex: Ler cap. 2 e fazer resumo"
              placeholderTextColor="#A48E7F"
              value={descricaoInput}
              onChangeText={setDescricaoInput}
            />

            {/* Seletor de Recompensa em Pílulas */}
            <Text style={styles.labelInput}>Recompensa (Pontos/Estrelas)</Text>
            <View style={styles.seletorRecompensas}>
              {[30, 50, 75, 100].map((valor) => (
                <TouchableOpacity
                  key={valor}
                  style={[
                    styles.pilulaRecompensa,
                    recompensaSelecionada === valor && styles.pilulaRecompensaAtiva,
                  ]}
                  onPress={() => setRecompensaSelecionada(valor)}
                >
                  <Text
                    style={[
                      styles.textoPilulaRecompensa,
                      recompensaSelecionada === valor && styles.textoPilulaRecompensaAtiva,
                    ]}
                  >
                    +{valor} ⭐
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Botões de Ação do Modal */}
            <View style={styles.modalBotoes}>
              <TouchableOpacity 
                style={styles.botaoCancelar} 
                onPress={() => setModalVisivel(false)}
              >
                <Text style={styles.textoCancelar}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.botaoConfirmar} 
                onPress={salvarMissao}
              >
                <Text style={styles.textoConfirmar}>
                  {idEditando ? 'Salvar' : 'Criar'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8E7', // Tom creme quente suave
    paddingHorizontal: 18,
    paddingTop: 50,
  },

  // HUD Superior (Card Placar)
  cardHUD: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 18,
    borderWidth: 2.5,
    borderColor: '#785444', // Marrom café
    marginBottom: 16,
    shadowColor: '#785444',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  hudLinhaSuperior: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  hudNivel: {
    color: '#785444',
    fontWeight: '800',
    fontSize: 15,
  },
  hudXp: {
    color: '#785444',
    fontWeight: '800',
    fontSize: 13,
    backgroundColor: '#FFE89E', // Amarelo bebê
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#785444',
  },
  contadoresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 8,
  },
  pillContador: {
    flex: 1,
    backgroundColor: '#FFF8E7',
    borderRadius: 14,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderWidth: 1.5,
    borderColor: '#785444',
    alignItems: 'center',
  },
  textoContador: {
    color: '#785444',
    fontWeight: '700',
    fontSize: 12,
  },
  barraFundo: {
    height: 14,
    backgroundColor: '#FFB6C1', // Base rosa pastel
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#785444',
  },
  barraPreenchimento: {
    height: '100%',
    backgroundColor: '#A8E6CF', // Verde maçã
    borderRadius: 20,
  },
  porcentagemTexto: {
    color: '#785444',
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'right',
    marginTop: 5,
  },

  // Botão Principal (CTA)
  botaoCTA: {
    backgroundColor: '#FFB6C1', // Rosa pastel
    borderRadius: 24,
    borderWidth: 2.5,
    borderColor: '#785444',
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#785444',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 0,
    elevation: 3,
  },
  textoBotaoCTA: {
    color: '#785444',
    fontSize: 15,
    fontWeight: '800',
  },

  secaoTitulo: {
    color: '#785444',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 12,
  },

  // Itens da Lista (Cards Pílula)
  cardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 2.5,
    borderColor: '#785444',
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  cardItemConcluido: {
    backgroundColor: '#F5EFE6',
    opacity: 0.6,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#785444',
    backgroundColor: '#FFF8E7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxInterior: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D1C2B4',
  },
  checkboxAtivo: {
    backgroundColor: '#A8E6CF', // Verde maçã
  },
  checkIcon: {
    color: '#785444',
    fontWeight: '900',
    fontSize: 15,
  },
  corpoItem: {
    flex: 1,
  },
  materiaTexto: {
    color: '#785444',
    fontSize: 14,
    fontWeight: '800',
  },
  descricaoTexto: {
    color: '#9E8272',
    fontSize: 12,
    fontWeight: '600',
  },
  textoConcluido: {
    textDecorationLine: 'line-through',
    color: '#B5A599',
  },
  badgeRecompensa: {
    backgroundColor: '#FFE89E',
    borderWidth: 1.5,
    borderColor: '#785444',
    borderRadius: 14,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 8,
  },
  textoBadgeRecompensa: {
    color: '#785444',
    fontWeight: '800',
    fontSize: 11,
  },
  botaoEditar: {
    padding: 6,
  },
  iconeEditar: {
    fontSize: 14,
  },

  // Modal Flutuante
  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(120, 84, 68, 0.45)', // Overlay escurecido
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 3,
    borderColor: '#785444',
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },
  modalTitulo: {
    color: '#785444',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 16,
    textAlign: 'center',
  },
  labelInput: {
    color: '#785444',
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 6,
  },
  inputModal: {
    backgroundColor: '#FFF8E7',
    borderWidth: 2,
    borderColor: '#785444',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: '#785444',
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 14,
  },
  seletorRecompensas: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 6,
  },
  pilulaRecompensa: {
    flex: 1,
    backgroundColor: '#FFF8E7',
    borderWidth: 1.5,
    borderColor: '#785444',
    borderRadius: 14,
    paddingVertical: 8,
    alignItems: 'center',
  },
  pilulaRecompensaAtiva: {
    backgroundColor: '#FFE89E', // Amarelo ativo
    borderWidth: 2,
  },
  textoPilulaRecompensa: {
    color: '#9E8272',
    fontWeight: '700',
    fontSize: 11,
  },
  textoPilulaRecompensaAtiva: {
    color: '#785444',
    fontWeight: '800',
  },
  modalBotoes: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  botaoCancelar: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#785444',
    backgroundColor: '#F5EFE6',
  },
  textoCancelar: {
    color: '#785444',
    fontWeight: '700',
  },
  botaoConfirmar: {
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#785444',
    backgroundColor: '#A8E6CF', // Verde maçã
  },
  textoConfirmar: {
    color: '#785444',
    fontWeight: '800',
  },
});