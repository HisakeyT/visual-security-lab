import { create } from 'zustand';
import { persist } from 'zustand/middleware';
type Progress = { completed: string[]; complete: (id: string) => void };
export const useProgress = create<Progress>()(
  persist(
    (set) => ({
      completed: [],
      complete: (id) =>
        set((state) => ({
          completed: state.completed.includes(id) ? state.completed : [...state.completed, id],
        })),
    }),
    { name: 'visual-security-lab-v2' },
  ),
);
