import { create } from 'zustand';

// Состояния приложения
export type AppState = 'idle' | 'listening' | 'processing' | 'decision' | 'executed';

interface Message {
  id: string;
  role: 'user' | 'ai';
  text: string;
  type?: 'text' | 'order';
}

interface StoreState {
  appState: AppState;
  transcript: string; // Текущий набираемый текст
  messages: Message[];
  
  // Actions
  setAppState: (state: AppState) => void;
  startDemo: () => void;
  confirmOrder: () => void;
  reset: () => void;
}

export const useAppStore = create<StoreState>((set, get) => ({
  appState: 'idle',
  transcript: '',
  messages: [],

  setAppState: (state) => set({ appState: state }),

  startDemo: () => {
    set({ appState: 'listening' });
    
    // Эмуляция Low Latency Streaming (печатаем текст по буквам)
    const fullText = "I need to acquire a majority stake in Project Alpha. Budget cap is 50 million dollars. Execute via Singapore entity.";
    let currentText = "";
    let i = 0;

    // Имитация задержки перед началом речи (0.5 сек)
    setTimeout(() => {
        const interval = setInterval(() => {
        currentText += fullText[i];
        set({ transcript: currentText });
        i++;

        if (i >= fullText.length) {
            clearInterval(interval);
            // Фраза закончена, переходим к "думанию" 
            setTimeout(() => {
                const userMsg: Message = { id: 'u1', role: 'user', text: fullText };
                set((state) => ({ 
                    transcript: '', 
                    appState: 'processing',
                    messages: [...state.messages, userMsg]
                }));

                // ИИ "думает" 2 секунды и выдает Ордер 
                setTimeout(() => {
                    const aiMsg: Message = { 
                        id: 'a1', 
                        role: 'ai', 
                        text: 'Analysis complete. Proposal generated.',
                        type: 'order' // Триггер для OrderCard
                    };
                    set((state) => ({ 
                        appState: 'decision', 
                        messages: [...state.messages, aiMsg] 
                    }));
                }, 2000);

            }, 800); // Пауза VAD (Voice Activity Detection)
        }
        }, 40); // Скорость "печати" голоса
    }, 500);
  },

  confirmOrder: () => {
    set({ appState: 'executed' });
    // Возврат в начало через 3 сек
    setTimeout(() => {
        get().reset();
    }, 4000);
  },

  reset: () => set({ appState: 'idle', transcript: '', messages: [] }),
}));