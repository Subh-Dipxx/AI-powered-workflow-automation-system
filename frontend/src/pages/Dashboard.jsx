import { useEffect, useState } from 'react';
import api from '../api/axios.js';
import StatCard from '../components/StatCard.jsx';
import ChartCard from '../components/ChartCard.jsx';
import Loader from '../components/Loader.jsx';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await api.get('/dashboard/stats');
        setStats(response.data);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader message="Loading dashboard" />;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Total uploads" value={stats.totals.totalUploads} />
        <StatCard label="Processed" value={stats.totals.totalProcessed} />
        <StatCard label="Validation failures" value={stats.totals.validationFailures} />
        <StatCard label="Total qty" value={stats.totals.totalQuantity} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Daily uploads">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={stats.dailyUploads}>
              <defs>
                <linearGradient id="uploadFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="total" stroke="#0ea5e9" fill="url(#uploadFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Shift production">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.shiftSummary}>
              <XAxis dataKey="shift" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total" fill="#f97316" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
};

export default Dashboard;
