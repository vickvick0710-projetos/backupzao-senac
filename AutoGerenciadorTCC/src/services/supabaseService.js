/**
 * Serviço de Integração com Supabase
 * 
 * Este módulo fornece uma camada de abstração entre o frontend React
 * e o banco de dados Supabase. Inclui:
 * - Cliente Supabase configurado via variáveis de ambiente Vite
 * - Funções de CRUD para os dados do TCC
 * - Fallback para localStorage caso o Supabase não esteja configurado
 * - Sincronização automática entre localStorage e Supabase
 */

import { createClient } from '@supabase/supabase-js';

// 🔑 Lê as credenciais das variáveis de ambiente do Vite
// O Vite injeta automaticamente variáveis que começam com VITE_
const rawSupabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const rawSupabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

const isValidHttpUrl = (val) => {
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

const supabaseUrl = isValidHttpUrl(rawSupabaseUrl) ? rawSupabaseUrl : 'https://placeholder.supabase.co';
const supabaseAnonKey = rawSupabaseAnonKey.length > 20
  ? rawSupabaseAnonKey
  : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24ifQ.placeholder';

// Cria o cliente Supabase
// Se as credenciais não estiverem configuradas, criamos um cliente "offline"
// que usa localStorage como fallback
export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey,
  {
    // Configurações opcionais
    auth: {
      // O AutoGerenciadorTCC não usa autenticação complexa no momento
      // mas mantemos a configuração para future use
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInLocalStorage: true,
    },
  }
);

// ✅ Verifica se o Supabase está configurado corretamente
// Retorna true se as credenciais pareçam válidas (não são o placeholder)
export const isSupabaseConfigured = () => {
  return Boolean(
    isValidHttpUrl(rawSupabaseUrl) &&
    rawSupabaseUrl !== 'https://placeholder.supabase.co' &&
    rawSupabaseUrl.includes('.supabase.co') &&
    rawSupabaseAnonKey.length > 20
  );
};

// ======================
// OPERAÇÕES PARA PROJECT DATA
// ======================

/**
 * Salva os dados principais do projeto no Supabase
 * @param {Object} data - Dados do projeto (title, targetDate, geminiApiKey, etc.)
 * @returns {Promise<Object>} - Resultado da operação { success, data, error }
 */
export const saveProjectData = async (data) => {
  try {
    // Garante que temos o user_id do auth atual
    const {
      data: { user }
    } = await supabase.auth.getUser();

    const { error } = await supabase
      .from('project_data')
      .upsert({
        user_id: user?.id,
        title: data.title || '',
        target_date: data.targetDate || '2027-03-31',
        gemini_api_key: data.geminiApiKey || '',
        routine_slots: data.routineSlots || [],
        deliverables: data.deliverables || [],
        last_handover: data.lastHandover || {
          taskTitle: '',
          accomplished: '',
          nextImmediateAction: '',
          date: ''
        },
        updated_at: new Date().toISOString()
      });

    if (error) throw error;

    // Sincroniza também para o localStorage como backup
    if (user) {
      localStorage.setItem(
        'autogerenciador_tcc_v7_omie_data',
        JSON.stringify({
          title: data.title,
          targetDate: data.targetDate,
          geminiApiKey: data.geminiApiKey,
          routineSlots: data.routineSlots,
          deliverables: data.deliverables,
          lastHandover: data.lastHandover
        })
      );
    }

    return { success: true, data: { error: null } };
  } catch (error) {
    console.error('Erro ao salvar no Supabase:', error);
    // Fallback: salva apenas no localStorage
    localStorage.setItem(
      'autogerenciador_tcc_v7_omie_data',
      JSON.stringify(data)
    );
    return { success: false, error: error.message };
  }
};

/**
 * Carrega os dados do projeto do Supabase
 * @returns {Promise<Object>} - Dados do projeto ou do localStorage fallback
 */
export const loadProjectData = async () => {
  try {
    const {
      data: { user }
    } = await supabase.auth.getUser();

    // Se não há usuário logado, tenta do localStorage
    if (!user) {
      const stored = localStorage.getItem('autogerenciador_tcc_v7_omie_data');
      return stored ? JSON.parse(stored) : getInitialProjectState();
    }

    // Tenta carregar do Supabase
    const { data, error } = await supabase
      .from('project_data')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 = "no rows returned"
      throw error;
    }

    // Se tem dados no Supabase, retorna eles
    // Se não tem rows (PGRST116), cai no fallback localStorage
    if (data) {
      // Sincroniza para o localStorage também
      localStorage.setItem(
        'autogerenciador_tcc_v7_omie_data',
        JSON.stringify(data)
      );
      return data;
    }

    // Fallback: retorna estado inicial do localStorage
    return getInitialProjectState();
  } catch (error) {
    console.error('Erro ao carregar do Supabase:', error);
    // Fallback para localStorage
    const stored = localStorage.getItem('autogerenciador_tcc_v7_omie_data');
    return stored ? JSON.parse(stored) : getInitialProjectState();
  }
};

