import { api } from '@/lib/axios.ts';
import type { Task } from '@/types/tasks';

const getTodos = async () => {
   const { data } = await api.get('/get-todos');
   // console.log(data);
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

const toggleTodoCompletionStatus = async ({ id, status }: { id: Number; status: boolean }) => {
   const { data } = await api.patch(
      `/toggle-completion-status`,
      { id, status },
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

const deleteMultipleTodos = async (ids: Number[]) => {
   const { data } = await api.delete(`/delete-m-todos`, {
      data: {
         todoIds: ids,
      },
   });
   return data;
};

const createTodo = async ({ task, priority }: Pick<Task, 'task' | 'priority'>) => {
   const { data } = await api.post('/add-todo', { task, priority, false: Boolean });
   return data;
};

export {
   getTodos,
   editTodo,
   deleteTodo,
   createTodo,
   toggleTodoCompletionStatus,
   deleteMultipleTodos,
};
