"use client";

import React, { useState } from 'react';
import { 
  Plus, Search, ChevronLeft, 
  Eye, Save, Send, Settings, Edit,
  Type, Hash, Calendar, CheckSquare, 
  ChevronDown, Grid, Layout, MousePointer2,
  Trash2, Copy, Move, CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface FormElement {
  id: string;
  type: 'TEXT' | 'NUMBER' | 'DATE' | 'SELECT' | 'CHECKBOX';
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[]; // For SELECT
}

export default function FormBuilderClient({ form }: { form: any }) {
  const [elements, setElements] = useState<FormElement[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isPreview, setIsPreview] = useState(false);

  const addElement = (type: FormElement['type']) => {
    const newElement: FormElement = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      label: `New ${type.toLowerCase()} field`,
      placeholder: 'Enter placeholder...',
      required: false,
      options: type === 'SELECT' ? ['Option 1', 'Option 2'] : undefined
    };
    setElements([...elements, newElement]);
  };

  const removeElement = (id: string) => {
    setElements(elements.filter(el => el.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50 overflow-hidden animate-in fade-in duration-500">
      {/* Top Navigation */}
      <nav className="h-20 bg-white border-b border-border px-8 flex items-center justify-between shrink-0 shadow-sm z-30">
        <div className="flex items-center gap-6">
          <Link href="/admin/forms" className="p-2.5 hover:bg-slate-100 rounded-xl transition-all text-slate-400 hover:text-slate-900">
            <ChevronLeft size={20} />
          </Link>
          <div className="h-8 w-px bg-border" />
          <div>
            <h1 className="text-lg font-black tracking-tight text-slate-900 uppercase leading-none">{form.name}</h1>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">Form Designer / {form.status}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsPreview(!isPreview)}
            className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-xl text-xs font-black uppercase tracking-widest transition-all"
          >
            {isPreview ? <Edit size={16} /> : <Eye size={16} />}
            <span>{isPreview ? 'Designer' : 'Preview'}</span>
          </button>
          
          <div className="w-px h-8 bg-border mx-2" />

          <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-border hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-sm">
            <Save size={16} />
            <span>Save Draft</span>
          </button>
          
          <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all">
            <Send size={16} />
            <span>Publish Form</span>
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Left Sidebar: Form Elements */}
        {!isPreview && (
          <aside className="w-80 bg-white border-r border-border flex flex-col shrink-0 animate-in slide-in-from-left duration-500">
            <div className="p-6 border-b border-border">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-900">Components</h3>
              <p className="text-[10px] text-muted-foreground mt-1 font-medium">Drag or click to add fields to your form.</p>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
              <div className="grid grid-cols-2 gap-4">
                <ElementButton icon={<Type size={18} />} label="Text" onClick={() => addElement('TEXT')} color="blue" />
                <ElementButton icon={<Hash size={18} />} label="Number" onClick={() => addElement('NUMBER')} color="amber" />
                <ElementButton icon={<Calendar size={18} />} label="Date" onClick={() => addElement('DATE')} color="emerald" />
                <ElementButton icon={<ChevronDown size={18} />} label="Select" onClick={() => addElement('SELECT')} color="indigo" />
                <ElementButton icon={<CheckSquare size={18} />} label="Checkbox" onClick={() => addElement('CHECKBOX')} color="rose" />
              </div>

              <div className="mt-10 pt-10 border-t border-border">
                 <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-4 cursor-help flex items-center gap-2">
                    Layout
                    <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                 </h3>
                 <div className="grid grid-cols-2 gap-4 opacity-50 cursor-not-allowed">
                    <ElementButton icon={<Grid size={18} />} label="Section" onClick={() => {}} color="slate" />
                    <ElementButton icon={<Layout size={18} />} label="Divider" onClick={() => {}} color="slate" />
                 </div>
              </div>
            </div>
          </aside>
        )}

        {/* Center: Canvas */}
        <main className={`flex-1 overflow-y-auto bg-slate-100/50 p-12 transition-all duration-500 ${isPreview ? 'max-w-4xl mx-auto' : ''}`}>
           <div className={`
             mx-auto rounded-[3rem] bg-white border border-border shadow-2xl transition-all duration-700 relative overflow-hidden
             ${isPreview ? 'w-full shadow-primary/5 min-h-[800px]' : 'w-full max-w-[800px] min-h-screen'}
           `}>
             {/* Canvas Header */}
             <div className="p-12 border-b border-border bg-linear-to-br from-slate-50 to-white">
                <div className="max-w-2xl">
                   <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-2">{form.name}</h2>
                   <p className="text-slate-500 font-medium leading-relaxed">{form.description}</p>
                </div>
             </div>

             {/* Drop Zone / Element List */}
             <div className="p-12 space-y-6">
                <AnimatePresence mode="popLayout">
                  {elements.length === 0 ? (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="h-64 border-4 border-dashed border-slate-100 rounded-[2.5rem] flex flex-col items-center justify-center text-slate-300 gap-4"
                    >
                       <div className="p-4 bg-slate-50 rounded-full">
                          <MousePointer2 size={32} />
                       </div>
                       <p className="font-black uppercase tracking-widest text-xs">Drop elements here to build your form</p>
                    </motion.div>
                  ) : (
                    elements.map((el, index) => (
                      <motion.div 
                        key={el.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        onClick={() => !isPreview && setSelectedId(el.id)}
                        className={`
                          group relative p-8 rounded-[2rem] border-2 transition-all duration-300 cursor-pointer
                          ${selectedId === el.id ? 'border-primary bg-primary/5 shadow-xl shadow-primary/5' : 'border-transparent hover:border-slate-200 bg-white'}
                        `}
                      >
                         <div className="flex justify-between items-start mb-6">
                            <div className="space-y-1 flex-1">
                               <span className="text-[10px] font-black uppercase tracking-widest text-primary/60 border border-primary/20 px-2.5 py-1 rounded-lg">
                                  {el.type}
                               </span>
                               <h4 className="text-sm font-black text-slate-900 mt-2">{el.label}</h4>
                            </div>
                            
                            {!isPreview && (
                              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={(e) => { e.stopPropagation(); removeElement(el.id); }} className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-all"><Trash2 size={16} /></button>
                                <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-xl cursor-grab active:cursor-grabbing transition-all"><Move size={16} /></button>
                              </div>
                            )}
                         </div>

                         {/* Mock Input */}
                         <div className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-400 text-sm font-medium">
                            {el.placeholder}
                         </div>

                         {el.required && (
                           <div className="absolute top-8 right-12 flex items-center gap-1">
                              <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                              <span className="text-[8px] font-black uppercase text-rose-500">Required</span>
                           </div>
                         )}
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
             </div>
           </div>
        </main>

        {/* Right Sidebar: Properties */}
        {!isPreview && selectedId && (
          <aside className="w-96 bg-white border-l border-border flex flex-col shrink-0 animate-in slide-in-from-right duration-500">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-900">Properties</h3>
              <button 
                onClick={() => setSelectedId(null)}
                className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-all"
              >
                <Plus size={16} className="rotate-45" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-10">
               <PropertyField label="Field Label">
                  <input 
                    type="text" 
                    value={elements.find(e => e.id === selectedId)?.label}
                    onChange={(e) => {
                      const newElements = [...elements];
                      const index = newElements.findIndex(el => el.id === selectedId);
                      newElements[index].label = e.target.value;
                      setElements(newElements);
                    }}
                    className="w-full px-4 py-3 bg-muted/50 border border-border rounded-xl text-sm focus:bg-white focus:border-primary transition-all font-medium"
                  />
               </PropertyField>

               <PropertyField label="Placeholder">
                  <input 
                    type="text" 
                    value={elements.find(e => e.id === selectedId)?.placeholder}
                    onChange={(e) => {
                      const newElements = [...elements];
                      const index = newElements.findIndex(el => el.id === selectedId);
                      newElements[index].placeholder = e.target.value;
                      setElements(newElements);
                    }}
                    className="w-full px-4 py-3 bg-muted/50 border border-border rounded-xl text-sm focus:bg-white focus:border-primary transition-all font-medium"
                  />
               </PropertyField>

               <div className="pt-4 space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
                     <span className="text-xs font-black uppercase tracking-widest text-slate-600">Required Field</span>
                     <button 
                       onClick={() => {
                         const newElements = [...elements];
                         const index = newElements.findIndex(el => el.id === selectedId);
                         newElements[index].required = !newElements[index].required;
                         setElements(newElements);
                       }}
                       className={`w-10 h-5 rounded-full relative transition-all duration-300 ${elements.find(e => e.id === selectedId)?.required ? 'bg-primary' : 'bg-slate-300'}`}
                     >
                        <div className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-all ${elements.find(e => e.id === selectedId)?.required ? 'translate-x-5' : ''}`} />
                     </button>
                  </div>
               </div>

               <div className="pt-10">
                  <button className="w-full flex items-center justify-center gap-2 py-4 bg-emerald-500 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-emerald-200 hover:scale-[1.02] transition-all active:scale-95">
                     <CheckCircle2 size={16} />
                     <span>Apply Changes</span>
                  </button>
               </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

function ElementButton({ icon, label, onClick, color }: { icon: React.ReactNode, label: string, onClick: () => void, color: 'blue' | 'amber' | 'emerald' | 'indigo' | 'rose' | 'slate' }) {
  const colors = {
    blue: 'text-blue-600 border-blue-100 hover:bg-blue-50',
    amber: 'text-amber-600 border-amber-100 hover:bg-amber-50',
    emerald: 'text-emerald-600 border-emerald-100 hover:bg-emerald-50',
    indigo: 'text-indigo-600 border-indigo-100 hover:bg-indigo-50',
    rose: 'text-rose-600 border-rose-100 hover:bg-rose-50',
    slate: 'text-slate-600 border-slate-100 hover:bg-slate-50',
  };

  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-3 p-6 rounded-3xl border-2 transition-all duration-300 transform active:scale-95 ${colors[color]} font-black`}
    >
      <div className="p-3 bg-white shadow-sm rounded-xl">
        {icon}
      </div>
      <span className="text-[10px] uppercase tracking-widest leading-none">{label}</span>
    </button>
  );
}

function PropertyField({ label, children }: { label: string, children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 px-1">{label}</label>
      {children}
    </div>
  );
}
