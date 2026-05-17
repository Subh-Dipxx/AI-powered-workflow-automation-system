const ChartCard = ({ title, children }) => {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-sm">{title}</h3>
      </div>
      <div className="h-64">{children}</div>
    </div>
  );
};

export default ChartCard;
