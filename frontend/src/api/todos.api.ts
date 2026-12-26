import { api } from '@/lib/axios.ts';
import type { Task } from '@/types/tasks';

const getTodos = async () => {
   const { data } = await api.get('/get-todos');
   return data.data;
};

const editTodo = async (todo: Task) => {
   const { data } = await api.put(
      `/edit-todo`,
      { ...todo },
      { headers: { 'Content-Type': 'application/json' } },
   );
   return data;
};

const toggleTodo = async (id: Number) => {
   const { data } = await api.patch(
      `/${id}`,
      { id, completed: true },
      { headers: { 'Content-Type': 'application/json' } },
   );
   return data;
};

const deleteTodo = async (id: Number) => {
   const { data } = await api.delete(`/delete-todo`, {
      data: {
         todoId: id,
      },
   });
   return data;
};

const createTodo = async ({ task, priority }: Pick<Task, 'task' | 'priority'>) => {
   const { data } = await api.post('/add-todo', { task, priority, false: Boolean });
   return data;
};

export { getTodos, editTodo, deleteTodo, createTodo, toggleTodo };
