
import { BarChart3, Wallet, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <img src="/zorvynfulllogolight.png" alt="Zorvyn Logo" />
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <a
          href="#"
          className="flex items-center gap-3 px-4 py-3 rounded-lg bg-sidebar-accent text-sidebar-accent-foreground font-medium hover:bg-sidebar-accent/90 transition-colors"
        >
          <BarChart3 className="w-5 h-5" />
          Dashboard
        </a>
        <a
          href="#"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/20 transition-colors"
        >
          <Wallet className="w-5 h-5" />
          Active Loan
        </a>
        <a
          href="#"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/20 transition-colors"
        >
          <Settings className="w-5 h-5" />
          Settings
        </a>
      </nav>
      <div className="p-4 border-t border-sidebar-border">
        <p className="text-xs text-sidebar-foreground/60">© 2026 Zorvyn</p>
      </div>
    </aside>
  );
}
