'use client';

import React from 'react';
import { Search, Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  statusFilter: string;
  onStatusFilterChange: (filter: string) => void;
}

export function FilterBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
}: FilterBarProps) {
  const getFilterLabel = () => {
    switch(statusFilter) {
      case 'all': return 'All Tasks';
      case 'active': return 'Active';
      case 'completed': return 'Completed';
      default: return 'All Tasks';
    }
  };

  return (
    <div className="glass p-4 rounded-2xl border border-white/10">
      <div className="flex flex-col md:flex-row gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
          <input
            placeholder="Search tasks by title or description..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-10 py-3 text-sm text-white placeholder:text-white/40 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-white/10 text-white/40 hover:text-white transition-all"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Status Filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "h-11 px-4 gap-2 rounded-xl border transition-all",
                statusFilter === 'all'
                  ? "border-white/10 bg-white/5 hover:bg-white/10 text-white"
                  : "border-blue-500/50 bg-blue-500/10 hover:bg-blue-500/20 text-blue-500"
              )}
            >
              <Filter className="h-4 w-4" />
              <span className="text-sm font-medium">{getFilterLabel()}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="glass border border-white/10 bg-[#1a1a1a] text-white min-w-[160px]"
          >
            <DropdownMenuItem
              onClick={() => onStatusFilterChange('all')}
              className={cn(
                "cursor-pointer rounded-lg transition-colors",
                statusFilter === 'all'
                  ? "bg-blue-500/20 text-blue-500"
                  : "hover:bg-white/10"
              )}
            >
              All Tasks
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onStatusFilterChange('active')}
              className={cn(
                "cursor-pointer rounded-lg transition-colors",
                statusFilter === 'active'
                  ? "bg-blue-500/20 text-blue-500"
                  : "hover:bg-white/10"
              )}
            >
              Active Only
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onStatusFilterChange('completed')}
              className={cn(
                "cursor-pointer rounded-lg transition-colors",
                statusFilter === 'completed'
                  ? "bg-blue-500/20 text-blue-500"
                  : "hover:bg-white/10"
              )}
            >
              Completed Only
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Active Filters Display */}
      {(searchQuery || statusFilter !== 'all') && (
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/10">
          <span className="text-xs text-white/40">Active filters:</span>
          {searchQuery && (
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-500">
              <span>Search: "{searchQuery}"</span>
              <button
                onClick={() => onSearchChange('')}
                className="hover:bg-blue-500/20 rounded p-0.5 transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
          {statusFilter !== 'all' && (
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-500">
              <span>Status: {getFilterLabel()}</span>
              <button
                onClick={() => onStatusFilterChange('all')}
                className="hover:bg-blue-500/20 rounded p-0.5 transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
