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
      if (axios.isAxiosError(error)) {
         const status = error.response?.status;

         if (status === 401) {
            message = 'Please log in to view your todos';
         } else if (status === 404) {
            message = 'Unable to find todos';
         } else if (!error.response) {
            message = 'Unable to connect to the server. Check your internet connection.';
         } else {
            message = error.response.data?.message || error.message;
         }
      } else if (error instanceof Error) {
         message = error.message;
      }
      return <div className="flex justify-center mt-14">{message}</div>;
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
        overflow-hidden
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
