export interface TodoItemData {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

export type TodoFilterType = 'all' | 'active' | 'completed';
