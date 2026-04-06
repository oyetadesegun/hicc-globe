import React from 'react';

export default function CommunitiesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Communities</h1>
        <p className="text-muted-foreground mt-1">Browse and manage church geographical communities.</p>
      </div>
      
      <div className="bg-card border border-border rounded-3xl p-12 flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 text-2xl font-bold">
          C
        </div>
        <div className="max-w-md space-y-2">
          <h2 className="text-xl font-bold">Communities Overview Coming Soon</h2>
          <p className="text-muted-foreground text-sm">
            View all your campus communities and their health metrics here. This feature is currently in development.
          </p>
        </div>
      </div>
    </div>
  );
}
