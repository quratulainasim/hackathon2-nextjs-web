'use client';

import React from 'react';

interface CleanLayoutProps {
  children: React.ReactNode;
}

export default function CleanLayout({ children }: CleanLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-semibold tracking-tight">TaskFlow</h1>
          </div>
        </div>
      </header>
      <main className="flex-1 py-6">
        <div className="container px-4 md:px-6">
          {children}
        </div>
      </main>
      <footer className="py-4 border-t bg-background/95">
        <div className="container px-4 md:px-6 text-center text-xs text-muted-foreground">
          <p>© 2025 TaskFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}