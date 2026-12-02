import type { Task } from '@/types/tasks';
import TaskItem from './TaskItem';
import { useTodos } from '@/hooks/todo.hooks';

export default function TaskList() {
   const { data, isLoading, isError } = useTodos();

   if (isLoading) {
      return <div>Loading....</div>;
   }
   if (isError) {
      return <div>Unable to fetch Todos. Try reloading page</div>;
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
            <p className="text-muted">No tasks yet.</p>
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
