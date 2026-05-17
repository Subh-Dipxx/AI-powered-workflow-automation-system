import { useEffect, useState } from 'react';
import api from '../api/axios.js';
import Loader from '../components/Loader.jsx';
import Pagination from '../components/Pagination.jsx';

const SearchRecords = () => {
  const [filters, setFilters] = useState({});
  const [data, setData] = useState({ items: [], total: 0, page: 1, limit: 10 });
  const [loading, setLoading] = useState(true);

  const load = async (params = {}) => {
    setLoading(true);
    const response = await api.get('/records/search', { params });
    setData(response.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    load(filters);
  };

  const handleExport = async () => {
    const response = await api.get('/records/export', { responseType: 'blob' });
    const blob = new Blob([response.data], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'records.csv';
    link.click();
    window.URL.revokeObjectURL(url);
  };

  if (loading) return <Loader message="Loading records" />;

  return (
    <div className="space-y-6">
      <form className="card p-6 grid gap-3 md:grid-cols-3" onSubmit={handleSubmit}>
        <input className="rounded-xl border border-ink/10 px-3 py-2 text-sm" placeholder="Work order" onChange={(e) => setFilters({ ...filters, workOrderNumber: e.target.value })} />
        <input className="rounded-xl border border-ink/10 px-3 py-2 text-sm" placeholder="Machine" onChange={(e) => setFilters({ ...filters, machineNumber: e.target.value })} />
        <input className="rounded-xl border border-ink/10 px-3 py-2 text-sm" placeholder="Employee" onChange={(e) => setFilters({ ...filters, employeeNumber: e.target.value })} />
        <input className="rounded-xl border border-ink/10 px-3 py-2 text-sm" placeholder="Shift" onChange={(e) => setFilters({ ...filters, shift: e.target.value })} />
        <input className="rounded-xl border border-ink/10 px-3 py-2 text-sm" type="date" onChange={(e) => setFilters({ ...filters, startDate: e.target.value })} />
        <input className="rounded-xl border border-ink/10 px-3 py-2 text-sm" type="date" onChange={(e) => setFilters({ ...filters, endDate: e.target.value })} />
        <button className="rounded-xl bg-ink text-white py-2 text-sm font-semibold">Search</button>
      </form>
      <div className="card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Results</h2>
          <button className="text-xs font-semibold text-accent" type="button" onClick={handleExport}>
            Export CSV
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink/60">
                <th className="py-2">Work Order</th>
                <th>Machine</th>
                <th>Shift</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((record) => (
                <tr key={record._id} className="border-t border-ink/5">
                  <td className="py-3">{record.workOrderNumber}</td>
                  <td>{record.machineNumber}</td>
                  <td>{record.shift}</td>
                  <td>{record.quantityProduced}</td>
                  <td>
                    <span className={`badge ${record.validationStatus === 'error' ? 'bg-rose-100 text-rose-700' : record.validationStatus === 'warning' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                      {record.validationStatus}
                    </span>
                  </td>
                  <td>
                    {record.document?._id ? (
                      <a className="text-xs font-semibold text-accent" href={`/app/review/${record.document._id}`}>
                        Open
                      </a>
                    ) : (
                      <span className="text-xs text-ink/50">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination
          page={data.page}
          total={data.total}
          limit={data.limit}
          onPageChange={(page) => load({ ...filters, page })}
        />
      </div>
    </div>
  );
};

export default SearchRecords;
