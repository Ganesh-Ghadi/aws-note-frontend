import React, { useState, useRef } from 'react';
import { UploadCloud, File, X, AlertCircle } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  selectedFile?: File | null;
  existingFileUrl?: string;
  accept?: string;
  maxSizeMB?: number;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onFileSelect,
  selectedFile,
  existingFileUrl,
  accept = 'application/pdf,image/jpeg,image/jpg,image/png',
  maxSizeMB = 20,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const validateAndSetFile = (file: File) => {
    setError(null);
    const sizeMB = file.size / (1024 * 1024);
    if (sizeMB > maxSizeMB) {
      setError(`File size exceeds ${maxSizeMB}MB limit.`);
      return;
    }
    
    // Basic type check
    const acceptedTypes = accept.split(',').map(t => t.trim());
    if (acceptedTypes.length > 0 && !acceptedTypes.includes(file.type)) {
      setError(`File type not supported.`);
      return;
    }

    onFileSelect(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const handleRemove = () => {
    setError(null);
    onFileSelect(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      <div
        className={`relative border-2 border-dashed rounded-xl p-6 transition-all duration-200 ease-in-out flex flex-col items-center justify-center gap-3 text-center
          ${dragActive ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-200 hover:border-slate-300 bg-slate-50'}
          ${(selectedFile || existingFileUrl) && !error ? 'hidden' : 'block'}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleChange}
          accept={accept}
        />
        <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center border border-slate-100">
          <UploadCloud className="w-6 h-6 text-indigo-500" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-700">
            Click to upload <span className="text-slate-500 font-normal">or drag and drop</span>
          </p>
          <p className="text-xs text-slate-500 mt-1">
            PDF, JPG, PNG (max {maxSizeMB}MB)
          </p>
        </div>
      </div>

      {error && (
        <div className="mt-3 flex items-center gap-2 text-rose-500 text-sm">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}

      {(selectedFile || existingFileUrl) && !error && (
        <div className="mt-2 p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between group shadow-sm transition-all hover:border-slate-300">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center shrink-0 text-indigo-600">
              <File className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-700 truncate">
                {selectedFile ? selectedFile.name : 'Existing Attachment'}
              </p>
              <p className="text-xs text-slate-500">
                {selectedFile ? `${(selectedFile.size / 1024 / 1024).toFixed(2)} MB` : 'Secure CloudFront File'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors shrink-0"
            title="Remove attachment"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
