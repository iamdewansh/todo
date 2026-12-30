import type { Filter } from '@/types/tasks';
import { create } from 'zustand';

interface TodoStore {
   filter: Filter;
   setFilter: (filter: Filter) => void;
}

const useTodoStore = create<TodoStore>((set) => ({
   filter: 'all',
   setFilter: (filter: Filter) => set({ filter }),
}));

export { useTodoStore };
