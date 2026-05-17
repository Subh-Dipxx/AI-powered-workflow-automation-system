const Loader = ({ message }) => {
  return (
    <div className="flex items-center gap-3 text-sm text-ink/70 dark:text-slate-300">
      <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
      <span>{message || 'Loading...'}</span>
    </div>
  );
};

export default Loader;
