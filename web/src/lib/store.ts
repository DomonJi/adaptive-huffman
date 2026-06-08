import { create } from 'zustand';
import { encodeString, EncodeStep } from './huffCoder';

interface EncodeState {
  inputText: string;
  steps: EncodeStep[];
  selectedStep: number;
  setInputText: (text: string) => void;
  encode: () => void;
  clear: () => void;
  selectStep: (index: number) => void;
}

export const useEncodeStore = create<EncodeState>((set, get) => ({
  inputText: '',
  steps: [],
  selectedStep: -1,
  setInputText: (text) => set({ inputText: text }),
  encode: () => {
    const { inputText } = get();
    if (!inputText) {
      set({ steps: [], selectedStep: -1 });
      return;
    }
    const steps = encodeString(inputText);
    set({ steps, selectedStep: steps.length - 1 });
  },
  clear: () => set({ inputText: '', steps: [], selectedStep: -1 }),
  selectStep: (index) => set({ selectedStep: index }),
}));
