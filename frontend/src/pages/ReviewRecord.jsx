import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../api/axios.js';
import Loader from '../components/Loader.jsx';
import ConfidenceBadge from '../components/ConfidenceBadge.jsx';
import ValidationAlert from '../components/ValidationAlert.jsx';
import useToast from '../hooks/useToast.js';

const fieldLabels = {
  date: 'Date',
  shift: 'Shift',
  employeeNumber: 'Employee Number',
  operationCode: 'Operation Code',
  machineNumber: 'Machine Number',
  workOrderNumber: 'Work Order Number',
  quantityProduced: 'Quantity Produced',
  timeTaken: 'Time Taken'
};

const ReviewRecord = () => {
  const { id } = useParams();
  const { register, handleSubmit, reset } = useForm();
  const [data, setData] = useState(null);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const { push } = useToast();

  useEffect(() => {
    const load = async () => {
      try {
        const response = await api.get(`/documents/${id}`);
        setData(response.data);
        const record = response.data.record;
        reset({
          date: record?.date || '',
          shift: record?.shift || '',
          employeeNumber: record?.employeeNumber || '',
          operationCode: record?.operationCode || '',
          machineNumber: record?.machineNumber || '',
          workOrderNumber: record?.workOrderNumber || '',
          quantityProduced: record?.quantityProduced || '',
          timeTaken: record?.timeTaken || ''
        });
        setIssues(record?.validationIssues || []);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, reset]);

  const onSubmit = async (formData) => {
    try {
      const recordId = data?.record?._id;
      if (!recordId) throw new Error('No record to review');
      const response = await api.put(`/records/${recordId}/review`, formData);
      setIssues(response.data.issues || []);
      push('success', 'Record reviewed and saved');
    } catch (error) {
      push('error', error.response?.data?.message || 'Save failed');
    }
  };

  if (loading) return <Loader message="Loading record" />;
  if (!data?.record) {
    return (
      <div className="card p-6">
        <p className="text-sm">No extracted record yet. Run extraction from Upload History.</p>
      </div>
    );
  }

  const fields = data.document.extractedFields || {};

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr,1fr]">
      <div className="card p-6 space-y-4">
        <h2 className="text-lg font-semibold">Document preview</h2>
        <div className="bg-slate-100 rounded-xl h-96 flex items-center justify-center text-sm text-ink/60">
          Preview available in file viewer
        </div>
        <a
          className="text-xs font-semibold text-accent"
          href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/documents/${data.document._id}/file`}
          target="_blank"
          rel="noreferrer"
        >
          Open original file
        </a>
      </div>
      <div className="card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Review extracted fields</h2>
          <span className="badge bg-ink text-white">{data.document.validationStatus}</span>
        </div>
        <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
          {Object.keys(fieldLabels).map((key) => {
            const confidence = fields[key]?.confidence || 0;
            const lowConfidence = confidence < 0.8;
            return (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-xs uppercase tracking-[0.2em] text-ink/50">{fieldLabels[key]}</label>
                <div className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${lowConfidence ? 'border-amber-400 bg-amber-50' : 'border-ink/10'}`}>
                  <input
                    className="flex-1 bg-transparent outline-none text-sm"
                    {...register(key)}
                  />
                  <ConfidenceBadge confidence={confidence} />
                </div>
              </div>
            );
          })}
          <button type="submit" className="w-full rounded-xl bg-ink text-white py-3 font-semibold">
            Save review
          </button>
        </form>
        {issues.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-sm font-semibold">Validation alerts</h3>
            {issues.map((issue, index) => (
              <ValidationAlert key={`${issue.field}-${index}`} issue={issue} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewRecord;