// Função auxiliar para estado inicial
const getInitialProjectState = () => ({
  isConfigured: false,
  title: '',
  targetDate: '2027-03-31',
  geminiApiKey: '',
  routineSlots: [],
  deliverables: [],
  lastHandover: null
});

// ======================
// OPERAÇÕES PARA PREFS (PREFERÊNCIAS)
// ======================

/**
 * Salva as preferências visuais do usuário no Supabase
 * @param {Object} prefs - Preferências (accentColor, focusTimerDefault, etc.)
 * @returns {Promise<Object>} - Resultado da operação
 */
export const saveUserPreferences = async (prefs) => {
  try {
    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) {
      // Fallback para localStorage
      localStorage.setItem('tcc_customization', JSON.stringify(prefs));
      return { success: true, error: null, fallback: true };
    }

    const { error } = await supabase
      .from('user_preferences')
      .upsert({
        user_id: user.id,
        accent_color: prefs.accentColor || '#10b981',
        focus_timer_default: prefs.focusTimerDefault || 30,
        show_motivational: prefs.showMotivational ?? true,
        user_name: prefs.userName || '',
        advisor_name: prefs.advisorName || '',
        project_short_title: prefs.projectShortTitle || 'TCC',
        day_overrides: prefs.dayOverrides || {},
        updated_at: new Date().toISOString()
      });

    if (error) throw error;

    // Sincroniza para localStorage
    localStorage.setItem('tcc_customization', JSON.stringify(prefs));

    return { success: true, error: null, fallback: false };
  } catch (error) {
    console.error('Erro ao salvar preferências:', error);
    localStorage.setItem('tcc_customization', JSON.stringify(prefs));
    return { success: false, error: error.message, fallback: true };
  }
};

/**
 * Carrega as preferências do usuário do Supabase
 * @returns {Promise<Object>} - Preferências ou do localStorage fallback
 */
export const loadUserPreferences = async () => {
  try {
    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) {
      const stored = localStorage.getItem('tcc_customization');
      return stored ? JSON.parse(stored) : getDefaultPreferences();
    }

    const { data, error } = await supabase
      .from('user_preferences')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw error;
    }

    if (data) {
      localStorage.setItem('tcc_customization', JSON.stringify(data));
      return data;
    }

    // Fallback para localStorage ou defaults
    const stored = localStorage.getItem('tcc_customization');
    return stored ? JSON.parse(stored) : getDefaultPreferences();
  } catch (error) {
    console.error('Erro ao carregar preferências:', error);
    const stored = localStorage.getItem('tcc_customization');
    return stored ? JSON.parse(stored) : getDefaultPreferences();
  }
};

const getDefaultPreferences = () => ({
  accentColor: '#10b981',
  focusTimerDefault: 30,
  showMotivational: true,
  userName: '',
  advisorName: '',
  projectShortTitle: 'TCC',
  dayOverrides: {}
});

// ======================
// OPERAÇÕES PARA DELIVERABLES (ENTREGAS)
// ======================

/**
 * Salva uma entrega no Supabase
 * @param {Object} deliverable - Dados da entrega (title, track, estimate, etc.)
 * @returns {Promise<Object>} - Resultado da operação
 */
export const saveDeliverable = async (deliverable) => {
  try {
    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) {
      // Fallback para localStorage - adiciona ao array existente
      const existing = localStorage.getItem('autogerenciador_tcc_v7_omie_data');
      const data = existing ? JSON.parse(existing) : { deliverables: [] };
      
      // Evita duplicatas pelo ID ou título
      const exists = data.deliverables?.some(
        d => d.title === deliverable.title && d.track === deliverable.track
      );
      
      if (!exists) {
        data.deliverables = [...(data.deliverables || []), deliverable];
        localStorage.setItem('autogerenciador_tcc_v7_omie_data', JSON.stringify(data));
      }
      
      return { success: true, fallback: true, data };
    }

    const { data: result, error } = await supabase
      .from('deliverables')
      .insert({
        user_id: user.id,
        title: deliverable.title,
        track: deliverable.track,
        estimate: deliverable.estimate,
        is_completed: deliverable.isCompleted || false,
        order_index: deliverable.orderIndex ?? 0
      })
      .select()
      .single();

    if (error) throw error;

    // Atualiza também o localStorage
    const { data: projectData } = await supabase
      .from('project_data')
      .select('deliverables')
      .eq('user_id', user.id)
      .single();

    if (projectData?.deliverables) {
      localStorage.setItem(
        'autogerenciador_tcc_v7_omie_data',
        JSON.stringify({ ...projectData, deliverables: [...projectData.deliverables, result] })
      );
    }

    return { success: true, fallback: false, data: result };
  } catch (error) {
    console.error('Erro ao salvar deliverable:', error);
    // Fallback para localStorage
    const existing = localStorage.getItem('autogerenciador_tcc_v7_omie_data');
    const data = existing ? JSON.parse(existing) : { deliverables: [] };
    data.deliverables = [...(data.deliverables || []), { ...deliverable, id: Date.now() }];
    localStorage.setItem('autogerenciador_tcc_v7_omie_data', JSON.stringify(data));
    return { success: false, fallback: true, error: error.message };
  }
};

