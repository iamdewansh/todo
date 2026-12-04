import { getTodos } from '@/api/todos.api.ts';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const useTodos = () => {
   return useQuery({
      queryKey: ['todos'],
      queryFn: getTodos,
      retry(failureCount, error) {
         if (axios.isAxiosError(error)) {
            const status = error.response?.status;
            if (status && status >= 400 && status < 500) {
               return false;
            }
         }
         return failureCount < 2;
      },
   });
};

export { useTodos };
