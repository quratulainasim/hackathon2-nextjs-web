export interface Task {
  id: number;
  title: string;
  description?: string;
  is_completed: boolean;
  due_date?: string;
  priority: number;
  category?: string;
  recurrence_rule?: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface TaskCreate {
  title: string;
  description?: string;
  is_completed?: boolean;
  due_date?: string;
  priority?: number;
  category?: string;
  recurrence_rule?: string;
}

export interface TaskUpdate {
  title?: string;
  description?: string;
  is_completed?: boolean;
  due_date?: string;
  priority?: number;
  category?: string;
  recurrence_rule?: string;
}
