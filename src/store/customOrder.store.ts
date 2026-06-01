import { create } from 'zustand';
import type { CustomOrderDraft } from '@/types';

const initialDraft: CustomOrderDraft = {
  referenceImages: [],
};

type CustomOrderState = {
  draft: CustomOrderDraft;
  updateDraft: (patch: Partial<CustomOrderDraft>) => void;
  resetDraft: () => void;
};

export const useCustomOrderStore = create<CustomOrderState>((set) => ({
  draft: initialDraft,
  updateDraft: (patch) => set((state) => ({ draft: { ...state.draft, ...patch } })),
  resetDraft: () => set({ draft: initialDraft }),
}));
