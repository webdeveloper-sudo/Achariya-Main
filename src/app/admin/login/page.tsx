"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, Loader2, Sparkles } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Invalid credentials.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-brand-dark flex items-center justify-center px-4 relative overflow-hidden font-sans">
      {/* Background abstract elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-red/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-magenta/10 blur-[120px] pointer-events-none" />
      
      {/* Login Card */}
      <div className="w-full max-w-md bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl shadow-2xl relative z-10 space-y-8 transition-all hover:border-white/20">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex p-3.5 bg-brand-red/10 text-brand-red rounded-2xl border border-brand-red/20 shadow-inner relative group">
            <Lock className="w-6 h-6 animate-pulse" />
            <span className="absolute -top-1.5 -right-1.5 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-yellow opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-yellow"></span>
            </span>
          </div>
          
          <h1 className="text-2xl font-heading font-black text-white uppercase tracking-wider flex items-center justify-center gap-2">
            ACHARIYA ADMIN
            <Sparkles className="w-4 h-4 text-brand-gold animate-bounce" />
          </h1>
          <p className="text-xs text-white/50 uppercase tracking-widest font-bold font-sans">
            Secure Portal Authorization
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-4 bg-brand-red/15 border border-brand-red/30 rounded-2xl text-xs font-bold text-brand-red text-center tracking-wide animate-shake">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email field */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-white/60 uppercase tracking-widest block pl-1">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                disabled={loading}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@achariya.org"
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-3.5 text-sm focus:outline-none focus:border-brand-red focus:bg-white/10 font-sans text-white placeholder-white/25 transition-all"
              />
              <Mail className="absolute left-4 top-4.5 w-4 h-4 text-white/30" />
            </div>
          </div>

          {/* Password field */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-white/60 uppercase tracking-widest block pl-1">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                disabled={loading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-3.5 text-sm focus:outline-none focus:border-brand-red focus:bg-white/10 font-sans text-white placeholder-white/25 transition-all"
              />
              <Lock className="absolute left-4 top-4.5 w-4 h-4 text-white/30" />
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-brand-red hover:bg-brand-red-dark text-white rounded-2xl font-sans font-black text-xs uppercase tracking-widest shadow-lg hover:shadow-brand-red/20 border border-brand-red-dark transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Verifying Credentials...
              </>
            ) : (
              <>
                Sign In
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </>
            )}
          </button>
        </form>

        {/* Footer info */}
        <div className="text-center">
          <p className="text-[9px] text-white/30 uppercase tracking-widest font-bold">
            Authorized Access Only • IP Logged
          </p>
        </div>

      </div>
    </main>
  );
}
