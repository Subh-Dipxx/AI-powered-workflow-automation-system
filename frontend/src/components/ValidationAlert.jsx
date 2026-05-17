const ValidationAlert = ({ issue }) => {
  const tone = issue.severity === 'error' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-800';
  return (
    <div className={`px-3 py-2 rounded-lg text-xs font-semibold ${tone}`}>
      {issue.field}: {issue.message}
    </div>
  );
};

export default ValidationAlert;
