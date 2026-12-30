export type Priority = 'low' | 'medium' | 'high';

export type Filter = 'all' | 'active' | 'completed';

export interface Task {
   id: string;
   task: string;
   completed: boolean;
   priority: Priority;
}
