import type { Task } from '@/types/tasks';
import TaskItem from './TaskItem';
import { useTodos } from '@/hooks/todo.hooks';
import { dotStream } from 'ldrs';
import axios from 'axios';
dotStream.register();

export default function TaskList() {
   const { data, isLoading, isError, error } = useTodos();

   if (isLoading) {
      return (
         <div className="flex justify-center mt-14">
            <l-dot-stream size="60" speed="2.5" color="white"></l-dot-stream>
         </div>
      );
   }
   if (isError) {
      let message = 'Something went wrong. Please try again later.';
      let requiresLogin = false;

      if (axios.isAxiosError(error)) {
         const status = error.response?.status;

         switch (status) {
            case 401:
               requiresLogin = true;
               break;

            case 404:
               message = 'Unable to find todos';
               break;

            default:
               message = !error.response
                  ? 'Unable to connect to the server.'
                  : error.response.data?.message || error.message;
         }
      } else if (error instanceof Error) {
         message = error.message;
      }

      return (
         <div className="flex justify-center mt-14">
            {requiresLogin ? (
               <>
                  Please
                  <a
                     href="http://localhost:4000/auth/google"
                     className="text-blue-500 hover:text-blue-700 hover:underline mx-1"
                  >
                     login
                  </a>
                  to view your todos
               </>
            ) : (
               message
            )}
         </div>
      );
   }

   if (!data.length) {
      return (
         <div
            className="
               rounded-lg
               border border-border
               bg-surface-elevated
               p-10
               text-center
            "
         >
            <p className="text-muted">No tasks.</p>
         </div>
      );
   }

   return (
      <section
         className="
        rounded-lg
        border border-border
        bg-surface-elevated
      "
      >
         {data.map((task: Task) => (
            <TaskItem key={task.id} todo={task} />
         ))}
      </section>
   );
}
