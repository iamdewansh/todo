import { useDeleteMultipleTodos, useTodos } from '@/hooks/todo.hooks';
import type { Task } from '@/types/tasks';

type Filter = 'all' | 'active' | 'completed';

interface TaskFilterBarProps {
   filter: Filter;
   onFilterChange: (filter: Filter) => void;
}

const filters: Filter[] = ['all', 'active', 'completed'];

export default function TaskFilterBar({ filter, onFilterChange }: TaskFilterBarProps) {
   const { data } = useTodos();
   const { mutate } = useDeleteMultipleTodos();

   if (!data) return;

   function taskInfo() {
      let completedTaskIds: number[] = [];
      let pendingTaskCount = 0;
      data.map((t: Task) => {
         if (t.completed) {
            completedTaskIds.push(Number(t.id));
         } else {
            ++pendingTaskCount;
         }
      });
      return {
         completedTaskIds,
         pendingTaskCount,
      };
   }

   function onClearCompleted() {
      const ids = taskInfo().completedTaskIds;
      mutate(ids);
   }

   return (
      <div
         className="
        flex flex-col gap-4
        md:flex-row
        md:items-center
        md:justify-between
      "
      >
         <div className="flex items-center gap-1">
            {filters.map((item) => (
               <button
                  key={item}
                  onClick={() => onFilterChange(item)}
                  className={`
              rounded-md
              px-3 py-2
              text-sm
              capitalize
              transition-colors

              ${
                 filter === item
                    ? 'bg-surface-elevated text-foreground border border-border'
                    : 'text-muted hover:bg-surface-hover'
              }
            `}
               >
                  {item}
               </button>
            ))}
         </div>

         <div
            className="
          flex flex-col gap-3
          text-sm
          md:flex-row
          md:items-center
          md:gap-6
        "
         >
            <span className="text-muted">Pending: {taskInfo().pendingTaskCount}</span>

            <button
               onClick={onClearCompleted}
               disabled={taskInfo().completedTaskIds.length === 0}
               className="
               text-muted
               enabled:hover:text-foreground
               disabled:cursor-not-allowed
               "
            >
               Clear Completed
            </button>
         </div>
      </div>
   );
}
