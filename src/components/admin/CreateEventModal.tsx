"use client";

import React, { useState } from 'react';
import { 
  X, Calendar, Clock, MapPin, 
  AlignLeft, Type, Loader2, Sparkles, Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CreateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  departmentId?: number;
  subDepartmentId?: number;
}

export default function CreateEventModal({ isOpen, onClose, onSuccess, departmentId, subDepartmentId }: CreateEventModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    eventDate: '',
    eventTime: '',
    location: '',
    eventType: 'Fellowship',
    isRecurring: false,
    recurrenceType: 'WEEKLY' as 'WEEKLY' | 'MONTHLY',
    recurringDays: [] as string[],
    monthlyOccurrence: '' as string,
    monthlyDay: '' as string
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          departmentId: subDepartmentId ? null : departmentId,
          subDepartmentId: subDepartmentId || null,
          createdBy: 1, // TODO: Get from session
          eventDate: formData.isRecurring ? new Date().toISOString() : formData.eventDate
        })
      });

      if (res.ok) {
        onSuccess();
        onClose();
        setFormData({
          title: '',
          description: '',
          eventDate: '',
          eventTime: '',
          location: '',
          eventType: 'Fellowship',
          isRecurring: false,
          recurrenceType: 'WEEKLY',
          recurringDays: [],
          monthlyOccurrence: '',
          monthlyDay: ''
        });
      }
    } catch (err) {
      console.error("Failed to create event:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleDay = (day: string) => {
    setFormData(prev => ({
      ...prev,
      recurringDays: prev.recurringDays.includes(day)
        ? prev.recurringDays.filter(d => d !== day)
        : [...prev.recurringDays, day]
    }));
  };

  const selectShortcut = (type: 'Weekdays' | 'Weekends' | 'All') => {
    let days: string[] = [];
    if (type === 'Weekdays') days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    else if (type === 'Weekends') days = ['Saturday', 'Sunday'];
    else if (type === 'All') days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    
    setFormData(prev => ({ ...prev, recurringDays: days }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-md"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-card border border-border shadow-2xl rounded-[2.5rem] overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-8 py-6 border-b border-border bg-muted/30 flex items-center justify-between shrink-0">
              <div>
                <h2 className="text-2xl font-black tracking-tight">Schedule Event</h2>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mt-1">Organize departmental gathering</p>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-8 overflow-y-auto no-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6 md:col-span-2">
                  {/* Title & Description */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Event Title</label>
                    <div className="relative">
                      <Type className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                      <input 
                        required
                        type="text"
                        value={formData.title}
                        onChange={e => setFormData({...formData, title: e.target.value})}
                        placeholder="e.g. Monthly Rehearsal Intensive"
                        className="w-full pl-12 pr-4 py-3.5 bg-muted/20 border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Description</label>
                    <div className="relative">
                      <AlignLeft className="absolute left-4 top-4 text-muted-foreground" size={18} />
                      <textarea 
                        rows={2}
                        value={formData.description}
                        onChange={e => setFormData({...formData, description: e.target.value})}
                        placeholder="Details about the event..."
                        className="w-full pl-12 pr-4 py-3.5 bg-muted/20 border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm resize-none"
                      />
                    </div>
                  </div>

                  {/* Location & Type */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Location</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                        <input 
                          required
                          type="text"
                          value={formData.location}
                          onChange={e => setFormData({...formData, location: e.target.value})}
                          placeholder="Main Hall / Zoom"
                          className="w-full pl-12 pr-4 py-3.5 bg-muted/20 border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Event Type</label>
                      <div className="relative">
                        <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                        <select 
                          value={formData.eventType}
                          onChange={e => setFormData({...formData, eventType: e.target.value})}
                          className="w-full pl-12 pr-4 py-3.5 bg-muted/20 border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 transition-all font-bold text-sm appearance-none"
                        >
                          <option value="Fellowship">Fellowship</option>
                          <option value="Service">Service</option>
                          <option value="Concert">Concert</option>
                          <option value="Outreach">Outreach</option>
                          <option value="Conference">Conference</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Frequency Toggle */}
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Recurrence Frequency</label>
                    <div className="p-1.5 bg-muted/20 border border-border rounded-[1.5rem] flex items-center gap-1">
                      <button 
                        type="button"
                        onClick={() => setFormData(prev => ({...prev, isRecurring: false}))}
                        className={`flex-1 py-3 rounded-xl transition-all text-xs font-black uppercase tracking-widest ${!formData.isRecurring ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-muted-foreground hover:bg-muted'}`}
                      >
                        One-time
                      </button>
                      <button 
                        type="button"
                        onClick={() => setFormData(prev => ({...prev, isRecurring: true}))}
                        className={`flex-1 py-3 rounded-xl transition-all text-xs font-black uppercase tracking-widest ${formData.isRecurring ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-muted-foreground hover:bg-muted'}`}
                      >
                        Recurring
                      </button>
                    </div>
                  </div>

                  {/* Conditional Rendering for Recurrence */}
                  {!formData.isRecurring ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-top-2">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Event Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                          <input 
                            required={!formData.isRecurring}
                            type="date"
                            value={formData.eventDate}
                            onChange={e => setFormData({...formData, eventDate: e.target.value})}
                            className="w-full pl-12 pr-4 py-3.5 bg-muted/20 border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Time</label>
                        <div className="relative">
                          <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                          <input 
                            required
                            type="time"
                            value={formData.eventTime}
                            onChange={e => setFormData({...formData, eventTime: e.target.value})}
                            className="w-full pl-12 pr-4 py-3.5 bg-muted/20 border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6 animate-in fade-in slide-in-from-top-2">
                      <div className="flex items-center gap-2 border-b border-border pb-4">
                        <button 
                          type="button"
                          onClick={() => setFormData(prev => ({...prev, recurrenceType: 'WEEKLY'}))}
                          className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${formData.recurrenceType === 'WEEKLY' ? 'bg-primary/10 text-primary ring-1 ring-primary/20' : 'text-muted-foreground hover:bg-muted'}`}
                        >
                          Weekly
                        </button>
                        <button 
                          type="button"
                          onClick={() => setFormData(prev => ({...prev, recurrenceType: 'MONTHLY'}))}
                          className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${formData.recurrenceType === 'MONTHLY' ? 'bg-primary/10 text-primary ring-1 ring-primary/20' : 'text-muted-foreground hover:bg-muted'}`}
                        >
                          Monthly
                        </button>
                      </div>

                      {formData.recurrenceType === 'WEEKLY' ? (
                        <div className="space-y-6">
                          <div className="flex flex-wrap gap-2">
                            <button type="button" onClick={() => selectShortcut('Weekdays')} className="px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-500 text-[9px] font-black uppercase tracking-tight border border-emerald-500/20 hover:bg-emerald-500/20 transition-all">Weekdays</button>
                            <button type="button" onClick={() => selectShortcut('Weekends')} className="px-3 py-1.5 rounded-lg bg-orange-500/10 text-orange-500 text-[9px] font-black uppercase tracking-tight border border-orange-500/20 hover:bg-orange-500/20 transition-all">Weekends</button>
                            <button type="button" onClick={() => selectShortcut('All')} className="px-3 py-1.5 rounded-lg bg-primary/5 text-primary text-[9px] font-black uppercase tracking-tight border border-primary/10 hover:bg-primary/10 transition-all">All Days</button>
                          </div>
                          <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
                            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                              <button
                                key={day}
                                type="button"
                                onClick={() => toggleDay(day)}
                                className={`py-4 rounded-xl border transition-all text-[10px] font-bold uppercase tracking-widest flex flex-col items-center justify-center gap-1 ${formData.recurringDays.includes(day) ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' : 'bg-muted/10 border-border hover:bg-muted/30 text-muted-foreground'}`}
                              >
                                <span>{day.slice(0, 3)}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-primary/5 rounded-[2rem] border border-primary/10">
                          <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-primary/70 ml-1">Occurrence</label>
                            <select 
                              value={formData.monthlyOccurrence}
                              onChange={e => setFormData({...formData, monthlyOccurrence: e.target.value})}
                              className="w-full px-4 py-3 bg-background border border-primary/20 rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 font-bold text-xs"
                            >
                              <option value="">Select...</option>
                              <option value="FIRST">First</option>
                              <option value="SECOND">Second</option>
                              <option value="THIRD">Third</option>
                              <option value="FOURTH">Fourth</option>
                              <option value="LAST">Last</option>
                            </select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-primary/70 ml-1">Day of Month</label>
                            <select 
                              value={formData.monthlyDay}
                              onChange={e => setFormData({...formData, monthlyDay: e.target.value})}
                              className="w-full px-4 py-3 bg-background border border-primary/20 rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 font-bold text-xs"
                            >
                              <option value="">Select...</option>
                              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => (
                                <option key={d} value={d}>{d}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}

                      <div className="space-y-2 max-w-[200px]">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Recurrence Time</label>
                        <div className="relative">
                          <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                          <input 
                            required
                            type="time"
                            value={formData.eventTime}
                            onChange={e => setFormData({...formData, eventTime: e.target.value})}
                            className="w-full pl-12 pr-4 py-3.5 bg-muted/20 border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-border shrink-0">
                <button 
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-muted transition-all"
                >
                  Cancel
                </button>
                <button 
                  disabled={isLoading}
                  type="submit"
                  className="flex items-center gap-2 bg-primary text-white px-10 py-4 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 hover:scale-[1.05] hover:shadow-primary/40 active:scale-95 transition-all disabled:opacity-50"
                >
                   {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                   <span>Confirm Schedule</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
