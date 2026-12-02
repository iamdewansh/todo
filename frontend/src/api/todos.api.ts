import { api } from '../lib/axios.ts';

const getTodos = async () => {
   const { data } = await api('/?limit=5');
   console.log(data);
   return data;
};
// getTodos()
const editTodo = async (id: Number) => {
   const { data } = await api.put(
      `/${id}`,
      { completed: true },
      { headers: { 'Content-Type': 'application/json' } },
   );
   console.log(data);
   return data;
};
// editTodo(1)
const delteTodo = async (id: Number) => {
   const { data } = await api.delete(`${id}`);
   console.log(data);
   return data;
};
// delteTodo(1)
type todoObj = {
   todo: string;
   completed: boolean;
   userId: Number;
};
const createTodo = async ({ todo, completed, userId }: todoObj) => {
   const { data } = await api.post('/add', { todo, completed, userId });
   console.log(data);
   return data;
};
// createTodo({
//    todo: 'Go to market',
//    completed: false,
//    userId: 23,
// })
export { getTodos, editTodo, delteTodo, createTodo };
