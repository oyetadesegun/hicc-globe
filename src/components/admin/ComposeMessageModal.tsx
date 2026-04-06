"use client";

import React, { useState } from 'react';
import { X, Send, Mail, MessageSquare, AlertCircle, CheckCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ComposeMessageModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedMembers: { id: number; firstName: string; lastName: string; email: string }[];
}

export default function ComposeMessageModal({ isOpen, onClose, selectedMembers }: ComposeMessageModalProps) {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState<'EMAIL' | 'SMS' | 'PUSH'>('EMAIL');
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSend = async () => {
    if (!message || (channel === 'EMAIL' && !subject)) return;
    
    setIsSending(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSending(false);
    setIsSuccess(true);
    
    setTimeout(() => {
      onClose();
      setIsSuccess(false);
      setSubject('');
      setMessage('');
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-xl">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-2xl bg-card border border-border shadow-2xl rounded-[2.5rem] overflow-hidden"
      >
        {/* Header */}
        <div className="p-8 border-b border-border bg-muted/20 relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[60px] -z-10" />
          
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black tracking-tight">Compose Message</h2>
              <p className="text-muted-foreground text-sm mt-1">Sending to {selectedMembers.length} selected members</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-background rounded-xl transition-all h-fit">
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-8 space-y-6">
          <div className="flex items-center gap-4 bg-background/50 p-2 rounded-2xl border border-border">
             {(['EMAIL', 'SMS', 'PUSH'] as const).map((type) => (
               <button
                key={type}
                onClick={() => setChannel(type)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs transition-all ${
                  channel === type ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/10' : 'hover:bg-muted text-muted-foreground'
                }`}
               >
                 {type === 'EMAIL' && <Mail size={16} />}
                 {type === 'SMS' && <MessageSquare size={16} />}
                 {type === 'PUSH' && <AlertCircle size={16} />}
                 {type}
               </button>
             ))}
          </div>

          <div className="space-y-4">
            {channel === 'EMAIL' && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground px-1">Subject</label>
                <input 
                  type="text"
                  placeholder="Enter message subject..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-background border border-border focus:border-primary rounded-2xl px-5 py-4 outline-none transition-all"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground px-1">Message Content</label>
              <textarea 
                rows={6}
                placeholder="Write your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-background border border-border focus:border-primary rounded-2xl px-5 py-4 outline-none transition-all resize-none"
              />
            </div>
          </div>

          {/* Quick Stats/Info */}
          <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-2xl border border-primary/10">
             <Info size={18} className="text-primary shrink-0" />
             <p className="text-xs text-primary/80 font-medium leading-relaxed">
               This will be sent as a {channel.toLowerCase()} broadcast. High-priority delivery is enabled by default for all church updates.
             </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-8 bg-muted/20 border-t border-border flex items-center justify-end gap-3">
          <button 
            disabled={isSending || isSuccess}
            onClick={onClose}
            className="px-6 py-3 rounded-2xl border border-border font-bold text-sm hover:bg-background transition-all"
          >
            Cancel
          </button>
          
          <button 
            disabled={isSending || isSuccess || !message || (channel === 'EMAIL' && !subject)}
            onClick={handleSend}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-2xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 min-w-[140px] justify-center"
          >
            {isSending ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : isSuccess ? (
              <CheckCircle size={20} />
            ) : (
              <>
                <Send size={18} />
                <span>Send {channel === 'EMAIL' ? 'Email' : 'Message'}</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
