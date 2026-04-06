import { Calendar as CalendarIcon, Plus, Filter, Search, MapPin, Users as UsersIcon, Clock, ChevronRight } from 'lucide-react';

const demoEvents = [
  {
    id: 1,
    title: "Global Workers Conference 2024",
    date: "Oct 24 - 26, 2024",
    time: "09:00 AM",
    location: "Main Auditorium / Zoom",
    attendees: 1250,
    status: "Upcoming",
    type: "Conference",
    image: "https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Youth Night: Radical Praise",
    date: "Nov 02, 2024",
    time: "06:00 PM",
    location: "Youth Center",
    attendees: 450,
    status: "Planning",
    type: "Service",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Leadership Retreat",
    date: "Dec 15, 2024",
    time: "08:00 AM",
    location: "Greenwood Resort",
    attendees: 85,
    status: "Upcoming",
    type: "Retreat",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=2670&auto=format&fit=crop"
  }
];

export default function AdminEventsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Events Management</h1>
          <p className="text-muted-foreground mt-1 text-sm">Schedule and manage church-wide events, services, and special programs.</p>
        </div>
        
        <button className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/30">
          <Plus size={20} />
          <span>Create New Event</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <EventStatCard label="Live Events" value="12" color="bg-blue-500" trend="+2 this month" />
        <EventStatCard label="Total Attendance" value="2.4k" color="bg-emerald-500" trend="+15% vs last year" />
        <EventStatCard label="Pending Requests" value="08" color="bg-amber-500" trend="Action required" />
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
           <h2 className="text-xl font-bold text-slate-800">Scheduled Activities</h2>
           <div className="flex items-center gap-3">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Filter events..." 
                  className="pl-9 pr-4 py-2 bg-muted/50 border border-border rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none w-64"
                />
              </div>
              <button className="p-2.5 bg-background border border-border rounded-xl hover:bg-muted transition-all">
                <Filter size={18} />
              </button>
           </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {demoEvents.map((event) => (
            <div key={event.id} className="group bg-card border border-border rounded-[2rem] overflow-hidden flex flex-col md:flex-row hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 border-b-4 border-b-primary/10">
              <div className="md:w-48 h-48 md:h-auto relative overflow-hidden shrink-0">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/20 ${
                    event.status === 'Upcoming' ? 'bg-emerald-500/80 text-white' : 'bg-amber-500/80 text-white'
                  }`}>
                    {event.status}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{event.type}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors line-clamp-1">{event.title}</h3>
                  
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <CalendarIcon size={14} className="text-primary" />
                      <span className="text-xs font-medium">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock size={14} className="text-primary" />
                      <span className="text-xs font-medium">{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground col-span-2">
                      <MapPin size={14} className="text-primary" />
                      <span className="text-xs font-medium truncate">{event.location}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-6 h-6 rounded-full border-2 border-card bg-muted flex items-center justify-center text-[8px] font-bold">
                           {String.fromCharCode(64 + i)}
                        </div>
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">+{event.attendees} Registered</span>
                  </div>
                  <button className="p-2 rounded-full bg-primary/5 text-primary hover:bg-primary hover:text-white transition-all">
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EventStatCard({ label, value, color, trend }: { label: string, value: string, color: string, trend: string }) {
  return (
    <div className="bg-card border border-border p-6 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">{label}</p>
        <div className={`p-2 rounded-xl scale-75 ${color} bg-opacity-10 text-${color.split('-')[1]}-600`}>
          <CalendarIcon size={20} />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <h3 className="text-3xl font-black text-slate-900">{value}</h3>
        <p className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">{trend}</p>
      </div>
      <div className="mt-4 h-1.5 w-full bg-muted rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: '65%' }} />
      </div>
    </div>
  );
}
