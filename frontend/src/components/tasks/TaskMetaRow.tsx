import type { Priority } from '@/types/tasks';
import PrioritySelector from './PrioritySelector';

interface metaRowProps {
   priority: Priority;
   setPriority: (priority: Priority) => void;
   handleSubmit: () => void;
   mutationStatePending: boolean;
}
export default function TaskMetaRow({
   handleSubmit,
   mutationStatePending,
   priority,
   setPriority,
}: metaRowProps) {
   return (
      <div
         className="
        flex flex-col gap-3
        p-4
        sm:flex-row
        sm:items-center
        sm:justify-between
      "
      >
         <div
            className="
          flex flex-col gap-3
          sm:flex-row
        "
         >
            <PrioritySelector value={priority} onChange={setPriority} />
         </div>

         <button
            className="
          h-9
          rounded-md
          bg-primary
          px-4
          text-sm
          font-medium
          text-primary-foreground
          transition-colors
          hover:bg-primary-hover

          disabled:cursor-not-allowed
          disabled:bg-muted
          disabled:text-muted-foreground
          disabled:opacity-60
        "
            onClick={handleSubmit}
            disabled={mutationStatePending}
         >
            Add Task
         </button>
      </div>
   );
}
