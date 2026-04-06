import React from 'react';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">Configure your portal preferences and account settings.</p>
      </div>
      
      <div className="bg-card border border-border rounded-3xl p-12 flex flex-col items-center justify-center text-center space-y-4">
        <div className="p-4 bg-primary/10 text-primary rounded-2xl">
          <Settings size={40} />
        </div>
        <div className="max-w-md space-y-2">
          <h2 className="text-xl font-bold">Settings Hub Coming Soon</h2>
          <p className="text-muted-foreground text-sm">
            Personalization, security settings, and notification preferences will be manageable from here in the next update.
          </p>
        </div>
      </div>
    </div>
  );
}
