import AppShell from '@/components/layout/AppShell';
import PageHeader from '@/components/tasks/PageHeader';
import TaskCreationCard from '@/components/tasks/TaskCreationCard';
import TaskFilterBar from '@/components/tasks/TaskFilterBar';
import TaskList from '@/components/tasks/TaskList';

export default function TasksPage() {
   return (
      <AppShell>
         <div className="space-y-8">
            <PageHeader />

            <TaskCreationCard />
            <TaskFilterBar />
            <TaskList />
         </div>
      </AppShell>
   );
}
