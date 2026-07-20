"use client";
import { parseMultiplePDFs } from "@/lib/pdfParser";
import { useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  Trash2,
  X,
} from "lucide-react";
import { useStudent } from "./StudentProvider";

const MAX_FILES = 10;
const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20 MB

export default function UploadPDF() {
  const inputRef = useRef<HTMLInputElement>(null);

  const { files, setFiles } = useStudent();

  const [dragging, setDragging] = useState(false);

  function handleFiles(fileList: FileList | null) {
    if (!fileList) return;

    const selected = Array.from(fileList);

    const currentFiles = [...files];

    for (const file of selected) {
      if (currentFiles.length >= MAX_FILES) {
        alert(`Maximum ${MAX_FILES} PDFs allowed.`);
        break;
      }

      if (file.type !== "application/pdf") {
        alert(`${file.name} is not a PDF.`);
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        alert(`${file.name} exceeds 20 MB.`);
        continue;
      }

      const exists = currentFiles.some(
        (f) =>
          f.name === file.name &&
          f.size === file.size
      );

      if (!exists) {
        currentFiles.push(file);
      }
    }

    setFiles(currentFiles);
  }

  function removeFile(index: number) {
    setFiles(files.filter((_, i) => i !== index));
  }

  function clearAll() {
    setFiles([]);
  }

  return (
    <div className="rounded-3xl border border-[#24456C] bg-[#0B1F3A] p-6">

      <div className="mb-5 flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold text-white">
            Upload PDFs
          </h2>

          <p className="text-blue-200">
            Upload up to {MAX_FILES} PDFs
          </p>
        </div>

        {files.length > 0 && (
          <button
            onClick={clearAll}
            className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
          >
            <Trash2 size={18} />
            Clear All
          </button>
        )}

      </div>

      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);

          handleFiles(e.dataTransfer.files);
        }}
        className={`cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition ${
          dragging
            ? "border-blue-400 bg-[#16345F]"
            : "border-[#2C4A73] hover:bg-[#102A4C]"
        }`}
      >
        <UploadCloud className="mx-auto mb-4 h-12 w-12 text-blue-300" />

        <h3 className="text-xl font-semibold text-white">
          Drag & Drop PDFs
        </h3>

        <p className="mt-2 text-blue-200">
          or click to browse
        </p>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          multiple
          hidden
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {files.length > 0 && (

        <div className="mt-6">

          <div className="mb-4 text-blue-200">
            {files.length} / {MAX_FILES} PDFs Uploaded
          </div>

          <div className="space-y-3">

            {files.map((file, index) => (

              <div
                key={index}
                className="flex items-center justify-between rounded-xl border border-[#2C4A73] bg-[#102A4C] p-4"
              >

                <div className="flex items-center gap-4">

                  <FileText className="h-8 w-8 text-red-400" />

                  <div>

                    <p className="font-medium text-white">
                      {file.name}
                    </p>

                    <p className="text-sm text-blue-200">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>

                  </div>

                </div>

                <button
                  onClick={() => removeFile(index)}
                  className="rounded-lg p-2 text-red-400 hover:bg-red-500/20"
                >
                  <X size={20} />
                </button>

              </div>

            ))}

          </div>

        </div>

      )}

    </div>
  );
}