'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CleanLayout from '@/components/shared/CleanLayout';
import { TaskList } from '@/components/features/TaskList';
import { FilterBar } from '@/components/features/FilterBar';
import { TaskDialog } from '@/components/features/TaskDialog';
import { EditTaskDialog } from '@/components/features/EditTaskDialog';
import { Plus, CheckCircle2, Clock, TrendingUp, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import { useTasks } from '@/hooks/useTasks';
import { TaskCreate, TaskUpdate, Task } from '@/types/task';
import { useQueryClient } from '@tanstack/react-query';

export default function DashboardPage() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [refreshKey, setRefreshKey] = useState(0);
  const { tasks, isLoading, error, createAction, createTask, patchTask, patchAction, toggleAction, deleteAction, refetch } = useTasks(searchQuery, statusFilter);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleCreateTask = async (taskData: TaskCreate) => {
    try {
      // Wait for the task to be created on the server
      await createTask.mutateAsync(taskData);
      // Refresh the page to show the new task
      window.location.reload();
    } catch (error) {
      console.error('Failed to create task:', error);
      // Keep dialog open on error so user can retry
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setEditDialogOpen(true);
  };

  const handleUpdateTask = async (taskData: TaskUpdate) => {
    if (editingTask) {
      try {
        // Wait for the task to be updated on the server
        await patchTask.mutateAsync({ id: editingTask.id, updates: taskData });
        setEditDialogOpen(false);
        setEditingTask(null);
      } catch (error) {
        console.error('Failed to update task:', error);
        // Keep dialog open on error so user can retry
      }
    }
  };

  // Calculate stats
  const totalTasks = tasks?.length || 0;
  const completedTasks = tasks?.filter(t => t.is_completed).length || 0;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const dueSoon = tasks?.filter(t => {
    if (!t.due_date || t.is_completed) return false;
    const dueDate = new Date(t.due_date);
    const today = new Date();
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 3;
  }).length || 0;

  if (isPending) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#121212]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  if (!session) return null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <CleanLayout>
      <div className="min-h-screen bg-[#121212] text-white">
        {/* Background Effects */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-purple-600/5 blur-[120px] rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold tracking-tight mb-2">
                  Welcome back, <span className="text-gradient">{session.user.name || 'User'}</span>
                </h1>
                <p className="text-white/60">
                  Here's what's happening with your tasks today.
                </p>
              </div>
              <Button
                onClick={() => setDialogOpen(true)}
                disabled={createTask.isPending}
                className="gap-2 bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/25 h-12 px-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {createTask.isPending ? (
                  <>
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>Creating...</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-5 w-5" />
                    <span>New Task</span>
                  </>
                )}
              </Button>
            </motion.div>

            {/* Stats Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="glass p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                    <Zap className="h-6 w-6" />
                  </div>
                  <span className="text-2xl font-bold">{totalTasks}</span>
                </div>
                <h3 className="text-sm font-medium text-white/60">Total Tasks</h3>
              </div>

              <div className="glass p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-green-600/10 flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <span className="text-2xl font-bold">{completedTasks}</span>
                </div>
                <h3 className="text-sm font-medium text-white/60">Completed</h3>
              </div>

              <div className="glass p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-600/10 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                    <Clock className="h-6 w-6" />
                  </div>
                  <span className="text-2xl font-bold">{pendingTasks}</span>
                </div>
                <h3 className="text-sm font-medium text-white/60">In Progress</h3>
              </div>

              <div className="glass p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-600/10 flex items-center justify-center text-purple-500 group-hover:scale-110 transition-transform">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <span className="text-2xl font-bold">{completionRate}%</span>
                </div>
                <h3 className="text-sm font-medium text-white/60">Completion Rate</h3>
              </div>
            </motion.div>

            {/* Due Soon Alert */}
            {dueSoon > 0 && (
              <motion.div variants={itemVariants} className="glass p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-amber-500" />
                  </div>
                  <div>
                    <p className="font-medium">
                      {dueSoon} {dueSoon === 1 ? 'task' : 'tasks'} due in the next 3 days
                    </p>
                    <p className="text-sm text-white/60">Stay on track with your deadlines</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Filter Bar */}
            <motion.div variants={itemVariants}>
              <FilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
              />
            </motion.div>

            {/* Task List */}
            <motion.div variants={itemVariants}>
              <TaskList
                key={refreshKey}
                tasks={tasks}
                isLoading={isLoading}
                error={error}
                onEdit={handleEditTask}
                onToggle={toggleAction}
                onDelete={deleteAction}
              />
            </motion.div>
          </motion.div>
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
