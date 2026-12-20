import TaskInput from './TaskInput';
import TaskMetaRow from './TaskMetaRow';
import { useState } from 'react';
import type { Priority } from '@/types/tasks';
import { useCreateTodo } from '@/hooks/todo.hooks';

export default function TaskCreationCard() {
   const [priority, setPriority] = useState<Priority>('low');
   const [task, setTask] = useState('');
   const { mutate, isPending } = useCreateTodo();

   function handleSubmit() {
      if (!task.trim().length) return;
      mutate(
         { task, priority },
         {
            onSuccess: () => {
               setTask('');
               setPriority('low');
            },
         },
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
         <TaskInput task={task} setTask={setTask} />

         <TaskMetaRow
            handleSubmit={handleSubmit}
            mutationStatePending={isPending}
            priority={priority}
            setPriority={setPriority}
         />
      </section>
   );
}
