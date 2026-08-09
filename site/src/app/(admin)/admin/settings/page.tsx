"use client";

import { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ToastContainer, useToast } from "@/components/admin/toast";
import { Button } from "@/components/ui/button";
import { FormField, inputClass } from "@/components/admin/form-field";
import { Save } from "lucide-react";

const SETTING_GROUPS = [
  {
    title: "Profile",
    keys: [
      { key: "site_name", label: "Site Name", placeholder: "Rajesh Gandhar" },
      { key: "site_tagline", label: "Tagline", placeholder: "Full Stack Commerce Engineer" },
      { key: "site_email", label: "Contact Email", placeholder: "hello@rajeshgandhar.dev" },
      { key: "site_location", label: "Location", placeholder: "India" },
    ],
  },
  {
    title: "Social Links",
    keys: [
      { key: "social_github", label: "GitHub URL", placeholder: "https://github.com/RajeshGandhar" },
      { key: "social_linkedin", label: "LinkedIn URL", placeholder: "https://linkedin.com/in/…" },
      { key: "social_twitter", label: "Twitter / X URL", placeholder: "https://x.com/…" },
    ],
  },
  {
    title: "SEO",
    keys: [
      { key: "seo_title", label: "Default Title", placeholder: "Rajesh Gandhar — Full Stack Commerce Engineer" },
      { key: "seo_description", label: "Default Description", placeholder: "Building scalable eCommerce platforms…", textarea: true },
      { key: "seo_og_image", label: "Default OG Image URL", placeholder: "https://…" },
    ],
  },
  {
    title: "Analytics",
    keys: [
      { key: "analytics_gtag", label: "Google Analytics ID", placeholder: "G-XXXXXXXXXX" },
      { key: "analytics_clarity", label: "Microsoft Clarity ID", placeholder: "xxxxxxxxxx" },
    ],
  },
];

export default function AdminSettingsPage() {
  const { toasts, addToast, dismiss } = useToast();
  const [values, setValues] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/v1/admin/settings");
        if (!res.ok) throw new Error("Failed");
        const json = await res.json();
        setValues(json.data || {});
      } catch {
        addToast("Failed to load settings.", "error");
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [addToast]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/v1/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed");
      addToast("Settings saved!");
    } catch (err: unknown) {
      addToast(err instanceof Error ? err.message : "Failed to save settings.", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const set = (key: string, val: string) => setValues((prev) => ({ ...prev, [key]: val }));

  if (isLoading) {
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <div className="h-6 w-40 bg-[rgba(255,255,255,0.04)] rounded animate-pulse mb-8" />
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-40 bg-[rgba(255,255,255,0.02)] rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <AdminPageHeader
        title="Settings"
        description="Configure your site-wide settings."
        actions={
          <Button variant="primary" size="sm" onClick={handleSave} disabled={isSaving}>
            <Save size={14} /> {isSaving ? "Saving…" : "Save All"}
          </Button>
        }
      />

      <div className="space-y-6">
        {SETTING_GROUPS.map((group) => (
          <section key={group.title} className="glass rounded-2xl p-6 space-y-4">
            <h2 className="text-sm font-semibold text-[#f0f4f8]">{group.title}</h2>
            {group.keys.map(({ key, label, placeholder, textarea }) => (
              <FormField key={key} label={label}>
                {textarea ? (
                  <textarea
                    value={values[key] || ""}
                    onChange={(e) => set(key, e.target.value)}
                    placeholder={placeholder}
                    rows={3}
                    className={inputClass + " resize-none"}
                  />
                ) : (
                  <input
                    value={values[key] || ""}
                    onChange={(e) => set(key, e.target.value)}
                    placeholder={placeholder}
                    className={inputClass}
                  />
                )}
              </FormField>
            ))}
          </section>
        ))}
      </div>

      <div className="flex justify-end mt-6 pb-4">
        <Button variant="primary" size="md" onClick={handleSave} disabled={isSaving}>
          <Save size={14} /> {isSaving ? "Saving…" : "Save Settings"}
        </Button>
      </div>

      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
