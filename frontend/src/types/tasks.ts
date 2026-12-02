export type Priority = 'low' | 'medium' | 'high';

export interface Task {
   id: string;
   task: string;
   completed: boolean;
   priority: Priority;
}
