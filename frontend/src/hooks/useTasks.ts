'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { Task, TaskUpdate, TaskCreate } from '@/types/task';

export function useTasks(searchQuery: string = '', statusFilter: string = 'all') {
  const queryClient = useQueryClient();

  // Create a stable query key that includes filter params
  const queryKey = ['tasks', searchQuery, statusFilter] as const;

  // Fetch Tasks with search and filter
  const { data: tasks, isLoading, error, refetch } = useQuery<Task[]>({
    queryKey,
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (statusFilter && statusFilter !== 'all') {
        params.append('is_completed', statusFilter === 'completed' ? 'true' : 'false');
      }
      const res = await api.get(`/tasks/?${params.toString()}`);
      return res.data;
    },
  });

  // Create Task (Optimistic)
  const createTask = useMutation({
    mutationFn: async (taskData: TaskCreate) => {
      const res = await api.post('/tasks/', taskData);
      return res.data;
    },
    onMutate: async (newTask) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const previousTasks = queryClient.getQueryData<Task[]>(queryKey);

      // Use negative number for temporary ID to avoid conflicts with real IDs
      // Real database IDs are positive auto-incrementing integers
      const tempId = -Date.now();
      const optimisticTask: Task = {
        id: tempId, // Temporary negative ID
        title: newTask.title,
        description: newTask.description,
        is_completed: newTask.is_completed ?? false,
        priority: newTask.priority ?? 1,
        category: newTask.category,
        due_date: newTask.due_date,
        recurrence_rule: newTask.recurrence_rule,
        user_id: 'temp-user-id', // Will be replaced by server
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      queryClient.setQueryData<Task[]>(queryKey, (old) =>
        old ? [...old, optimisticTask] : [optimisticTask]
      );

      return { previousTasks, tempId };
    },
    onSuccess: (data, variables, context) => {
      // Replace the temporary task with the server response
      queryClient.setQueryData<Task[]>(queryKey, (old) =>
        old?.map(task =>
          task.id === context?.tempId ? data : task
        )
      );
    },
    onError: (err, variables, context) => {
      queryClient.setQueryData(queryKey, context?.previousTasks);
    },
    onSettled: () => {
      // Invalidate all task queries to ensure all filters/searches update
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  // Patch Task (Optimistic)
  const patchTask = useMutation({
    mutationFn: async ({ id, updates }: { id: number; updates: TaskUpdate }) => {
      const res = await api.patch(`/tasks/${id}`, updates);
      return res.data;
    },
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const previousTasks = queryClient.getQueryData<Task[]>(queryKey);

      queryClient.setQueryData<Task[]>(queryKey, (old) =>
        old?.map((t) => (t.id === variables.id ? { ...t, ...variables.updates } : t))
      );

      return { previousTasks, id: variables.id };
    },
    onSuccess: (data, variables, context) => {
      // Update with server response to ensure consistency
      queryClient.setQueryData<Task[]>(queryKey, (old) =>
        old?.map(task =>
          task.id === variables.id ? data : task
        )
      );
    },
    onError: (err, variables, context) => {
      queryClient.setQueryData(queryKey, context?.previousTasks);
    },
    onSettled: () => {
      // Invalidate all task queries to ensure all filters/searches update
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  // Toggle Task Status
  const toggleAction = (id: number, is_completed: boolean) => {
    patchTask.mutate({ id, updates: { is_completed } });
  };

  // Delete Task (Optimistic)
  const deleteTask = useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/tasks/${id}`);
      // Return the ID for consistency in onSuccess
      return { id };
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const previousTasks = queryClient.getQueryData<Task[]>(queryKey);

      queryClient.setQueryData<Task[]>(queryKey, (old) =>
        old?.filter((t) => t.id !== id)
      );

      return { previousTasks, id };
    },
    onError: (err, id, context) => {
      queryClient.setQueryData(queryKey, context?.previousTasks);
    },
    onSettled: () => {
      // Invalidate all task queries to ensure all filters/searches update
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  return {
    tasks,
    isLoading,
    error,
    refetch,
    createAction: createTask.mutate,
    createTask,
    patchTask,
    toggleAction,
    deleteAction: deleteTask.mutate,
    patchAction: patchTask.mutate,
  };
}