/**
 * Carrega entregas do Supabase
 * @returns {Promise<Array>} - Lista de entregas
 */
export const loadDeliverables = async () => {
  try {
    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) {
      const stored = localStorage.getItem('autogerenciador_tcc_v7_omie_data');
      return stored ? JSON.parse(stored)?.deliverables || [] : [];
    }

    const { data, error } = await supabase
      .from('deliverables')
      .select('*')
      .eq('user_id', user.id)
      .order('order_index', { ascending: true });

    if (error) throw error;

    // Sincroniza para localStorage
    if (data) {
      localStorage.setItem(
        'autogerenciador_tcc_v7_omie_data',
        JSON.stringify({ deliverables: data })
      );
    }

    return data || [];
  } catch (error) {
    console.error('Erro ao carregar entregas:', error);
    const stored = localStorage.getItem('autogerenciador_tcc_v7_omie_data');
    return stored ? JSON.parse(stored)?.deliverables || [] : [];
  }
};

// ======================
// OPERAÇÕES PARA HANDOVER
// ======================

/**
 * Salva o handover (retomada de contexto) no Supabase
 * @param {Object} handover - Dados do handover (accomplished, nextImmediateAction, etc.)
 * @returns {Promise<Object>} - Resultado da operação
 */
export const saveHandover = async (handover) => {
  try {
    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) {
      // Fallback para localStorage
      const existing = localStorage.getItem('autogerenciador_tcc_v7_omie_data');
      const data = existing ? JSON.parse(existing) : {};
      data.lastHandover = {
        ...data.lastHandover,
        ...handover,
        date: new Date().toLocaleString('pt-BR')
      };
      localStorage.setItem('autogerenciador_tcc_v7_omie_data', JSON.stringify(data));
      return { success: true, fallback: true };
    }

    // Atualiza o handover no projeto existente
    const { data, error } = await supabase
      .from('project_data')
      .update({
        last_handover: {
          taskTitle: handover.taskTitle || '',
          accomplished: handover.accomplished || '',
          nextImmediateAction: handover.nextImmediateAction || '',
          date: new Date().toLocaleString('pt-BR')
        },
        updated_at: new Date().toISOString()
      }
      )
      .eq('user_id', user.id)
      .select()
      .single();

    if (error) throw error;

    // Sincroniza localStorage
    const { data: projectData } = await supabase
      .from('project_data')
      .select('last_handover')
      .eq('user_id', user.id)
      .single();

    if (projectData?.last_handover) {
      localStorage.setItem(
        'autogerenciador_tcc_v7_omie_data',
        JSON.stringify({
          ...(localStorage.getItem('autogerenciador_tcc_v7_omie_data') ? JSON.parse(localStorage.getItem('autogerenciador_tcc_v7_omie_data')) : {}),
          lastHandover: projectData.last_handover
        })
      );
    }

    return { success: true, fallback: false, data };
  } catch (error) {
    console.error('Erro ao salvar handover:', error);
    // Fallback para localStorage
    const existing = localStorage.getItem('autogerenciador_tcc_v7_omie_data');
    const data = existing ? JSON.parse(existing) : {};
    data.lastHandover = {
      ...data.lastHandover,
      ...handover,
      date: new Date().toLocaleString('pt-BR')
    };
    localStorage.setItem('autogerenciador_tcc_v7_omie_data', JSON.stringify(data));
    return { success: true, fallback: true, error: error.message };
  }
};

// ======================
// EXPORTAÇÕES
// ======================

export default {
  supabase,
  isSupabaseConfigured,
  saveProjectData,
  loadProjectData,
  saveUserPreferences,
  loadUserPreferences,
  saveDeliverable,
  loadDeliverables,
  saveHandover
};