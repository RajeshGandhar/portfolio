"use client";

import { useState, useEffect, useCallback } from "react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ToastContainer, useToast } from "@/components/admin/toast";
import { ConfirmModal } from "@/components/admin/confirm-modal";
import { Mail, Building2, Clock, Trash2, Check } from "lucide-react";

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  company: string | null;
  message: string;
  status: "UNREAD" | "READ" | "REPLIED" | "ARCHIVED";
  createdAt: string;
}

const STATUS_COLORS: Record<string, string> = {
  UNREAD: "bg-[rgba(168,255,62,0.12)] text-[#a8ff3e] border-[rgba(168,255,62,0.3)]",
  READ: "bg-[rgba(255,255,255,0.04)] text-[#8b95a1] border-[rgba(255,255,255,0.08)]",
  REPLIED: "bg-[rgba(96,165,250,0.12)] text-[#60a5fa] border-[rgba(96,165,250,0.3)]",
  ARCHIVED: "bg-[rgba(239,68,68,0.08)] text-[#ef4444] border-[rgba(239,68,68,0.2)]",
};

const STATUS_FILTERS = ["ALL", "UNREAD", "READ", "REPLIED", "ARCHIVED"];
const NEXT_STATUS: Record<string, "READ" | "REPLIED" | "ARCHIVED"> = {
  UNREAD: "READ",
  READ: "REPLIED",
  REPLIED: "ARCHIVED",
};

export default function AdminContactsPage() {
  const { toasts, addToast, dismiss } = useToast();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [archiveTarget, setArchiveTarget] = useState<ContactMessage | null>(null);
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  const fetchMessages = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = statusFilter !== "ALL" ? `?status=${statusFilter}` : "";
      const res = await fetch(`/api/v1/admin/contacts${params}`);
      if (!res.ok) throw new Error("Failed");
      const json = await res.json();
      setMessages(json.data || []);
    } catch {
      addToast("Failed to load messages. Is the database connected?", "error");
    } finally {
      setIsLoading(false);
    }
  }, [addToast, statusFilter]);

  useEffect(() => { fetchMessages(); }, [fetchMessages]);

  const updateStatus = async (msg: ContactMessage, newStatus: "READ" | "REPLIED" | "ARCHIVED") => {
    setIsUpdating(msg.id);
    try {
      const res = await fetch(`/api/v1/admin/contacts/${msg.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error("Failed");
      addToast(`Marked as ${newStatus.toLowerCase()}.`);
      fetchMessages();
    } catch {
      addToast("Failed to update status.", "error");
    } finally {
      setIsUpdating(null);
    }
  };

  const handleArchive = async () => {
    if (!archiveTarget) return;
    await updateStatus(archiveTarget, "ARCHIVED");
    setArchiveTarget(null);
  };

  const toggleExpand = (id: string, msg: ContactMessage) => {
    setExpanded(expanded === id ? null : id);
    if (expanded !== id && msg.status === "UNREAD") {
      updateStatus(msg, "READ");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <AdminPageHeader
        title="Contacts"
        description="Messages from your contact form."
      />

      {/* Filter tabs */}
      <div className="flex gap-1 mb-4 p-1 bg-[rgba(255,255,255,0.03)] rounded-xl w-fit">
        {STATUS_FILTERS.map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              statusFilter === s
                ? "bg-[rgba(168,255,62,0.12)] text-[#a8ff3e]"
                : "text-[#4a5568] hover:text-[#8b95a1]"
            }`}
          >
            {s.charAt(0) + s.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-[rgba(255,255,255,0.02)] rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : messages.length === 0 ? (
        <div className="text-center py-16 text-[#4a5568]">
          <Mail size={32} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">No messages here.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`glass rounded-2xl overflow-hidden transition-all ${
                msg.status === "UNREAD" ? "border border-[rgba(168,255,62,0.15)]" : ""
              }`}
            >
              {/* Header row */}
              <button
                onClick={() => toggleExpand(msg.id, msg)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[rgba(255,255,255,0.02)] transition-colors text-left"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-sm font-medium ${msg.status === "UNREAD" ? "text-[#f0f4f8]" : "text-[#8b95a1]"}`}>
                      {msg.name}
                    </span>
                    <span className={`text-[10px] font-mono border rounded px-1.5 py-0.5 ${STATUS_COLORS[msg.status]}`}>
                      {msg.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#4a5568]">
                    <span className="flex items-center gap-1">
                      <Mail size={10} /> {msg.email}
                    </span>
                    {msg.company && (
                      <span className="flex items-center gap-1 hidden sm:flex">
                        <Building2 size={10} /> {msg.company}
                      </span>
                    )}
                    <span className="flex items-center gap-1 ml-auto">
                      <Clock size={10} />
                      {new Date(msg.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric", month: "short", year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              </button>

              {/* Expanded message */}
              {expanded === msg.id && (
                <div className="px-4 pb-4 border-t border-[rgba(255,255,255,0.04)]">
                  <p className="text-sm text-[#8b95a1] mt-3 leading-relaxed whitespace-pre-wrap">
                    {msg.message}
                  </p>
                  <div className="flex items-center gap-2 mt-4">
                    <a
                      href={`mailto:${msg.email}?subject=Re: Your message`}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[rgba(168,255,62,0.08)] text-[#a8ff3e] border border-[rgba(168,255,62,0.2)] hover:bg-[rgba(168,255,62,0.15)] transition-colors"
                    >
                      Reply via Email
                    </a>
                    {NEXT_STATUS[msg.status] && (
                      <button
                        onClick={() => updateStatus(msg, NEXT_STATUS[msg.status])}
                        disabled={isUpdating === msg.id}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[rgba(255,255,255,0.04)] text-[#8b95a1] border border-[rgba(255,255,255,0.08)] hover:text-[#f0f4f8] transition-colors flex items-center gap-1.5"
                      >
                        <Check size={11} /> Mark as {NEXT_STATUS[msg.status].toLowerCase()}
                      </button>
                    )}
                    {msg.status !== "ARCHIVED" && (
                      <button
                        onClick={() => setArchiveTarget(msg)}
                        className="ml-auto p-1.5 rounded-lg text-[#4a5568] hover:text-[#ef4444] hover:bg-[rgba(239,68,68,0.08)] transition-all"
                        aria-label="Archive"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={!!archiveTarget}
        title="Archive message?"
        description={`Archive message from ${archiveTarget?.name}? You can still find it in the Archived filter.`}
        onConfirm={handleArchive}
        onCancel={() => setArchiveTarget(null)}
        isLoading={false}
      />
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
