'use client';

import React from 'react';
import { Task } from '@/types/task';
import { Trash2, CheckCircle2, Circle, AlertCircle, Calendar, Clock, Edit2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface TaskListProps {
  tasks?: Task[];
  isLoading?: boolean;
  error?: any;
  onEdit?: (task: Task) => void;
  onToggle?: (id: number, status: boolean) => void;
  onDelete?: (id: number) => void;
}

export function TaskList({ tasks, isLoading, error, onEdit, onToggle, onDelete }: TaskListProps) {
  if (isLoading) return (
    <div className="space-y-4">
      {[1,2,3].map(i => (
        <div key={i} className="h-32 w-full glass rounded-2xl p-6 animate-pulse border border-white/10" />
      ))}
    </div>
  );

  if (error) {
    const isAuthError = error?.response?.status === 401;

    return (
      <div className="glass p-8 rounded-2xl border border-red-500/20 bg-red-500/5">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-4">
            <AlertCircle className="h-6 w-6 text-red-500" />
          </div>
          {isAuthError ? (
            <>
              <h3 className="text-lg font-semibold mb-2">Authentication Required</h3>
              <p className="text-sm text-white/60">Please log in to view your tasks</p>
            </>
          ) : (
            <>
              <h3 className="text-lg font-semibold mb-2">Failed to Load Tasks</h3>
              <p className="text-sm text-white/60">Please try refreshing the page</p>
            </>
          )}
        </div>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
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
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4"
    >
      {tasks?.map((task) => (
        <motion.div key={task.id} variants={itemVariants}>
          <TaskCard
            task={task}
            onToggle={onToggle || (() => {})}
            onDelete={onDelete || (() => {})}
            onEdit={onEdit || (() => {})}
          />
        </motion.div>
      ))}
      {tasks?.length === 0 && (
        <motion.div variants={itemVariants} className="glass p-12 rounded-2xl border border-dashed border-white/20">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-blue-600/10 flex items-center justify-center mb-4">
              <CheckCircle2 className="h-8 w-8 text-blue-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No tasks found</h3>
            <p className="text-sm text-white/60 max-w-sm">
              Click "New Task" to create your first task
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

function TaskCard({ task, onToggle, onDelete, onEdit }: {
  task: Task,
  onToggle: (id: number, status: boolean) => void,
  onDelete: (id: number) => void,
  onEdit: (task: Task) => void
}) {
  const isCompleted = task.is_completed;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getDaysUntilDue = (dueDate: string) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilDue = task.due_date ? getDaysUntilDue(task.due_date) : null;
  const isOverdue = daysUntilDue !== null && daysUntilDue < 0 && !isCompleted;
  const isDueSoon = daysUntilDue !== null && daysUntilDue >= 0 && daysUntilDue <= 3 && !isCompleted;

  const getPriorityColor = (priority: number) => {
    switch(priority) {
      case 3: return { bg: 'bg-red-500/10', text: 'text-red-500', border: 'border-red-500/20' };
      case 2: return { bg: 'bg-amber-500/10', text: 'text-amber-500', border: 'border-amber-500/20' };
      case 1: return { bg: 'bg-blue-500/10', text: 'text-blue-500', border: 'border-blue-500/20' };
      default: return { bg: 'bg-gray-500/10', text: 'text-gray-500', border: 'border-gray-500/20' };
    }
  };

  const getPriorityLabel = (priority: number) => {
    switch(priority) {
      case 3: return 'High';
      case 2: return 'Medium';
      case 1: return 'Low';
      default: return 'None';
    }
  };

  const priorityColors = getPriorityColor(task.priority);

  return (
    <div className={cn(
      "glass p-6 rounded-2xl border transition-all duration-300 group hover:border-white/30",
      isCompleted ? "border-white/5 bg-white/[0.02]" : "border-white/10",
      isOverdue && "border-red-500/30 bg-red-500/5",
      isDueSoon && "border-amber-500/30 bg-amber-500/5"
    )}>
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(task.id, !isCompleted)}
          className="mt-1 flex-shrink-0 transition-transform hover:scale-110"
        >
          {isCompleted ? (
            <div className="w-6 h-6 rounded-lg bg-green-500/20 border-2 border-green-500 flex items-center justify-center">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            </div>
          ) : (
            <div className="w-6 h-6 rounded-lg border-2 border-white/20 hover:border-blue-500 transition-colors" />
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div className="flex-1 min-w-0">
              <h3 className={cn(
                "text-lg font-semibold leading-tight mb-1",
                isCompleted && "line-through text-white/40"
              )}>
                {task.title}
              </h3>
              {task.description && (
                <p className={cn(
                  "text-sm leading-relaxed",
                  isCompleted ? "text-white/30" : "text-white/60"
                )}>
                  {task.description}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => onEdit(task)}
                className="p-2 rounded-lg hover:bg-blue-500/10 text-white/40 hover:text-blue-500 transition-all"
                title="Edit task"
              >
                <Edit2 className="h-4 w-4" />
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="p-2 rounded-lg hover:bg-red-500/10 text-white/40 hover:text-red-500 transition-all"
                title="Delete task"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Priority Badge */}
            <div className={cn(
              "px-3 py-1 rounded-lg text-xs font-medium border",
              priorityColors.bg,
              priorityColors.text,
              priorityColors.border
            )}>
              {getPriorityLabel(task.priority)} Priority
            </div>

            {/* Category Badge */}
            {task.category && (
              <div className="px-3 py-1 rounded-lg text-xs font-medium bg-purple-500/10 text-purple-500 border border-purple-500/20">
                {task.category}
              </div>
            )}

            {/* Due Date */}
            {task.due_date && (
              <div className={cn(
                "flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium",
                isOverdue ? "bg-red-500/10 text-red-500 border border-red-500/20" :
                isDueSoon ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" :
                "bg-white/5 text-white/60 border border-white/10"
              )}>
                <Calendar className="h-3 w-3" />
                <span>Due {formatDate(task.due_date)}</span>
                {isOverdue && <span className="ml-1">(Overdue)</span>}
                {isDueSoon && daysUntilDue !== null && (
                  <span className="ml-1">({daysUntilDue}d left)</span>
                )}
              </div>
            )}

            {/* Completed Date */}
            {isCompleted && task.updated_at && (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-green-500/10 text-green-500 border border-green-500/20">
                <CheckCircle2 className="h-3 w-3" />
                <span>Completed {formatDate(task.updated_at)}</span>
              </div>
            )}

            {/* Created Date */}
            {!isCompleted && task.created_at && (
              <div className="flex items-center gap-1.5 text-xs text-white/40">
                <Clock className="h-3 w-3" />
                <span>Created {formatDate(task.created_at)}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
