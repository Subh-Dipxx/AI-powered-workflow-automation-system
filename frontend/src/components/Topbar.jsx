import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import useTheme from '../hooks/useTheme.js';

const Topbar = () => {
  const { logout } = useAuth();
  const { theme, setTheme } = useTheme();

  return (
    <header className="flex items-center justify-between px-6 py-5">
      <div className="md:hidden">
        <Link to="/app" className="font-display text-xl">
          Factory Lens
        </Link>
      </div>
      <div className="flex items-center gap-3 ml-auto">
        <button
          type="button"
          className="px-3 py-2 rounded-full border border-ink/10 dark:border-slate-700 text-xs font-semibold"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
        <button
          type="button"
          className="px-3 py-2 rounded-full bg-ink text-white text-xs font-semibold"
          onClick={logout}
        >
          Sign out
        </button>
      </div>
    </header>
  );
};

export default Topbar;
