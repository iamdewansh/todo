import type { Task } from '@/types/tasks';
import TaskItem from './TaskItem';
import { useTodos } from '@/hooks/todo.hooks';
import { dotStream } from 'ldrs';
dotStream.register();

export default function TaskList() {
   const { data, isLoading, isError } = useTodos();

   if (isLoading) {
      return (
         <div className="flex justify-center mt-14">
            <l-dot-stream size="60" speed="2.5" color="white"></l-dot-stream>
         </div>
      );
   }
   if (isError) {
      return <div className='flex justify-center mt-14'>Unable to fetch Todos, try reloading page.</div>;
   }

   if (!data.data.length) {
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
         {data.data.map((task: Task) => (
            <TaskItem key={task.id} todo={task} />
         ))}
      </section>
   );
}
