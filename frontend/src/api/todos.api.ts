import { api } from '@/lib/axios.ts';

const getTodos = async () => {
   const { data } = await api.get('/get-todos', { withCredentials: true });
   return data.data;
};

const editTodo = async (id: Number) => {
   const { data } = await api.put(
      `/${id}`,
      { completed: true },
      { headers: { 'Content-Type': 'application/json' } },
   );
   return data;
};

const delteTodo = async (id: Number) => {
   const { data } = await api.delete(`${id}`);
   return data;
};

type todoObj = {
   todo: string;
   completed: boolean;
   userId: Number;
};
const createTodo = async ({ todo, completed, userId }: todoObj) => {
   const { data } = await api.post('/add', { todo, completed, userId });
   return data;
};

export { getTodos, editTodo, delteTodo, createTodo };
