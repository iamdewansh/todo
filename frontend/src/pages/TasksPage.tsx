import AppShell from '@/components/layout/AppShell';
import PageHeader from '@/components/tasks/PageHeader';
import TaskCreationCard from '@/components/tasks/TaskCreationCard';
import TaskFilterBar from '@/components/tasks/TaskFilterBar';
import TaskList from '@/components/tasks/TaskList';
import { useState } from 'react';

type Filter = 'all' | 'active' | 'completed';

export default function TasksPage() {
   const [filter, setFilter] = useState<Filter>('all');
   return (
      <AppShell>
         <div className="space-y-8">
            <PageHeader />

            <TaskCreationCard />
            <TaskFilterBar filter={filter} onFilterChange={setFilter} />
            <TaskList />
         </div>
      </AppShell>
   );
}
