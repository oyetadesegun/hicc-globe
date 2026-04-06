"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Loader2, UserPlus, Users } from 'lucide-react';
import MemberSearch from './MemberSearch';

interface AddDepartmentMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  departmentId: number;
  subDepartmentId?: number;
  unitName: string;
}

export default function AddDepartmentMemberModal({ 
  isOpen, 
  onClose, 
  onSuccess, 
  departmentId, 
  subDepartmentId,
  unitName 
}: AddDepartmentMemberModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelectUser = async (user: any) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const endpoint = `/api/departments/${departmentId}/members`;
      
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          userId: user.id,
          subDepartmentId: subDepartmentId 
        })
      });

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          onSuccess();
          onClose();
        }, 1500);
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to add member');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          />
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-lg bg-card border border-border shadow-2xl rounded-[2.5rem] overflow-hidden pointer-events-auto p-8"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                    <UserPlus size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black tracking-tight">Add Member</h3>
                    <p className="text-xs text-muted-foreground font-black uppercase tracking-widest mt-1">Join {unitName}</p>
                  </div>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>

              {success ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center">
                    <CheckCircle size={32} className="animate-in zoom-in duration-500" />
                  </div>
                  <p className="font-bold text-lg">Member Added Successfully!</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {error && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl text-xs font-bold font-mono">
                      {error}
                    </div>
                  )}

                  <MemberSearch 
                    onSelect={handleSelectUser} 
                    onClose={onClose} 
                    title="Find existing member"
                    placeholder="Search by name or email..."
                  />

                  {isSubmitting && (
                    <div className="flex items-center justify-center gap-3 text-primary py-4">
                      <Loader2 className="animate-spin" size={20} />
                      <span className="text-xs font-black uppercase tracking-widest">Adding to Unit...</span>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
