"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormData } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Login failed.");
        return;
      }
      router.push("/admin");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080b0f] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="w-8 h-8 rounded-lg bg-[#a8ff3e] flex items-center justify-center text-[#080b0f] font-bold">
            R
          </span>
          <span className="font-semibold text-[#f0f4f8]">Admin</span>
        </div>

        <div className="glass rounded-2xl p-6">
          <h1 className="text-lg font-semibold text-[#f0f4f8] mb-1">Sign in</h1>
          <p className="text-sm text-[#4a5568] mb-6">Admin access only.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-[#8b95a1] uppercase tracking-wide">
                Email
              </label>
              <input
                {...register("email")}
                type="email"
                autoComplete="email"
                className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-2.5 text-sm text-[#f0f4f8] placeholder:text-[#4a5568] focus:outline-none focus:border-[rgba(168,255,62,0.4)] transition-colors"
              />
              {errors.email && (
                <p className="text-xs text-[#ef4444]">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-[#8b95a1] uppercase tracking-wide">
                Password
              </label>
              <input
                {...register("password")}
                type="password"
                autoComplete="current-password"
                className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-2.5 text-sm text-[#f0f4f8] placeholder:text-[#4a5568] focus:outline-none focus:border-[rgba(168,255,62,0.4)] transition-colors"
              />
              {errors.password && (
                <p className="text-xs text-[#ef4444]">{errors.password.message}</p>
              )}
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-[rgba(239,68,68,0.08)] border border-[rgba(239,68,68,0.2)]">
                <p className="text-xs text-[#ef4444]">{error}</p>
              </div>
            )}

            <Button
              variant="primary"
              size="md"
              type="submit"
              className="w-full"
              disabled={loading}
            >
              {loading ? "Signing in…" : "Sign in"}
            </Button>
          </form>
        </div>

        <p className="text-center text-xs text-[#4a5568] mt-4">
          Protected admin area. Unauthorized access prohibited.
        </p>
      </div>
    </div>
  );
}
