import { create } from 'zustand';

export type Module = 'graph' | 'debate' | 'flashcards' | 'simulator' | 'chat' | 'notes';

interface AppState {
  activeModule: Module;
  setActiveModule: (module: Module) => void;
  knowledgeHeatmap: Record<string, number>; // chapter -> score (0-100)
  updateHeatmap: (chapter: string, score: number) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeModule: 'chat',
  setActiveModule: (module) => set({ activeModule: module }),
  knowledgeHeatmap: {
    'Chương 1': 20,
    'Chương 2': 45,
    'Chương 3': 10,
    'Chương 4': 0,
    'Chương 5': 0,
    'Chương 6': 0,
  },
  updateHeatmap: (chapter, score) => 
    set((state) => ({
      knowledgeHeatmap: {
        ...state.knowledgeHeatmap,
        [chapter]: Math.min(100, (state.knowledgeHeatmap[chapter] || 0) + score)
      }
    })),
}));
