import { useState, useRef } from "react";
import { CloudUpload } from "lucide-react";
import style from "./k.module.css";

export default function UploadBox({ onFilesSelected }) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) {
      onFilesSelected(e.dataTransfer.files);
    }
  };

  return (
    <div
      className={`${style.dropzone} ${isDragging ? style.dragging : ""}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      {/* Hidden native input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg, image/png, image/webp"
        multiple
        hidden
        onChange={(e) => onFilesSelected(e.target.files)}
      />

      {/* Custom styled UI */}
      <CloudUpload className={style.icon} size={42} strokeWidth={2.2} />
      <p className={style.title}>Drag &amp; drop images here</p>
      <p className={style.subtitle}>or click to choose files</p>
      <span className={style.badge}>JPG, PNG, WEBP</span>
    </div>
  );
} 