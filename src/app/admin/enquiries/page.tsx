"use client";

import React, { useState, useEffect } from "react";
import { 
  Search, 
  Eye, 
  Calendar, 
  MapPin, 
  GraduationCap, 
  MessageSquare, 
  Mail, 
  Phone, 
  CheckCircle2, 
  ArrowUpDown,
  Filter,
  X,
  Download
} from "lucide-react";

interface Enquiry {
  id: number;
  studentName: string;
  parentName: string;
  phone: string;
  email: string | null;
  grade: string;
  region: string;
  campus: string;
  message: string | null;
  sourcePage: string;
  status: string;
  createdAt: string;
}

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Load enquiries from the API
  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/enquiries");
      const json = await res.json();
      if (json.success) {
        setEnquiries(json.data);
      }
    } catch (err) {
      console.error("Failed to load enquiries:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  // Handle status update
  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      setUpdatingId(id);
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const json = await res.json();
      if (json.success) {
        // Update local state
        setEnquiries((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
        );
        if (selectedEnquiry && selectedEnquiry.id === id) {
          setSelectedEnquiry((prev) => prev ? { ...prev, status: newStatus } : null);
        }
      } else {
        alert(json.error || "Failed to update status.");
      }
    } catch (err) {
      console.error("Failed to update enquiry status:", err);
      alert("Network error updating status.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Export filtered enquiries as a CSV file
  const exportToCSV = () => {
    const headers = [
      "Student Name",
      "Parent Name",
      "Phone",
      "Email",
      "Grade",
      "Region",
      "Campus",
      "Source Page",
      "Status",
      "Date Enquired"
    ];

    const rows = filteredEnquiries.map((item) => [
      item.studentName,
      item.parentName,
      item.phone,
      item.email || "",
      item.grade,
      item.region,
      item.campus,
      item.sourcePage,
      item.status,
      new Date(item.createdAt).toLocaleDateString()
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row
          .map((val) => {
            const str = String(val).replace(/"/g, '""');
            return `"${str}"`;
          })
          .join(",")
      )
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `achariya_enquiries_${new Date().toISOString().split("T")[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter and search enquiries
  const filteredEnquiries = enquiries.filter((item) => {
    const matchesSearch =
      item.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.parentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.campus.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.grade.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || item.status.toLowerCase() === statusFilter.toLowerCase();

    const itemDate = new Date(item.createdAt).setHours(0, 0, 0, 0);
    const matchesStartDate = !startDate || itemDate >= new Date(startDate).setHours(0, 0, 0, 0);
    const matchesEndDate = !endDate || itemDate <= new Date(endDate).setHours(0, 0, 0, 0);

    return matchesSearch && matchesStatus && matchesStartDate && matchesEndDate;
  });

  const getStatusBadgeColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "interested":
        return "bg-cyan-500/10 border-cyan-500/30 text-cyan-400";
      case "follow up":
        return "bg-amber-500/10 border-amber-500/30 text-amber-400";
      case "admitted":
        return "bg-emerald-500/10 border-emerald-500/30 text-emerald-400";
      case "rejected":
        return "bg-rose-500/10 border-rose-500/30 text-rose-400";
      case "pending":
      default:
        return "bg-zinc-500/10 border-zinc-500/30 text-zinc-400";
    }
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-heading font-black text-white uppercase tracking-wider">
            Admission Enquiries
          </h1>
          <p className="text-xs text-white/50 mt-1 leading-relaxed">
            Monitor, view, and update states of student registration queries submitted across all campus landing pages.
          </p>
        </div>
        <button
          onClick={fetchEnquiries}
          className="px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs uppercase tracking-wider font-bold border border-white/10 transition-all cursor-pointer"
        >
          Refresh Feed
        </button>
      </div>

      {/* Filters and Search Bar */}
      <div className="bg-[#151515] border border-white/5 rounded-3xl p-6 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search by student name, parent name, campus, or class..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1b222d] border border-white/5 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand-yellow transition-all"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Status Filter */}
            <div className="flex items-center gap-2.5 bg-[#1b222d] border border-white/5 rounded-2xl px-4 py-2">
              <Filter className="w-3.5 h-3.5 text-white/40" />
              <span className="text-[10px] font-bold text-white/50 uppercase tracking-wider">Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent text-xs text-white font-bold focus:outline-none cursor-pointer"
              >
                <option className="bg-[#151515]" value="all">All Enquiries</option>
                <option className="bg-[#151515]" value="pending">Pending</option>
                <option className="bg-[#151515]" value="interested">Interested</option>
                <option className="bg-[#151515]" value="follow up">Follow up</option>
                <option className="bg-[#151515]" value="admitted">Admitted</option>
                <option className="bg-[#151515]" value="rejected">Rejected</option>
              </select>
            </div>

            {/* Export CSV button */}
            <button
              onClick={exportToCSV}
              disabled={filteredEnquiries.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-yellow hover:bg-brand-gold text-brand-dark rounded-2xl text-xs uppercase tracking-wider font-black transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Date Filter Row */}
        <div className="flex flex-wrap items-center gap-4 border-t border-white/5 pt-4 text-xs font-semibold text-white/70">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-white/40">From Date:</span>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="bg-[#1b222d] border border-white/5 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-brand-yellow text-xs"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-white/40">To Date:</span>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="bg-[#1b222d] border border-white/5 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-brand-yellow text-xs"
            />
          </div>

          {(startDate || endDate) && (
            <button
              onClick={() => {
                setStartDate("");
                setEndDate("");
              }}
              className="text-[10px] text-brand-red hover:underline uppercase tracking-wider font-black"
            >
              Clear dates
            </button>
          )}
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-[#151515] border border-white/5 rounded-3xl overflow-hidden shadow-xl">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-yellow"></div>
          </div>
        ) : filteredEnquiries.length === 0 ? (
          <div className="p-16 text-center text-white/30 text-xs italic">
            No admission enquiries match the selected filters or search parameters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="bg-white/2 border-b border-white/5 text-white/40 font-black uppercase tracking-wider text-[10px]">
                  <th className="px-6 py-4">Student Name</th>
                  <th className="px-6 py-4">Parent Name</th>
                  <th className="px-6 py-4">Enquired From</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Requested Campus</th>
                  <th className="px-6 py-4 text-center">Status Update</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {filteredEnquiries.map((item) => (
                  <tr 
                    key={item.id} 
                    className="hover:bg-white/2 transition-colors duration-150 cursor-pointer"
                    onClick={() => setSelectedEnquiry(item)}
                  >
                    <td className="px-6 py-4 font-bold text-white">{item.studentName}</td>
                    <td className="px-6 py-4 font-semibold">{item.parentName}</td>
                    <td className="px-6 py-4 font-mono text-[10px] text-white/50">{item.sourcePage}</td>
                    <td className="px-6 py-4">
                      {new Date(item.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric"
                      })}
                    </td>
                    <td className="px-6 py-4 font-semibold text-brand-yellow">{item.campus}</td>
                    <td 
                      className="px-6 py-4 text-center"
                      onClick={(e) => e.stopPropagation()} // Stop modal from triggering
                    >
                      <select
                        value={item.status}
                        onChange={(e) => handleStatusChange(item.id, e.target.value)}
                        disabled={updatingId === item.id}
                        className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold focus:outline-none cursor-pointer shadow-sm transition-all uppercase tracking-wider ${getStatusBadgeColor(
                          item.status
                        )}`}
                      >
                        <option className="bg-[#151515] text-zinc-400" value="Pending">Pending</option>
                        <option className="bg-[#151515] text-cyan-400" value="Interested">Interested</option>
                        <option className="bg-[#151515] text-amber-400" value="Follow up">Follow up</option>
                        <option className="bg-[#151515] text-emerald-400" value="Admitted">Admitted</option>
                        <option className="bg-[#151515] text-rose-400" value="Rejected">Rejected</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setSelectedEnquiry(item)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/5 hover:bg-white/10 text-white border border-white/5 rounded-xl font-bold uppercase tracking-wider transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Full Enquiry Viewer Popup/Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#151515] border border-white/10 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div>
                <h3 className="font-heading font-black text-lg text-white uppercase tracking-wider">
                  Enquiry Details
                </h3>
                <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">
                  Submission ID: #{selectedEnquiry.id}
                </span>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="p-2 hover:bg-white/5 text-white/50 hover:text-white rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6 overflow-y-auto max-h-[70vh]">
              {/* Primary Grid info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/2 border border-white/5 rounded-2xl p-4 space-y-1">
                  <span className="text-[10px] text-white/40 uppercase tracking-widest font-black">Student Name</span>
                  <p className="text-sm font-bold text-white">{selectedEnquiry.studentName}</p>
                </div>
                <div className="bg-white/2 border border-white/5 rounded-2xl p-4 space-y-1">
                  <span className="text-[10px] text-white/40 uppercase tracking-widest font-black">Parent / Guardian Name</span>
                  <p className="text-sm font-bold text-white">{selectedEnquiry.parentName}</p>
                </div>
              </div>

              {/* Contact info grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/2 border border-white/5 rounded-2xl p-4 flex items-center gap-3">
                  <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[9px] text-white/40 uppercase tracking-widest font-bold">Phone Number</span>
                    <p className="text-xs font-mono font-black text-white">{selectedEnquiry.phone}</p>
                  </div>
                </div>

                <div className="bg-white/2 border border-white/5 rounded-2xl p-4 flex items-center gap-3">
                  <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[9px] text-white/40 uppercase tracking-widest font-bold">Email Address</span>
                    <p className="text-xs font-mono font-bold text-white">
                      {selectedEnquiry.email || <span className="italic opacity-40">Not provided</span>}
                    </p>
                  </div>
                </div>
              </div>

              {/* Education & Campus info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/2 border border-white/5 rounded-2xl p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-white/40">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span className="text-[9px] uppercase tracking-widest font-black">Grade</span>
                  </div>
                  <p className="text-xs font-bold text-white">{selectedEnquiry.grade}</p>
                </div>

                <div className="bg-white/2 border border-white/5 rounded-2xl p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-white/40">
                    <MapPin className="w-3.5 h-3.5" />
                    <span className="text-[9px] uppercase tracking-widest font-black">Region</span>
                  </div>
                  <p className="text-xs font-bold text-white">{selectedEnquiry.region}</p>
                </div>

                <div className="bg-white/2 border border-white/5 rounded-2xl p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-brand-yellow">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span className="text-[9px] uppercase tracking-widest font-black text-white/40">Campus</span>
                  </div>
                  <p className="text-xs font-bold text-brand-yellow">{selectedEnquiry.campus}</p>
                </div>
              </div>

              {/* Message section */}
              <div className="bg-white/2 border border-white/5 rounded-2xl p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-white/40">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span className="text-[9px] uppercase tracking-widest font-black">Questions / Message</span>
                </div>
                <p className="text-xs leading-relaxed text-white/90 whitespace-pre-line font-medium bg-[#1c1c1c] border border-white/5 rounded-xl p-3.5">
                  {selectedEnquiry.message || <span className="italic opacity-30">No message attached to this enquiry.</span>}
                </p>
              </div>

              {/* Meta stats */}
              <div className="flex flex-wrap gap-4 justify-between border-t border-white/5 pt-4 text-[10px] text-white/40 font-mono">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  SUBMITTED: {new Date(selectedEnquiry.createdAt).toLocaleString()}
                </span>
                <span>SOURCE: {selectedEnquiry.sourcePage.toUpperCase()}</span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-6 border-t border-white/5 bg-white/2 flex items-center justify-between">
              {/* Status control inside details popup */}
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-white/50 uppercase font-black tracking-wider">Update Status:</span>
                <select
                  value={selectedEnquiry.status}
                  onChange={(e) => handleStatusChange(selectedEnquiry.id, e.target.value)}
                  disabled={updatingId === selectedEnquiry.id}
                  className={`px-3 py-1.5 rounded-xl border text-[10px] font-bold focus:outline-none cursor-pointer uppercase tracking-wider ${getStatusBadgeColor(
                    selectedEnquiry.status
                  )}`}
                >
                  <option className="bg-[#151515] text-zinc-400" value="Pending">Pending</option>
                  <option className="bg-[#151515] text-cyan-400" value="Interested">Interested</option>
                  <option className="bg-[#151515] text-amber-400" value="Follow up">Follow up</option>
                  <option className="bg-[#151515] text-emerald-400" value="Admitted">Admitted</option>
                  <option className="bg-[#151515] text-rose-400" value="Rejected">Rejected</option>
                </select>
              </div>

              <button
                onClick={() => setSelectedEnquiry(null)}
                className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs uppercase tracking-wider font-bold border border-white/10 transition-all cursor-pointer"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
