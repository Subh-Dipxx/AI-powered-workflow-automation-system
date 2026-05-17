import { useState } from 'react';
import api from '../api/axios.js';
import useToast from '../hooks/useToast.js';
import FileDropzone from '../components/FileDropzone.jsx';
import Loader from '../components/Loader.jsx';

const UploadDocuments = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const { push } = useToast();

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      await api.post('/documents/upload', formData);
      push('success', 'Document uploaded');
      setFile(null);
    } catch (error) {
      push('error', error.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="card p-6 space-y-4">
        <h2 className="text-lg font-semibold">Upload new document</h2>
        <FileDropzone
          accept="image/*,application/pdf"
          onFileSelect={(selected) => setFile(selected)}
        />
        {file && (
          <div className="flex items-center justify-between text-sm">
            <span>{file.name}</span>
            <button type="button" className="text-xs text-rose-500" onClick={() => setFile(null)}>
              Remove
            </button>
          </div>
        )}
        {file && (
          <div className="rounded-xl border border-ink/10 bg-white/60 p-4">
            {file.type.includes('image') ? (
              <img
                src={URL.createObjectURL(file)}
                alt="Preview"
                className="max-h-64 w-full object-contain"
              />
            ) : (
              <p className="text-xs text-ink/60">PDF uploaded. Preview available after OCR.</p>
            )}
          </div>
        )}
        <button
          type="button"
          disabled={!file || uploading}
          className="px-5 py-3 rounded-xl bg-ink text-white text-sm font-semibold"
          onClick={handleUpload}
        >
          {uploading ? 'Uploading...' : 'Upload document'}
        </button>
        {uploading && <Loader message="Uploading and queuing for OCR" />}
      </div>
    </div>
  );
};

export default UploadDocuments;
