import { useEffect, useState } from 'react';
import api from '../api/axios.js';
import ChartCard from '../components/ChartCard.jsx';
import Loader from '../components/Loader.jsx';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Analytics = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const response = await api.get('/dashboard/stats');
      setStats(response.data);
      setLoading(false);
    };
    load();
  }, []);

  if (loading) return <Loader message="Loading analytics" />;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ChartCard title="Machine-wise quantity">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={stats.machineSummary}>
            <XAxis dataKey="machine" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#0f766e" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Shift summary">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={stats.shiftSummary}>
            <XAxis dataKey="shift" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
};

export default Analytics;
