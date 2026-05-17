import { useCallback, useState } from 'react';

const FileDropzone = ({ onFileSelect, accept }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = useCallback(
    (event) => {
      event.preventDefault();
      setIsDragging(false);
      const file = event.dataTransfer.files?.[0];
      if (file) onFileSelect(file);
    },
    [onFileSelect]
  );

  return (
    <div
      className={`border-2 border-dashed rounded-2xl p-8 text-center transition ${
        isDragging ? 'border-accent bg-accent/10' : 'border-ink/10 dark:border-slate-700'
      } relative`}
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <p className="text-sm">Drag and drop a file here, or click to browse.</p>
      <input
        type="file"
        accept={accept}
        className="opacity-0 absolute inset-0 cursor-pointer"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onFileSelect(file);
        }}
      />
    </div>
  );
};

export default FileDropzone;
