'use client';

import React from 'react';
import CleanLayout from '@/components/shared/CleanLayout';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';

export default function CalendarPage() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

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
            <h2 className="text-2xl font-bold tracking-tight">Calendar</h2>
            <p className="text-sm text-muted-foreground">
              View and manage your tasks on a calendar.
            </p>
          </div>
        </div>

        <div className="p-8 rounded-lg border bg-card text-center">
          <h3 className="text-lg font-medium mb-2">Calendar View</h3>
          <p className="text-muted-foreground mb-4">
            Calendar functionality coming soon. This will display your tasks in a calendar format.
          </p>
        </div>
      </div>
    </CleanLayout>
  );
}