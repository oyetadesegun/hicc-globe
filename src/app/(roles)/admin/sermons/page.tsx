import React from 'react';
import { BookOpen } from 'lucide-react';

export default function SermonsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Sermons</h1>
        <p className="text-muted-foreground mt-1">Access the library of church sermons and teaching series.</p>
      </div>
      
      <div className="bg-card border border-border rounded-3xl p-12 flex flex-col items-center justify-center text-center space-y-4">
        <div className="p-4 bg-primary/10 text-primary rounded-2xl">
          <BookOpen size={40} />
        </div>
        <div className="max-w-md space-y-2">
          <h2 className="text-xl font-bold">Sermon Library Coming Soon</h2>
          <p className="text-muted-foreground text-sm">
            Our digital sermon library is being populated. Soon you'll be able to watch, listen, and download study materials for all teaching series.
          </p>
        </div>
      </div>
    </div>
  );
}
