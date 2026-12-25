import { createTodo, deleteTodo, getTodos } from '@/api/todos.api.ts';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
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

const useCreateTodo = () => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationFn: createTodo,
      onSuccess: () => {
         queryClient.invalidateQueries({ queryKey: ['todos'] });
      },
   });
};

const useDeleteTodo = () => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationFn: deleteTodo,
      onSuccess: () => {
         queryClient.invalidateQueries({ queryKey: ['todos'] });
      },
   });
};

export { useTodos, useCreateTodo, useDeleteTodo };
