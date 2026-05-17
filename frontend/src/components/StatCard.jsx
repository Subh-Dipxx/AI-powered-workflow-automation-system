const StatCard = ({ label, value, hint }) => {
  return (
    <div className="card p-5">
      <p className="text-xs uppercase tracking-[0.2em] text-ink/60 dark:text-slate-400">{label}</p>
      <p className="text-3xl font-display font-semibold mt-2">{value}</p>
      {hint && <p className="text-xs text-ink/50 mt-2">{hint}</p>}
    </div>
  );
};

export default StatCard;
