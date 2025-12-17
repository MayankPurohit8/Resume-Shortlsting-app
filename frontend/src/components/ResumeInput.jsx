import { useState } from "react";

export default function ResumeInput({ orgname, desg, setFiles, files }) {
  const handleFileUpload = (e) => {
    const uploaded = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...uploaded]);
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full  mx-auto p-4">
      <header className="flex text-xl px-5 gap-5 py-2 items-baseline mb-10">
        <div className="font-bold">{orgname}</div>|
        <div className="text-gray-500">{desg}</div>
      </header>
      <label
        className="flex flex-col items-center justify-center border-2 border-dashed 
        border-gray-400 rounded-xl px-6 py-10 cursor-pointer hover:bg-gray-50 transition"
      >
        <span className="text-lg font-medium text-gray-700">
          Upload Resumes (PDF/DOCX)
        </span>
        <span className="text-sm text-gray-500 mt-1">Click or Drag & Drop</span>

        <input
          type="file"
          multiple
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={handleFileUpload}
        />
      </label>

      <div className="mt-6 space-y-3">
        {files.length === 0 && (
          <p className="text-gray-500 text-sm text-center">
            No files uploaded yet.
          </p>
        )}

        {files.map((file, index) => (
          <div
            key={index}
            className="flex justify-between items-center border rounded-lg px-4 py-2 bg-white shadow-sm"
          >
            <div>
              <p className="font-medium text-gray-800">{file.name}</p>
              <p className="text-xs text-gray-500">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>

            <button
              onClick={() => removeFile(index)}
              className="text-red-600 text-sm font-semibold hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
