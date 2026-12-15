import React, { useState, useEffect } from 'react';
import SetupWizard from './components/SetupWizard';
import Navbar from './components/Navbar';
import OmieDashboard from './components/OmieDashboard';
import ScheduleView from './components/ScheduleView';
import DeliverablesBoard from './components/DeliverablesBoard';
import RoutineManager from './components/RoutineManager';
import CopilotChat from './components/CopilotChat';
import FloatingChat from './components/FloatingChat';
import FocusModal from './components/FocusModal';
import ToastNotification, { showToast } from './components/ToastNotification';
import PersonalizationModal, { loadCustomization, saveCustomization } from './components/PersonalizationModal';
import { supabase, isSupabaseConfigured, loadProjectData, saveProjectData, loadUserPreferences, saveUserPreferences } from './services/supabaseService';

export default function App() {
  const [project, setProject] = useState(() => {
    // Síncrono: usa localStorage como inicialização rápida
    const saved = localStorage.getItem('autogerenciador_tcc_v7_omie_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Erro ao ler localStorage', e);
      }
    }
    return {
      isConfigured: false,
      title: '',
      targetDate: '2027-03-31',
      geminiApiKey: '',
      routineSlots: [],
      deliverables: [],
      lastHandover: null
    };
  });

  // Carrega do Supabase assim que o componente monta (async)
  useEffect(() => {
    // Inicializa async - não bloqueia o render
    ;(async () => {
      const loaded = await loadProjectData();
      // Após carregar, atualiza o state
      setProject(prev => ({
        isConfigured: loaded.isConfigured,
        title: loaded.title,
        targetDate: loaded.targetDate,
        geminiApiKey: loaded.geminiApiKey,
        routineSlots: loaded.routineSlots,
        deliverables: loaded.deliverables,
        lastHandover: loaded.lastHandover
      }));
    })();
  }, []);

  const [customization, setCustomization] = useState(() => loadCustomization());
  const [activeView, setActiveView] = useState('dashboard');
  const [activeTaskForFocus, setActiveTaskForFocus] = useState(null);
  const [isEditingWizard, setIsEditingWizard] = useState(false);
  const [isPersonalizationOpen, setIsPersonalizationOpen] = useState(false);

  // Derivado: timer padrão da customização (useState para não recriar a cada render)
  const focusTimerDefault = customization.focusTimerDefault || 30;

