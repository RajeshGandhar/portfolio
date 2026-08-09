"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ToastContainer, useToast } from "@/components/admin/toast";
import { ConfirmModal } from "@/components/admin/confirm-modal";
import { Search, Upload, Image as ImageIcon, FileText, Trash2, Copy, Check } from "lucide-react";

interface MediaItem {
  id: string;
  filename: string;
  originalName: string;
  url: string;
  mimeType: string;
  size: number;
  alt: string | null;
  createdAt: string;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export default function AdminMediaPage() {
  const { toasts, addToast, dismiss } = useToast();
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<MediaItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchMedia = useCallback(async (q?: string) => {
    setIsLoading(true);
    try {
      const params = q ? `?search=${encodeURIComponent(q)}` : "";
      const res = await fetch(`/api/v1/admin/media${params}`);
      if (!res.ok) throw new Error("Failed");
      const json = await res.json();
      setMedia(json.data || []);
    } catch {
      addToast("Failed to load media library.", "error");
    } finally {
      setIsLoading(false);
    }
  }, [addToast]);

  useEffect(() => { fetchMedia(); }, [fetchMedia]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchMedia(search);
  };

  const uploadFile = async (file: File) => {
    setIsUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/v1/admin/media", { method: "POST", body: form });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Upload failed");
      if (json.data?.note) {
        addToast(json.data.note, "error");
      } else {
        addToast("File uploaded!");
        fetchMedia();
      }
    } catch (err: unknown) {
      addToast(err instanceof Error ? err.message : "Upload failed.", "error");
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  };

  const copyUrl = async (item: MediaItem) => {
    await navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/v1/admin/media/${deleteTarget.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      addToast("File deleted.");
      setDeleteTarget(null);
      fetchMedia();
    } catch {
      addToast("Failed to delete file.", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const isImage = (mimeType: string) => mimeType.startsWith("image/");

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <AdminPageHeader
        title="Media"
        description="Upload and manage images and files."
      />

      {/* Upload zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`glass rounded-2xl border-2 border-dashed transition-all cursor-pointer mb-6 p-8 text-center ${
          isDragOver
            ? "border-[rgba(168,255,62,0.5)] bg-[rgba(168,255,62,0.04)]"
            : "border-[rgba(255,255,255,0.08)] hover:border-[rgba(168,255,62,0.3)]"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,application/pdf,video/mp4"
          onChange={handleFileChange}
          className="hidden"
        />
        <Upload size={24} className={`mx-auto mb-2 transition-colors ${isDragOver ? "text-[#a8ff3e]" : "text-[#4a5568]"}`} />
        <p className="text-sm text-[#8b95a1]">
          {isUploading ? "Uploading…" : "Drop a file here or click to upload"}
        </p>
        <p className="text-xs text-[#4a5568] mt-1">Images, PDFs, MP4 · Max 10 MB</p>
        <p className="text-xs text-[#f59e0b] mt-2">
          Note: Supabase Storage must be configured to persist uploads.
        </p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4a5568]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by filename…"
            className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl pl-9 pr-3 py-2.5 text-sm text-[#f0f4f8] placeholder:text-[#4a5568] focus:outline-none focus:border-[rgba(168,255,62,0.4)] transition-colors"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2.5 rounded-xl text-sm font-mono bg-[rgba(255,255,255,0.04)] text-[#8b95a1] border border-[rgba(255,255,255,0.08)] hover:text-[#f0f4f8] transition-colors"
        >
          Search
        </button>
      </form>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="aspect-square bg-[rgba(255,255,255,0.02)] rounded-xl animate-pulse" />
          ))}
        </div>
      ) : media.length === 0 ? (
        <div className="text-center py-16 text-[#4a5568]">
          <ImageIcon size={32} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">No media files yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {media.map((item) => (
            <div key={item.id} className="group relative glass rounded-xl overflow-hidden">
              {/* Preview */}
              <div className="aspect-square flex items-center justify-center bg-[rgba(255,255,255,0.02)]">
                {isImage(item.mimeType) && item.url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.url}
                    alt={item.alt || item.originalName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FileText size={24} className="text-[#4a5568]" />
                )}
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[rgba(8,11,15,0.85)] opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2">
                <p className="text-[10px] text-[#8b95a1] text-center truncate w-full">
                  {item.originalName}
                </p>
                <p className="text-[10px] text-[#4a5568]">{formatBytes(item.size)}</p>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => copyUrl(item)}
                    className="p-1.5 rounded-lg bg-[rgba(168,255,62,0.08)] text-[#a8ff3e] hover:bg-[rgba(168,255,62,0.15)] transition-colors"
                    aria-label="Copy URL"
                  >
                    {copiedId === item.id ? <Check size={12} /> : <Copy size={12} />}
                  </button>
                  <button
                    onClick={() => setDeleteTarget(item)}
                    className="p-1.5 rounded-lg bg-[rgba(239,68,68,0.08)] text-[#ef4444] hover:bg-[rgba(239,68,68,0.15)] transition-colors"
                    aria-label="Delete"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Delete file?"
        description={`Permanently delete "${deleteTarget?.originalName}"? Any references to this file will break.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={isDeleting}
      />
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
