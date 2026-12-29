import { useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  CheckCircle,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";

import { uploadDocument } from "../services/api";

export default function Documents() {
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const inputRef = useRef(null);

  const selectFile = (selectedFile) => {
    setResult(null);
    setError("");

    if (!selectedFile) return;

    if (!selectedFile.name.toLowerCase().endsWith(".pdf")) {
      setError("Only PDF files are supported.");
      return;
    }

    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file || loading) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await uploadDocument(file);
      setResult(data);
      setFile(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">
          Document Management
        </h1>
        <p className="text-gray-500 mt-2">
          Upload PDF documents to your RAG knowledge base.
        </p>
      </div>

      <div className="bg-white border rounded-2xl p-8 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-semibold">
            Upload a document
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Select a PDF or drag and drop it below.
          </p>
        </div>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            selectFile(e.dataTransfer.files[0]);
          }}
          onClick={() => inputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition ${
            dragging
              ? "border-blue-500 bg-blue-50"
              : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,application/pdf"
            className="hidden"
            onChange={(e) => {
              selectFile(e.target.files[0]);
              e.target.value = "";
            }}
          />

          <UploadCloud
            size={42}
            className="mx-auto text-blue-600 mb-4"
          />

          <p className="font-medium">
            Click to browse or drag your PDF here
          </p>

          <p className="text-sm text-gray-400 mt-2">
            PDF files only
          </p>
        </div>

        {file && (
          <div className="mt-5 flex items-center justify-between border rounded-xl p-4">
            <div className="flex items-center gap-3 min-w-0">
              <FileText className="text-blue-600 shrink-0" />
              <div className="min-w-0">
                <p className="font-medium truncate">
                  {file.name}
                </p>
                <p className="text-xs text-gray-500">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>

            <button
              onClick={() => setFile(null)}
              disabled={loading}
              className="text-gray-400 hover:text-red-500"
            >
              <X size={20} />
            </button>
          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={!file || loading}
          className="mt-6 w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-medium py-3 rounded-xl transition"
        >
          {loading ? (
            <>
              <Loader2 size={19} className="animate-spin" />
              Processing document...
            </>
          ) : (
            <>
              <UploadCloud size={19} />
              Upload and Process
            </>
          )}
        </button>

        {error && (
          <div className="mt-5 flex items-center gap-2 text-red-600 bg-red-50 p-4 rounded-xl">
            <AlertCircle size={20} />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {result && (
          <div className="mt-5 flex items-start gap-3 text-green-700 bg-green-50 p-4 rounded-xl">
            <CheckCircle size={21} className="shrink-0" />
            <div>
              <p className="font-semibold">
                Document uploaded successfully!
              </p>
              <p className="text-sm mt-1">
                {result.filename}
              </p>
              <p className="text-sm mt-1">
                {result.chunks_added} chunks added to Pinecone.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}