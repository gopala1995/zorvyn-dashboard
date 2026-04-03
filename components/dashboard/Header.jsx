
import { Bell, User } from 'lucide-react';

export default function Header({ role, setRole }) {
  return (
    <header className="bg-card border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
          <p className="text-sm text-muted-foreground">Welcome back! Here&apos;s your financial overview.</p>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="px-4 py-2 rounded-lg bg-secondary text-foreground border border-border hover:bg-secondary/80 transition-colors cursor-pointer"
          >
            <option value="viewer">Viewer Mode</option>
            <option value="admin">Admin Mode</option>
          </select>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors text-foreground">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors text-foreground">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
