"use client";

import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, Send, MoreVertical, Phone, Video, 
  Smile, Paperclip, ChevronLeft, UserPlus,
  Check, CheckCheck, Circle, User, 
  X, Filter, Settings, Bell, Info, 
  Image as ImageIcon, FileText, Link as LinkIcon,
  ChevronRight, Mic, Hash, Mail, Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Data
const MOCK_CHATS = [
  {
    id: '1',
    user: { 
      name: 'Pastor Tony Elumelu', 
      avatar: 'TE', 
      status: 'online', 
      role: 'Community Head',
      email: 'tony.e@harvesters.com',
      phone: '+234 801 234 5678',
      joined: 'March 2023',
      department: 'Leadership'
    },
    lastMessage: 'The meeting for the new cell group is scheduled for tomorrow.',
    time: '10:45 AM',
    unread: 2
  },
  {
    id: '2',
    user: { 
      name: 'Sarah Johnson', 
      avatar: 'SJ', 
      status: 'offline', 
      role: 'Choir Head',
      email: 'sarah.j@harvesters.com',
      phone: '+234 802 345 6789',
      joined: 'Jan 2024',
      department: 'Worship'
    },
    lastMessage: 'Got the sheet music, thanks!',
    time: '9:30 AM',
    unread: 0
  },
  {
    id: '3',
    user: { 
      name: 'Michael Smith', 
      avatar: 'MS', 
      status: 'online', 
      role: 'Media Lead',
      email: 'michael.s@harvesters.com',
      phone: '+234 803 456 7890',
      joined: 'June 2022',
      department: 'Media'
    },
    lastMessage: 'The stream looks stable now.',
    time: 'Yesterday',
    unread: 0
  }
];

const MOCK_MESSAGES = [
  { id: '1', text: 'Hello Pastor, hope you are doing well?', sender: 'me', time: '10:30 AM' },
  { id: '2', text: 'I am doing great! How can I help you today?', sender: 'them', time: '10:32 AM' },
  { id: '3', text: 'I wanted to confirm the schedule for the new cell group launch.', sender: 'me', time: '10:35 AM' },
  { id: '4', text: 'It should be starting by 5 PM prompt.', sender: 'them', time: '10:45 AM' },
  { id: '5', text: 'The meeting for the new cell group is scheduled for tomorrow.', sender: 'them', time: '10:45 AM' },
];

const ALL_MEMBERS = [
  { id: 'm1', name: 'Pastor Tony Elumelu', role: 'Community Head', avatar: 'TE' },
  { id: 'm2', name: 'Sarah Johnson', role: 'Choir Head', avatar: 'SJ' },
  { id: 'm3', name: 'Michael Smith', role: 'Media Lead', avatar: 'MS' },
  { id: 'm4', name: 'Blessing Udoh', role: 'Small Group Head', avatar: 'BU' },
  { id: 'm5', name: 'David Chen', role: 'Musician', avatar: 'DC' },
  { id: 'm6', name: 'John Okafor', role: 'Technical', avatar: 'JO' },
];

