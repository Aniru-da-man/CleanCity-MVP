import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="night-workspace relative isolate flex h-screen overflow-hidden bg-background text-foreground selection:bg-primary/30">
      <div className="night-backdrop" aria-hidden="true" />
      
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0 z-10 relative">
        <Header />
        <main className="flex-1 overflow-auto pb-20 md:pb-0">
          {children}
        </main>
      </div>
    </div>
  );
}
