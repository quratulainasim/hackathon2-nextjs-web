'use client';

import React, { useEffect, useState } from 'react';
import CleanLayout from '@/components/shared/CleanLayout';
import { TaskList } from '@/components/features/TaskList';
import { FilterBar } from '@/components/features/FilterBar';
import { TaskDialog } from '@/components/features/TaskDialog';
import { EditTaskDialog } from '@/components/features/EditTaskDialog';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import { useTasks } from '@/hooks/useTasks';
import { TaskCreate, TaskUpdate } from '@/types/task';

export default function TasksPage() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const { tasks, isLoading, error, createAction, createTask, patchTask, patchAction, toggleAction, deleteAction } = useTasks(searchQuery, statusFilter);
  const [dialogOpen, setDialogOpen] = useState(false);

  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<any | null>(null);

  const handleCreateTask = (taskData: TaskCreate) => {
    createAction(taskData);
    setDialogOpen(false);
  };

  const handleEditTask = (task: any) => {
    setEditingTask(task);
    setEditDialogOpen(true);
  };

  const handleUpdateTask = (taskData: TaskUpdate) => {
    if (editingTask) {
      patchAction({ id: editingTask.id, updates: taskData });
      setEditDialogOpen(false);
      setEditingTask(null);
    }
  };

  if (isPending) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#121212]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  // If there's no session, we return null.
  // The middleware will handle the redirect to /signin.
  if (!session) return null;

  return (
    <CleanLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">My Tasks</h2>
            <p className="text-sm text-muted-foreground">
              Manage all your tasks in one place.
            </p>
          </div>
          <Button
            className="gap-2 shadow-lg hover:shadow-primary/20 transition-all w-full sm:w-auto"
            onClick={() => setDialogOpen(true)}
          >
            <Plus className="h-4 w-4" />
            <span>Add Task</span>
          </Button>
        </div>

        <div className="space-y-4">
          <FilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
          />
          <TaskList
            tasks={tasks}
            isLoading={isLoading}
            error={error}
            onEdit={handleEditTask}
            onToggle={toggleAction}
            onDelete={deleteAction}
          />
        </div>
      </div>

      <TaskDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onCreate={handleCreateTask}
        isCreating={createTask.isPending}
      />

      <EditTaskDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        task={editingTask}
        onUpdate={handleUpdateTask}
        isUpdating={patchTask.isPending}
      />
    </CleanLayout>
  );
}