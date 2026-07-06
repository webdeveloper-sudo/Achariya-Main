"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FileText, Calendar, Plus, ExternalLink, ArrowRight, ShieldCheck, Sparkles, School } from "lucide-react";

export default function AdminDashboardPage() {
  const [blogsCount, setBlogsCount] = useState(0);
  const [eventsCount, setEventsCount] = useState(0);
  const [celebrationsCount, setCelebrationsCount] = useState(0);
  const [schoolsCount, setSchoolsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const [blogsRes, eventsRes, celebrationsRes, schoolsRes] = await Promise.all([
          fetch("/api/blogs"),
          fetch("/api/events"),
          fetch("/api/celebrations"),
          fetch("/api/schools")
        ]);
        const blogsJson = await blogsRes.json();
        const eventsJson = await eventsRes.json();
        const celebrationsJson = await celebrationsRes.json();
        const schoolsJson = await schoolsRes.json();

        if (blogsJson.success) setBlogsCount(blogsJson.data.length);
        if (eventsJson.success) setEventsCount(eventsJson.data.length);
        if (celebrationsJson.success) setCelebrationsCount(celebrationsJson.data.length);
        if (schoolsJson.success) setSchoolsCount(schoolsJson.data.length);
      } catch (err) {
        console.error("Failed to load statistics:", err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  const stats = [
    {
      label: "Total Registered Schools",
      value: schoolsCount,
      color: "from-brand-yellow to-brand-gold",
      icon: School,
      link: "/admin/schools",
      linkText: "Manage Schools",
    },
    {
      label: "Total Blogs / Articles",
      value: blogsCount,
      color: "from-brand-red to-brand-magenta",
      icon: FileText,
      link: "/admin/blogs",
      linkText: "Manage Articles",
    },
    {
      label: "Total Scheduled Events",
      value: eventsCount,
      color: "from-brand-gold to-brand-magenta",
      icon: Calendar,
      link: "/admin/events",
      linkText: "Manage Events",
    },
    {
      label: "Total Celebrations & Fests",
      value: celebrationsCount,
      color: "from-brand-red to-brand-gold",
      icon: Sparkles,
      link: "/admin/celebrations",
      linkText: "Manage Celebrations",
    },
  ];

  return (
    <div className="space-y-8 font-sans">
      {/* Welcome Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#181d26] to-[#12161e] border border-white/5 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-red/5 to-transparent pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-yellow/10 border border-brand-yellow/30 text-brand-yellow rounded-full text-[10px] uppercase tracking-wider font-black">
            <ShieldCheck className="w-3.5 h-3.5" />
            System Control Panel Online
          </div>
          <h1 className="text-2xl md:text-3xl font-heading font-black text-white uppercase tracking-wider">
            Welcome, Administrator
          </h1>
          <p className="text-xs text-white/50 max-w-xl leading-relaxed">
            Manage your school's educational articles, campuses directory, sporting day updates, and upcoming parent workshops seamlessly.
          </p>
        </div>
        <div className="relative z-10 flex-shrink-0 flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="px-5 py-3 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-xs uppercase tracking-wider font-bold border border-white/10 transition-all flex items-center gap-2 cursor-pointer"
          >
            Public Site
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Loading state / Grid */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-red"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-[#151515] border border-white/5 rounded-3xl p-6 md:p-8 space-y-6 flex flex-col justify-between hover:border-white/10 transition-all shadow-lg relative overflow-hidden group"
              >
                <div className={`absolute top-0 right-0 w-24 h-24 rounded-full bg-gradient-to-br ${stat.color} opacity-10 blur-xl group-hover:opacity-20 transition-all`} />
                <div className="flex justify-between items-start relative z-10">
                  <div className="space-y-1">
                    <span className="text-[10px] text-white/40 uppercase tracking-widest font-black">
                      {stat.label}
                    </span>
                    <h2 className="text-4xl font-heading font-black text-white">
                      {stat.value}
                    </h2>
                  </div>
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-md`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between relative z-10">
                  <Link
                    href={stat.link}
                    className="text-xs uppercase tracking-wider font-black text-brand-yellow hover:text-white flex items-center gap-1.5 transition-colors group-hover:translate-x-1 duration-200"
                  >
                    {stat.linkText}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Quick Actions / Shortcuts */}
      <div className="bg-[#151515] border border-white/5 rounded-3xl p-6 space-y-4">
        <h3 className="font-heading font-black text-xs uppercase tracking-widest text-white/50 border-b border-white/5 pb-3">
          Quick Shortcuts
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/admin/schools?create=true"
            className="flex items-center gap-3 p-4 bg-white/5 border border-white/5 rounded-2xl hover:border-brand-yellow transition-all group cursor-pointer"
          >
            <div className="p-2 bg-brand-yellow/10 text-brand-yellow rounded-xl group-hover:bg-brand-yellow group-hover:text-white transition-colors">
              <Plus className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white/95 uppercase tracking-wider">
                Register Campus
              </span>
              <span className="text-[9px] text-white/40 font-sans mt-0.5">
                Register a new school branch or center.
              </span>
            </div>
          </Link>

          <Link
            href="/admin/blogs?create=true"
            className="flex items-center gap-3 p-4 bg-white/5 border border-white/5 rounded-2xl hover:border-brand-red transition-all group cursor-pointer"
          >
            <div className="p-2 bg-brand-red/10 text-brand-red rounded-xl group-hover:bg-brand-red group-hover:text-white transition-colors">
              <Plus className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white/95 uppercase tracking-wider">
                Create Blog Post
              </span>
              <span className="text-[9px] text-white/40 font-sans mt-0.5">
                Draft a new article or methodology piece.
              </span>
            </div>
          </Link>

          <Link
            href="/admin/events?create=true"
            className="flex items-center gap-3 p-4 bg-white/5 border border-white/5 rounded-2xl hover:border-brand-magenta transition-all group cursor-pointer"
          >
            <div className="p-2 bg-brand-magenta/10 text-brand-magenta rounded-xl group-hover:bg-brand-magenta group-hover:text-white transition-colors">
              <Plus className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white/95 uppercase tracking-wider">
                Schedule Event
              </span>
              <span className="text-[9px] text-white/40 font-sans mt-0.5">
                Add an upcoming expo or sports meet.
              </span>
            </div>
          </Link>

          <Link
            href="/admin/celebrations?create=true"
            className="flex items-center gap-3 p-4 bg-white/5 border border-white/5 rounded-2xl hover:border-brand-yellow transition-all group cursor-pointer"
          >
            <div className="p-2 bg-brand-yellow/10 text-brand-yellow rounded-xl group-hover:bg-brand-yellow group-hover:text-white transition-colors">
              <Plus className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white/95 uppercase tracking-wider">
                Create Celebration
              </span>
              <span className="text-[9px] text-white/40 font-sans mt-0.5">
                Add a new fest or cultural ceremony.
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