// Sincroniza preferências ao aberto (supabase já faz o salvamento, mas mantemos o localStorage em sincronia)
useEffect(() => {
  // A sincronização é feita pelo supabaseService.loadUserPreferences/saveUserPreferences
  // Mantemos o localStorage como cópia de segurança adicional
  const prefStored = localStorage.getItem('tcc_customization');
  const prefSupabase = supabase.isSupabaseConfigured ? 'supabase_configured' : 'not_configured';
  console.log('Supabase configured:', prefSupabase);
}, [customization]);

  // Ao salvar o Wizard
  const handleWizardComplete = async (wizardData) => {
    // Salva no Supabase se configurado
    if (supabase.isSupabaseConfigured) {
      await supabase.saveProjectData({
        title: wizardData.title,
        targetDate: wizardData.targetDate,
        geminiApiKey: wizardData.geminiApiKey,
        routineSlots: wizardData.routineSlots,
        deliverables: wizardData.deliverables,
        lastHandover: {
          taskTitle: wizardData.deliverables?.[0]?.title || 'Primeira Entrega do TCC',
          nextImmediateAction: `Começar a estruturar: ${wizardData.deliverables?.[0]?.title || 'Primeiro Capítulo'}`
        }
      });
    }

    // Sempre atualiza o estado local
    setProject(prev => ({
      ...prev,
      ...wizardData,
      isConfigured: true,
      lastHandover: {
        taskTitle: wizardData.deliverables?.[0]?.title || 'Primeira Entrega do TCC',
        nextImmediateAction: `Começar a estruturar: ${wizardData.deliverables?.[0]?.title || 'Primeiro Capítulo'}`
      }
    }));
    setIsEditingWizard(false);
  };

  // Iniciar sessão de foco
  const handleStartFocus = (task) => {
    setActiveTaskForFocus(task);
  };

  // Marca a entrega (ou sub-tarefa) concluída quando a sessão termina com "Concluir Tarefa"
  const completeTaskInDeliverables = (deliverables, taskId) => {
    if (!taskId) return deliverables;

    return deliverables.map(deliverable => {
      // Caso 1: a própria entrega macro foi concluída
      if (deliverable.id === taskId) {
        return {
          ...deliverable,
          isCompleted: true,
          subtasks: (deliverable.subtasks || []).map(sub => ({ ...sub, isCompleted: true }))
        };
      }

      // Caso 2: uma sub-tarefa específica foi concluída
      const hasSubtask = (deliverable.subtasks || []).some(sub => sub.id === taskId);
      if (!hasSubtask) return deliverable;

      const subtasks = (deliverable.subtasks || []).map(sub =>
        sub.id === taskId ? { ...sub, isCompleted: true } : sub
      );
      const allDone = subtasks.length > 0 && subtasks.every(sub => sub.isCompleted);

      return {
        ...deliverable,
        isCompleted: allDone,
        subtasks
      };
    });
  };

  // Salvar Handover — inclui "accomplished" e a conclusão da tarefa
  // Salva tanto no Supabase quanto no localStorage (sync)
  const handleSaveHandover = async (handoverData) => {
    setProject(prev => {
      const deliverables = handoverData.isCompleted
        ? completeTaskInDeliverables(prev.deliverables || [], handoverData.taskId)
        : (prev.deliverables || []);

      return {
        ...prev,
        deliverables,
        lastHandover: {
          taskTitle: handoverData.taskTitle,
          accomplished: handoverData.accomplished,
          nextImmediateAction: handoverData.nextImmediateAction,
          date: new Date().toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
        }
      };
    });
    setActiveTaskForFocus(null);

    // Salva no Supabase (se configurado)
    if (supabase.isSupabaseConfigured) {
      await supabase.saveHandover({
        taskId: handoverData.taskId,
        taskTitle: handoverData.taskTitle,
        accomplished: handoverData.accomplished,
        nextImmediateAction: handoverData.nextImmediateAction,
        estimatedMinutes: handoverData.estimatedMinutes || 30,
        isCompleted: handoverData.isCompleted
      });
    }

    // Também salva no localStorage (backup)
    localStorage.setItem(
      'autogerenciador_tcc_v7_omie_data',
      JSON.stringify({
        ...project,
        lastHandover: {
          taskTitle: handoverData.taskTitle,
          accomplished: handoverData.accomplished,
          nextImmediateAction: handoverData.nextImmediateAction,
          date: new Date().toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
        }
      )
    );

    showToast(
      handoverData.isCompleted
        ? '✅ Sessão salva e entrega marcada como concluída!'
        : '✅ Sessão salva! Retomada registrada no Painel de Controle.',
      'success',
      4000
    );
  };

  // Atualiza lista de entregas — salva tanto no estado local quanto no Supabase
  const handleUpdateDeliverables = async (newDeliverables) => {
    setProject(prev => ({
      ...prev,
      deliverables: newDeliverables
    }));

    // Salva no Supabase se configurado
    if (supabase.isSupabaseConfigured) {
      await supabase.saveDeliverable({
        // Simple delivery object - in real usage would need full object
        title: newDeliverables[0]?.title || '',
        track: newDeliverables[0]?.track || 'ACADEMIC',
        estimate: newDeliverables[0]?.estimate || '30 min',
        isCompleted: false
      });
    }
  };

  // Atualizar horários da grade livre
  const handleUpdateSlots = (newSlots) => {
    setProject(prev => ({
      ...prev,
      routineSlots: newSlots
    }));
  };

  // 1. TELA INICIAL: WIZARD EM 3 PASSOS (Se ainda não configurou ou se pediu para editar)
  if (!project.isConfigured || isEditingWizard) {
    return (
      <SetupWizard
        initialData={project}
        onComplete={handleWizardComplete}
      />
    );
  }

  // 2. TELA PRINCIPAL ESTILO OMIE (Fundo Claro, Cards Brancos, Acentos em Verde)
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      {/* Navbar Superior Estilo Omie (Top Bar Escura + Sub-header Branco com Abas) */}
      <Navbar
        project={project}
        activeView={activeView}
        setActiveView={setActiveView}
        onStartFocus={handleStartFocus}
        onEditWizard={() => setIsEditingWizard(true)}
        onOpenPersonalization={() => setIsPersonalizationOpen(true)}
      />

      {/* Conteúdo Central Conforme Aba Selecionada */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {/* ABA 1: VISÃO GERAL (PAINEL DE CONTROLE) */}
        {activeView === 'dashboard' && (
          <OmieDashboard
            project={project}
            customization={customization}
            onNavigate={(viewId) => {
              if (viewId === 'setup') {
                setIsEditingWizard(true);
              } else {
                setActiveView(viewId);
              }
            }}
            onStartFocus={handleStartFocus}
            onOpenPersonalization={() => setIsPersonalizationOpen(true)}
          />
        )}

        {/* ABA 2: CRONOGRAMA */}
        {activeView === 'cronograma' && (
          <ScheduleView
            project={project}
            customization={customization}
            onUpdateDeliverables={handleUpdateDeliverables}
            onStartFocus={handleStartFocus}
            onOpenPersonalization={() => setIsPersonalizationOpen(true)}
            onUpdateCustomization={(newCustom) => {
              setCustomization(newCustom);
              saveCustomization(newCustom);
            }}
          />
        )}

        {/* ABA 3: ENTREGAS & TAREFAS */}
        {activeView === 'entregas' && (
          <DeliverablesBoard
            deliverables={project.deliverables}
            geminiApiKey={project.geminiApiKey}
            onUpdateDeliverables={handleUpdateDeliverables}
            onStartFocus={handleStartFocus}
          />
        )}

        {/* ABA 4: GRADE SEMANAL (HORÁRIOS LIVRES) */}
        {activeView === 'rotina' && (
          <div className="max-w-4xl mx-auto">
            <RoutineManager
              routineSlots={project.routineSlots || []}
              onUpdateSlots={handleUpdateSlots}
            />
          </div>
        )}

        {/* ABA 5: CHAT COPILOTO EM TELA CHEIA */}
        {activeView === 'copiloto' && (
          <div className="max-w-4xl mx-auto">
            <CopilotChat
              project={project}
              onStartFocus={handleStartFocus}
            />
          </div>
        )}
      </main>

      {/* Rodapé Minimalista Estilo Omie */}
      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        AutoGerenciadorTCC &bull; Padrão Omie ERP &bull; IFBA Santo Antônio de Jesus
      </footer>

      {/* Botão de Chat Flutuante no Canto Inferior Direito (Estilo Omie) */}
      <FloatingChat
        project={project}
        onStartFocus={handleStartFocus}
      />

      {/* Sistema de Toasts / Notificações */}
      <ToastNotification showMotivational={customization.showMotivational} phrases={customization.phrases} />

      {/* Modal de Personalização */}
      <PersonalizationModal
        isOpen={isPersonalizationOpen}
        onClose={() => setIsPersonalizationOpen(false)}
        customization={customization}
        onSave={(newCustom) => {
          setCustomization(newCustom);
          showToast('✨ Personalizações salvas com sucesso!', 'success', 3000);
        }}
      />

      {/* Modal de Foco / Timer Ativo */}
      {activeTaskForFocus && (
        <FocusModal
          task={activeTaskForFocus}
          geminiApiKey={project.geminiApiKey}
          focusTimerDefault={focusTimerDefault}
          onClose={() => setActiveTaskForFocus(null)}
          onSaveHandover={handleSaveHandover}
        />
      )}
    </div>
  );
}
