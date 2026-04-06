"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Search, Loader2, Plus, X, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  username?: string;
}

interface MemberSearchProps {
  onSelect: (user: User) => void;
  onClose: () => void;
  placeholder?: string;
  title?: string;
}

export default function MemberSearch({ 
  onSelect, 
  onClose, 
  placeholder = "Search by name or email...",
  title = "Select Leadership Candidate"
}: MemberSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/admin/members/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        if (res.ok) {
          setResults(data.users || []);
        }
      } catch (err) {
        console.error("Search error:", err);
      } finally {
        setIsLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="space-y-4 animate-in fade-in zoom-in-95 duration-200">
      <div className="flex items-center justify-between px-1">
        <h4 className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-2">
          <UserCheck size={14} />
          {title}
        </h4>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
          <X size={16} />
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
        <input 
          ref={inputRef}
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-muted/60 border border-border rounded-2xl pl-12 pr-4 py-3.5 focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm font-medium" 
        />
        {isLoading && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <Loader2 size={18} className="animate-spin text-muted-foreground" />
          </div>
        )}
      </div>

      <div className="max-h-60 overflow-y-auto rounded-2xl border border-border/50 divide-y divide-border/30 bg-muted/20">
        <AnimatePresence mode="popLayout">
          {results.length > 0 ? (
            results.map((user) => (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                key={user.id}
                onClick={() => onSelect(user)}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-primary/5 transition-colors text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-[10px] font-bold">
                    {user.firstName[0]}{user.lastName[0]}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold group-hover:text-primary transition-colors">
                      {user.firstName} {user.lastName}
                    </span>
                    <span className="text-[10px] text-muted-foreground">{user.email}</span>
                  </div>
                </div>
                <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <Plus size={14} />
                </div>
              </motion.button>
            ))
          ) : query.length >= 2 && !isLoading ? (
            <div className="p-8 text-center">
              <p className="text-xs text-muted-foreground italic font-medium">No members found for "{query}"</p>
            </div>
          ) : query.length < 2 ? (
            <div className="p-8 text-center">
              <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground/40">Start typing to search...</p>
            </div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
