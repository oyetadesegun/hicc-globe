"use client";

import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2, AlertCircle, Loader2, Building2, Layers } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import MemberSearch from './MemberSearch';

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

interface CreateDepartmentProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  parentDeptId?: number | null;
  parentDeptName?: string | null;
}

const CreateDepartment = ({ 
  isOpen, 
  onClose, 
  onSuccess, 
  parentDeptId = null,
  parentDeptName = null
}: CreateDepartmentProps) => {
  const isSubDept = !!parentDeptId;
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  
  // Member search state
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showSearch, setShowSearch] = useState(false);

  // Reset form when modal opens/closes or parentDeptId changes
  useEffect(() => {
    if (!isOpen) {
      setFormData({ name: '', description: '' });
      setSelectedUser(null);
      setError(null);
      setSuccess(false);
      setShowSearch(false);
    }
  }, [isOpen, parentDeptId]);

  const handleSubmit = async () => {
    if (!formData.name) {
      setError(`${isSubDept ? 'Sub-' : ''}Department name is required`);
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const endpoint = isSubDept ? '/api/sub-departments' : '/api/departments';
      const payload = isSubDept 
        ? { ...formData, headId: selectedUser?.id, departmentId: parentDeptId }
        : { ...formData, headId: selectedUser?.id };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          onClose();
          onSuccess();
        }, 1500);
      } else {
        setError(data.error || "Something went wrong");
      }
    } catch (err: any) {
      setError("Failed to connect to the server");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSelectUser = (user: User) => {
    setSelectedUser(user);
    setShowSearch(false);
  };

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm selection:bg-primary/20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full max-w-lg bg-card border border-border shadow-2xl rounded-3xl overflow-hidden relative"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between bg-muted/10">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isSubDept ? 'bg-indigo-500/10 text-indigo-500' : 'bg-primary/10 text-primary'}`}>
                  {isSubDept ? <Layers size={20} /> : <Building2 size={20} />}
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight">
                    New {isSubDept ? 'Sub-Department' : 'Department'}
                  </h3>
                  <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest leading-none mt-1">
                    {isSubDept ? `Under ${parentDeptName}` : 'Root Growth Structure'}
                  </p>
                </div>
              </div>
              <button 
                onClick={onClose} 
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>

            {/* Error/Success Notifications */}
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="bg-red-500/10 border-b border-red-500/20 px-6 py-3 flex items-center gap-2 text-red-500 text-sm font-medium"
                >
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </motion.div>
              )}
              {success && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="bg-emerald-500/10 border-b border-emerald-500/20 px-6 py-3 flex items-center gap-2 text-emerald-500 text-sm font-medium"
                >
                  <CheckCircle2 size={16} />
                  <span>{isSubDept ? 'Sub-Department' : 'Department'} created successfully!</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground/60 px-1">
                  {isSubDept ? 'Sub-Department Name' : 'Department Name'}
                </label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={isSubDept ? "e.g. Media Quality Control" : "e.g. Media & Technical"} 
                  className="w-full bg-muted/40 border border-border/50 rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground/60 px-1">Description</label>
                <textarea 
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder={`Purpose of this ${isSubDept ? 'sub-' : ''}department...`}
                  className="w-full bg-muted/40 border border-border/50 rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-primary/20 outline-none transition-all min-h-24 font-medium resize-none" 
                />
              </div>

              <div className="space-y-2 relative">
                <AnimatePresence mode="wait">
                  {showSearch ? (
                    <motion.div
                      key="search"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <MemberSearch 
                        onSelect={handleSelectUser} 
                        onClose={() => setShowSearch(false)}
                        title={`Select ${isSubDept ? 'Sub-' : ''}Dept Head`}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="view"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-2"
                    >
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground/60 px-1 flex items-center justify-between">
                        <span>Initial {isSubDept ? 'Sub-Dept' : 'Dept'} Head</span>
                        <span 
                          onClick={() => setShowSearch(true)}
                          className="text-[10px] text-primary uppercase font-bold tracking-tighter cursor-pointer hover:underline"
                        >
                          {selectedUser ? 'Change Candidate' : 'Search Members'}
                        </span>
                      </label>
                      <div className={`
                        w-full bg-muted/40 border-2 rounded-2xl px-5 py-4 flex items-center justify-between transition-all
                        ${selectedUser ? 'border-primary/30 bg-primary/5' : 'border-border/30 border-dashed'}
                      `}>
                        {selectedUser ? (
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-linear-to-tr from-primary to-indigo-600 flex items-center justify-center text-white text-xs font-black shadow-lg shadow-primary/20">
                              {selectedUser.firstName[0]}{selectedUser.lastName[0]}
                            </div>
                            <div>
                              <p className={`text-[10px] font-black uppercase tracking-widest leading-none mb-1 ${isSubDept ? 'text-indigo-500' : 'text-primary'}`}>
                                Designated {isSubDept ? 'Sub-Dept' : ''} Leader
                              </p>
                              <p className="text-sm font-bold">{selectedUser.firstName} {selectedUser.lastName}</p>
                            </div>
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground italic font-medium">No candidate selected...</p>
                        )}
                        <Building2 size={20} className={selectedUser ? (isSubDept ? 'text-indigo-500' : 'text-primary') : 'text-muted-foreground/40'} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Footer */}
            {!showSearch && (
              <div className="p-6 bg-muted/10 border-t border-border flex items-center justify-end gap-4">
                <button 
                  onClick={onClose} 
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-2xl hover:bg-muted transition-colors text-sm font-black uppercase tracking-widest text-muted-foreground hover:text-foreground"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSubmit}
                  disabled={isSubmitting || !formData.name}
                  className={`
                    px-8 py-3 rounded-2xl font-black uppercase tracking-[0.15em] text-[11px] shadow-2xl flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50 disabled:scale-100 disabled:shadow-none
                    ${success ? 'bg-emerald-500 text-white shadow-emerald-200' : 
                      isSubDept ? 'bg-indigo-600 text-white shadow-indigo-200 hover:-translate-y-0.5' : 
                      'bg-primary text-primary-foreground shadow-primary/30 hover:-translate-y-0.5'}
                  `}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : success ? (
                    <>
                      <CheckCircle2 size={16} />
                      <span>Success</span>
                    </>
                  ) : (
                    <span>Create Structure</span>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CreateDepartment;