import { getTodos } from '@/api/todos.api.ts';
import { useQuery } from '@tanstack/react-query';

const useTodos = () => {
   return useQuery({
      queryKey: ['todos'],
      queryFn: getTodos,
   });
};