export default function UnifiedChatClient() {
  const [activeChat, setActiveChat] = useState(MOCK_CHATS[0]);
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDetails, setShowDetails] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    const newMessage = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, newMessage]);
    setInputText('');
  };

  const filteredMembers = ALL_MEMBERS.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-40px)] w-full flex bg-card/40 backdrop-blur-3xl border border-border/50 rounded-2xl overflow-hidden shadow-2xl relative">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-linear-to-tr from-primary/5 via-transparent to-indigo-500/5 pointer-events-none" />

      {/* Sidebar - Chat List */}
      <div className="w-full md:w-72 lg:w-[320px] border-r border-border/50 flex flex-col bg-background/20 relative z-10 shrink-0">
        <div className="p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black tracking-tight">Messages</h2>
            <div className="flex items-center gap-1">
               <button className="p-2 hover:bg-muted rounded-xl text-muted-foreground transition-all"><Settings size={20} /></button>
               <button 
                onClick={() => setIsSearching(true)}
                className="p-2 bg-primary text-primary-foreground rounded-xl transition-all shadow-lg shadow-primary/20 hover:scale-105"
              >
                <UserPlus size={20} />
              </button>
            </div>
          </div>
          
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full bg-background/50 border border-border focus:border-primary/50 rounded-2xl pl-10 pr-4 py-3 text-sm transition-all outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-1.5 custom-scrollbar">
          {MOCK_CHATS.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setActiveChat(chat)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 relative group ${
                activeChat.id === chat.id 
                  ? 'bg-primary text-primary-foreground shadow-xl shadow-primary/10' 
                  : 'hover:bg-muted/50'
              }`}
            >
              <div className="relative shrink-0">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg transition-transform group-hover:scale-105 duration-300 ${
                  activeChat.id === chat.id ? 'bg-white/20' : 'bg-linear-to-tr from-primary/10 to-indigo-500/10 text-primary'
                }`}>
                  {chat.user.avatar}
                </div>
                {chat.user.status === 'online' && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-background" />
                )}
              </div>
              
              <div className="flex-1 text-left min-w-0">
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <p className="font-bold truncate text-sm">{chat.user.name}</p>
                  <span className={`text-[10px] whitespace-nowrap opacity-60`}>
                    {chat.time}
                  </span>
                </div>
                <p className={`text-xs truncate opacity-70`}>
                  {chat.lastMessage}
                </p>
              </div>

              {chat.unread > 0 && activeChat.id !== chat.id && (
                <div className="min-w-[20px] h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-black flex items-center justify-center px-1.5">
                  {chat.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Window */}
      <div className="flex-1 flex flex-col bg-background/60 relative z-10">
        {/* Chat Header */}
        <div className="p-5 md:p-6 flex items-center justify-between border-b border-border/50 bg-card/10 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 text-muted-foreground">
              <ChevronLeft size={24} />
            </button>
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-linear-to-tr from-primary to-indigo-500 flex items-center justify-center text-white font-bold text-xl shadow-lg ring-1 ring-white/20">
                {activeChat.user.avatar}
              </div>
              <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background ${
                activeChat.user.status === 'online' ? 'bg-emerald-500' : 'bg-muted-foreground'
              }`} />
            </div>
            <div>
              <h3 className="font-bold text-xl leading-tight">{activeChat.user.name}</h3>
              <div className="flex items-center gap-2 mt-0.5">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                  {activeChat.user.role}
                </p>
                <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                <p className="text-xs text-muted-foreground font-medium">
                  {activeChat.user.status === 'online' ? 'Active now' : 'Seen recently'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1 bg-muted/30 p-1 rounded-xl">
              <button className="p-2.5 rounded-lg text-muted-foreground hover:text-primary transition-all"><Phone size={20} /></button>
              <button className="p-2.5 rounded-lg text-muted-foreground hover:text-primary transition-all"><Video size={20} /></button>
            </div>
            <button 
              onClick={() => setShowDetails(!showDetails)}
              className={`p-2.5 rounded-xl border border-border transition-all ${
                showDetails ? 'bg-primary text-primary-foreground border-primary' : 'bg-background hover:bg-muted text-muted-foreground'
              }`}
            >
              <Info size={20} />
            </button>
          </div>
        </div>

        {/* Message Thread */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth custom-scrollbar bg-[radial-gradient(circle_at_40%_20%,var(--color-primary),transparent_800px)] opacity-95"
        >
          {messages.map((msg, index) => {
            const isMe = msg.sender === 'me';
            
            return (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={msg.id}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`space-y-1.5 max-w-[80%] ${isMe ? 'items-end' : 'items-start'}`}>
                  <div className={`px-6 py-3.5 rounded-[1.8rem] shadow-lg transition-all ${
                    isMe 
                      ? 'bg-primary text-primary-foreground rounded-tr-sm shadow-primary/10' 
                      : 'bg-card border border-border shadow-muted/5 rounded-tl-sm'
                  }`}>
                    <p className="text-[15.5px] leading-relaxed font-medium">{msg.text}</p>
                  </div>
                  <div className="flex items-center gap-2 px-2">
                     <span className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">{msg.time}</span>
                     {isMe && <CheckCheck size={12} className="text-primary" />}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Message Input Area */}
        <div className="p-6 bg-card/20 backdrop-blur-2xl border-t border-border/50">
          <div className="max-w-4xl mx-auto flex items-end gap-3 bg-background/80 border border-border p-2 pr-2.5 rounded-[2rem] focus-within:ring-2 focus-within:ring-primary/20 transition-all shadow-sm">
            <div className="flex items-center">
               <button className="p-2.5 text-muted-foreground hover:text-primary transition-all"><Smile size={22} /></button>
               <button className="p-2.5 text-muted-foreground hover:text-primary transition-all"><Paperclip size={22} /></button>
            </div>
            
            <textarea 
              rows={1}
              placeholder="Type your message..." 
              className="flex-1 bg-transparent border-none outline-none text-base py-3 resize-none max-h-32"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
            />
            
            <button 
              onClick={handleSendMessage}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                inputText.trim() 
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20 active:scale-90 scale-100' 
                  : 'bg-muted text-muted-foreground cursor-not-allowed scale-90'
              }`}
            >
              <Send size={22} className={inputText.trim() ? 'translate-x-0.5' : ''} />
            </button>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Profile Panel */}
      <AnimatePresence>
        {showDetails && (
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 300, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="hidden xl:flex flex-col border-l border-border/50 bg-background/10 backdrop-blur-md z-10 overflow-hidden shrink-0"
          >
            <div className="p-8 space-y-8">
               <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-28 h-28 rounded-3xl bg-linear-to-tr from-primary to-indigo-500 flex items-center justify-center text-4xl text-white font-black shadow-2xl relative">
                     {activeChat.user.avatar}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold tracking-tight">{activeChat.user.name}</h4>
                    <p className="text-primary font-black text-[10px] uppercase tracking-[0.2em] mt-1">{activeChat.user.role}</p>
                  </div>
                  <div className="flex gap-2 w-full pt-2">
                     <button className="flex-1 py-2.5 bg-muted/50 hover:bg-muted text-foreground text-xs font-bold rounded-xl transition-all">Profile</button>
                     <button className="flex-1 py-2.5 bg-muted/50 hover:bg-muted text-foreground text-xs font-bold rounded-xl transition-all">Shared</button>
                  </div>
               </div>

               <div className="space-y-5 pt-4">
                  <DetailItem icon={<Mail size={16}/>} label="Email" value={activeChat.user.email} />
                  <DetailItem icon={<Phone size={16}/>} label="Phone" value={activeChat.user.phone} />
                  <DetailItem icon={<Hash size={16}/>} label="Department" value={activeChat.user.department} />
                  <DetailItem icon={<Calendar size={16}/>} label="Member Since" value={activeChat.user.joined} />
               </div>

               <div className="pt-8 border-t border-border/50">
                  <button className="w-full flex items-center justify-between p-4 bg-muted/30 hover:bg-muted/50 rounded-2xl transition-all group">
                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Privacy & Support</span>
                    <ChevronRight size={16} className="text-muted-foreground group-hover:translate-x-1 transition-transform" />
                  </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Member Search */}
      <AnimatePresence>
        {isSearching && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-xl bg-card border border-border shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] rounded-[2rem] overflow-hidden"
            >
              <div className="p-8 border-b border-border relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 blur-[80px] -z-10" />
                
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-black tracking-tight">New Message</h3>
                    <p className="text-muted-foreground text-sm">Target any member in the directory</p>
                  </div>
                  <button 
                    onClick={() => setIsSearching(false)}
                    className="p-2 hover:bg-muted rounded-xl transition-all"
                  >
                    <X size={24} />
                  </button>
                </div>
                
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                  <input 
                    type="text" 
                    autoFocus
                    placeholder="Search by name or role..." 
                    className="w-full bg-background border border-border focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-2xl pl-12 pr-4 py-4 text-lg outline-none transition-all shadow-inner"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="max-h-[400px] overflow-y-auto p-4 space-y-1 custom-scrollbar">
                {filteredMembers.length > 0 ? (
                  filteredMembers.map((member) => (
                    <button
                      key={member.id}
                      onClick={() => setIsSearching(false)}
                      className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-primary/5 transition-all group"
                    >
                      <div className="w-14 h-14 rounded-[1.2rem] bg-linear-to-tr from-primary/10 to-indigo-500/10 flex items-center justify-center text-primary font-bold text-xl group-hover:scale-105 transition-transform">
                        {member.avatar}
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-bold text-base group-hover:text-primary transition-colors">{member.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 font-medium">{member.role}</p>
                      </div>
                      <Send size={20} className="text-muted-foreground/30 group-hover:text-primary transition-all translate-x-[-10px] group-hover:translate-x-0" />
                    </button>
                  ))
                ) : (
                  <div className="py-20 text-center text-muted-foreground italic">
                    No members match "{searchQuery}"
                  </div>
                )}
              </div>

              <div className="p-6 bg-muted/20 border-t border-border flex items-center justify-end">
                <button 
                  onClick={() => setIsSearching(false)}
                  className="px-6 py-2 bg-background border border-border hover:bg-muted text-sm font-bold rounded-xl transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(var(--color-primary), 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(var(--color-primary), 0.2);
        }
      `}</style>
    </div>
  );
}

function DetailItem({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="space-y-1 px-1">
       <div className="flex items-center gap-2 text-muted-foreground/60 transition-colors">
          {icon}
          <span className="text-[9px] font-black uppercase tracking-[0.2em]">{label}</span>
       </div>
       <p className="text-sm font-bold text-foreground/80 pl-6">{value}</p>
    </div>
  );
}
