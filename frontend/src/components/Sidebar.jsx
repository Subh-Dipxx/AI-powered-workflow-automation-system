import { NavLink } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';

const navItems = [
  { label: 'Dashboard', to: '/app' },
  { label: 'Upload', to: '/app/upload' },
  { label: 'History', to: '/app/history' },
  { label: 'Search', to: '/app/search' },
  { label: 'Analytics', to: '/app/analytics' }
];

const Sidebar = () => {
  const { user } = useAuth();
  return (
    <aside className="w-64 bg-white/80 dark:bg-slate-900/80 border-r border-white/40 dark:border-slate-800 px-6 py-8 hidden md:flex flex-col gap-8">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-ink/60 dark:text-slate-400">Ops Digitization</p>
        <h1 className="text-2xl font-bold font-display">Factory Lens</h1>
      </div>
      <nav className="flex flex-col gap-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `rounded-xl px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? 'bg-ink text-white shadow-glow'
                  : 'text-ink/70 dark:text-slate-200 hover:bg-ink/10 dark:hover:bg-slate-800'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto text-xs text-ink/60 dark:text-slate-400">
        Signed in as <span className="font-semibold">{user?.name}</span>
      </div>
    </aside>
  );
};

export default Sidebar;
