import Sidebar from '@/src/components/Sidebar';
import Navbar from '@/src/components/Navbar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-muted/30 flex text-foreground font-sans">
      {/* Sidebar - Desktop */}
      <Sidebar />

      {/* Main Content View */}
      <main className="flex-1 flex flex-col min-h-screen max-w-full overflow-hidden">
        {/* Top Navbar */}
        <Navbar />
        
        {/* Dynamic Page Content */}
        <div className="flex-1 overflow-x-hidden p-6 lg:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}
