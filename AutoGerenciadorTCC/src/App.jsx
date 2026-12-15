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
      targetDate: '',
      geminiApiKey: '',
      routineSlots: [],
      deliverables: [],
      lastHandover: null
    };
  });

  const [customization, setCustomization] = useState(() => loadCustomization());
  const [activeView, setActiveView] = useState('dashboard');
  const [activeTaskForFocus, setActiveTaskForFocus] = useState(null);
  const [isEditingWizard, setIsEditingWizard] = useState(false);
  const [isPersonalizationOpen, setIsPersonalizationOpen] = useState(false);
  const focusTimerDefault = customization.focusTimerDefault || 30;

  // Carrega do Supabase assim que o componente monta (se configurado)
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    ;(async () => {
      const loaded = await loadProjectData();
      setProject(prev => ({
        ...prev,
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

  useEffect(() => {
    localStorage.setItem('autogerenciador_tcc_v7_omie_data', JSON.stringify(project));
  }, [project]);

  // Avalia qual tela renderizar baseado no estado
  const renderContent = () => {
    if (!project.isConfigured || isEditingWizard) {
      return <SetupWizard initialData={project} onComplete={handleWizardComplete} />;
    }

    // ABA 1: Dashboard
    const dashboard = (
      <OmieDashboard
        project={project}
        customization={customization}
        onNavigate={(viewId) => {
          if (viewId === 'setup') { setIsEditingWizard(true); }
          else { setActiveView(viewId); }
        }}
        onStartFocus={handleStartFocus}
        onOpenPersonalization={() => setIsPersonalizationOpen(true)}
      />
    );

    // ABA 2: Cronograma
    const cronograma = (
      <ScheduleView
        project={project}
        customization={customization}
        onUpdateDeliverables={handleUpdateDeliverables}
        onStartFocus={handleStartFocus}
        onOpenPersonalization={() => setIsPersonalizationOpen(true)}
        onUpdateCustomization={(newCustom) => { setCustomization(newCustom); saveCustomization(newCustom); }}
      />
    );

    // ABA 3: Entregas
    const entregas = (
      <DeliverablesBoard
        deliverables={project.deliverables}
        geminiApiKey={project.geminiApiKey}
        onUpdateDeliverables={handleUpdateDeliverables}
        onStartFocus={handleStartFocus}
      />
    );

    // ABA 4: Rotina
    const rotina = (
      <div className="max-w-4xl mx-auto">
        <RoutineManager
          routineSlots={project.routineSlots || []}
          onUpdateSlots={handleUpdateSlots}
        />
      </div>
    );

    // ABA 5: Copiloto
    const copiloto = (
      <div className="max-w-4xl mx-auto">
        <CopilotChat project={project} onStartFocus={handleStartFocus} />
      </div>
    );

    // Footer e elementos comuns
    const footer = (
      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        AutoGerenciadorTCC &bull; Gestão Ágil do seu TCC
      </footer>
    );
    const flotingChat = (
      <FloatingChat project={project} onStartFocus={handleStartFocus} />
    );
    const toast = (
      <ToastNotification showMotivational={customization.showMotivational} phrases={customization.phrases} />
    );
    const personalizationModal = (
      <PersonalizationModal
        isOpen={isPersonalizationOpen}
        onClose={() => setIsPersonalizationOpen(false)}
        customization={customization}
        onSave={(newCustom) => { setCustomization(newCustom); showToast('✨ Personalizações salvas com sucesso!', 'success', 3000); }}
      />
    );
    const focusModal = activeTaskForFocus ? (
      <FocusModal
        task={activeTaskForFocus}
        geminiApiKey={project.geminiApiKey}
        focusTimerDefault={focusTimerDefault}
        onClose={() => setActiveTaskForFocus(null)}
        onSaveHandover={handleSaveHandover}
      />
    ) : null;

    return (
      <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
        <Navbar
          project={project}
          activeView={activeView}
          setActiveView={setActiveView}
          onStartFocus={handleStartFocus}
          onEditWizard={() => setIsEditingWizard(true)}
          onOpenPersonalization={() => setIsPersonalizationOpen(true)}
        />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
          {activeView === 'dashboard' && dashboard}
          {activeView === 'cronograma' && cronograma}
          {activeView === 'entregas' && entregas}
          {activeView === 'rotina' && rotina}
          {activeView === 'copiloto' && copiloto}
        </main>
        {footer}
        {flotingChat}
        {toast}
        {personalizationModal}
        {focusModal}
      </div>
    );
  };

  // Ao salvar o Wizard
  const handleWizardComplete = async (wizardData) => {
    if (isSupabaseConfigured()) {
      await saveProjectData({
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
  const handleStartFocus = (task) => { setActiveTaskForFocus(task); };

  // Marca entrega concluída
  const completeTaskInDeliverables = (deliverables, taskId) => {
    if (!taskId) return deliverables;
    return deliverables.map(d => {
      if (d.id === taskId) {
        return { ...d, isCompleted: true, subtasks: (d.subtasks || []).map(s => ({ ...s, isCompleted: true })) };
      }
      const hasSub = (d.subtasks || []).some(s => s.id === taskId);
      if (!hasSub) return d;
      const subs = (d.subtasks || []).map(s => s.id === taskId ? { ...s, isCompleted: true } : s);
      const allDone = subs.length > 0 && subs.every(s => s.isCompleted);
      return { ...d, isCompleted: allDone, subtasks: subs };
    });
  };

  // Salvar Handover
  const handleSaveHandover = async (handoverData) => {
    const nextHandover = {
      taskTitle: handoverData.taskTitle,
      accomplished: handoverData.accomplished,
      nextImmediateAction: handoverData.nextImmediateAction,
      date: new Date().toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
    };
    setProject(prev => {
      const dels = handoverData.isCompleted ? completeTaskInDeliverables(prev.deliverables || [], handoverData.taskId) : (prev.deliverables || []);
      return { ...prev, deliverables: dels, lastHandover: nextHandover };
    });
    setActiveTaskForFocus(null);
    showToast(
      handoverData.isCompleted ? '✅ Sessão salva e entrega marcada como concluída!' : '✅ Sessão salva! Retomada registrada no Painel de Controle.',
      'success', 4000
    );
  };

  // Atualiza entregas
  const handleUpdateDeliverables = async (newDeliverables) => {
    setProject(prev => ({ ...prev, deliverables: newDeliverables }));
  };

  // Atualizar horários
  const handleUpdateSlots = (newSlots) => { setProject(prev => ({ ...prev, routineSlots: newSlots })); };

  // Render
  return <div>{renderContent()}</div>;
}