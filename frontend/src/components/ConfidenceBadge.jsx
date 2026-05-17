const ConfidenceBadge = ({ confidence }) => {
  const percent = Math.round((confidence || 0) * 100);
  const tone = percent < 80 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800';
  return <span className={`badge ${tone}`}>{percent}%</span>;
};

export default ConfidenceBadge;
