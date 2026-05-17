import { useEffect, useState } from 'react';
import api from '../api/axios.js';
import Loader from '../components/Loader.jsx';
import useToast from '../hooks/useToast.js';
import { Link } from 'react-router-dom';

const UploadHistory = () => {
  const [data, setData] = useState({ items: [], total: 0, page: 1, limit: 10 });
  const [loading, setLoading] = useState(true);
  const { push } = useToast();

  const loadDocuments = async () => {
    try {
      const response = await api.get('/documents');
      setData(response.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const handleExtract = async (id) => {
    try {
      await api.post(`/extract/${id}`);
      push('success', 'Extraction complete');
      await loadDocuments();
    } catch (error) {
      push('error', error.response?.data?.message || 'Extraction failed');
    }
  };

  if (loading) return <Loader message="Loading uploads" />;

  return (
    <div className="card p-6 space-y-4">
      <h2 className="text-lg font-semibold">Upload history</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-ink/60">
              <th className="py-2">File</th>
              <th>Status</th>
              <th>Validation</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((doc) => (
              <tr key={doc._id} className="border-t border-ink/5">
                <td className="py-3">{doc.fileName}</td>
                <td>
                  <span className="badge bg-slate-100 text-slate-700">{doc.status}</span>
                </td>
                <td>
                  <span className={`badge ${doc.validationStatus === 'error' ? 'bg-rose-100 text-rose-700' : doc.validationStatus === 'warning' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-700'}`}>
                    {doc.validationStatus}
                  </span>
                </td>
                <td className="space-x-2">
                  <button
                    type="button"
                    className="text-xs font-semibold text-accent"
                    onClick={() => handleExtract(doc._id)}
                  >
                    Extract
                  </button>
                  {doc.status === 'extracted' || doc.status === 'reviewed' ? (
                    <Link className="text-xs font-semibold text-ink" to={`/app/review/${doc._id}`}>
                      Review
                    </Link>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UploadHistory;
