"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  Loader2,
  Shield,
  Mail,
  Lock,
  CheckCircle,
  AlertTriangle,
  UserCheck,
  ToggleLeft,
  ToggleRight,
  School
} from "lucide-react";
import { allSchoolsData } from "@/data/allSchoolsData";

interface AdminUser {
  id: number;
  email: string;
  role: string;
  accessiblePages: string[];
  authorizedSchools: string[];
}

const ROLES = [
  { value: "DIGITAL_MARKETING_ADMIN", label: "Digital Marketing Admin" },
  { value: "MARKETING_ADMIN", label: "Marketing Admin" },
  { value: "CTO_ADMIN", label: "CTO Admin" },
  { value: "ADMISSION_ADMIN", label: "Admission Admin" },
  { value: "SCHOOL_CAMPUS_ADMIN", label: "School Campus Admin" },
  { value: "SCHOOL_CAMPUS_HEAD", label: "School Campus Head" }
];

const PAGES = [
  { path: "/admin/schools", label: "Schools CRUD" },
  { path: "/admin/blogs", label: "Blogs CRUD" },
  { path: "/admin/events", label: "Events CRUD" },
  { path: "/admin/celebrations", label: "Celebrations CRUD" },
  { path: "/admin/enquiries", label: "Admissions Enquiries" },
  { path: "/admin/concepts", label: "Learning Concepts" }
];

export default function ManageAdminsPage() {
  const router = useRouter();
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<AdminUser | null>(null);

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("SCHOOL_CAMPUS_ADMIN");
  const [selectedPages, setSelectedPages] = useState<string[]>([]);
  const [selectedSchools, setSelectedSchools] = useState<string[]>([]);

  // Errors & Loading
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  // Delete modal state
  const [deleteTarget, setDeleteTarget] = useState<AdminUser | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/admins");
      const json = await res.json();
      if (json.success) {
        setAdmins(json.data);
      } else {
        alert(json.error || "Failed to load admin accounts.");
      }
    } catch (err) {
      console.error("Error loading admin accounts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const handleOpenCreateModal = () => {
    setEditingAdmin(null);
    setEmail("");
    setPassword("");
    setRole("SCHOOL_CAMPUS_ADMIN");
    setSelectedPages([]);
    setSelectedSchools([]);
    setFormError("");
    setFormSuccess("");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (admin: AdminUser) => {
    setEditingAdmin(admin);
    setEmail(admin.email);
    setPassword(""); // Do not show old hashed password
    setRole(admin.role);
    setSelectedPages(admin.accessiblePages || []);
    setSelectedSchools(admin.authorizedSchools || []);
    setFormError("");
    setFormSuccess("");
    setIsModalOpen(true);
  };

  const handleTogglePage = (path: string) => {
    setSelectedPages((prev) =>
      prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path]
    );
  };

  const handleToggleSchool = (code: string) => {
    setSelectedSchools((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (!email || (!editingAdmin && !password)) {
      setFormError("Please fill in all required fields.");
      return;
    }

    const isCampusAdminType = role === "SCHOOL_CAMPUS_ADMIN" || role === "SCHOOL_CAMPUS_HEAD";
    if (isCampusAdminType && selectedSchools.length === 0) {
      setFormError("Respective school selection is required for Campus Admin/Head roles.");
      return;
    }

    setActionLoading(true);

    const payload = {
      email,
      role,
      accessiblePages: selectedPages,
      authorizedSchools: isCampusAdminType ? selectedSchools : ["*"], // * means full access for other roles
      ...(password ? { password } : {})
    };

    try {
      let res;
      if (editingAdmin) {
        res = await fetch(`/api/admin/admins/${editingAdmin.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch("/api/admin/admins", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      }

      const json = await res.json();
      if (json.success) {
        setFormSuccess(
          editingAdmin
            ? "Admin account updated successfully!"
            : "Admin account created successfully!"
        );
        setTimeout(() => {
          setIsModalOpen(false);
          fetchAdmins();
        }, 1200);
      } else {
        setFormError(json.error || "Operation failed.");
      }
    } catch (err) {
      setFormError("Failed to communicate with API.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      const res = await fetch(`/api/admin/admins/${deleteTarget.id}`, {
        method: "DELETE"
      });
      const json = await res.json();
      if (json.success) {
        setDeleteTarget(null);
        fetchAdmins();
      } else {
        alert(json.error || "Failed to delete account.");
      }
    } catch (err) {
      alert("Failed to communicate with API.");
    } finally {
      setDeleteLoading(false);
    }
  };

  // Filtered List
  const filteredAdmins = admins.filter((admin) =>
    admin.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    admin.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="flex-1 bg-[#13161c] text-white p-6 md:p-8 space-y-8 font-sans">
      {/* Header Block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-heading font-black uppercase tracking-wider text-white">
            Manage Admin Users
          </h1>
          <p className="text-xs text-white/50 font-mono uppercase tracking-widest mt-1">
            Super Admin Access Control Dashboard
          </p>
        </div>

        <button
          onClick={handleOpenCreateModal}
          className="px-5 py-3 bg-brand-red hover:bg-brand-red-dark text-white rounded-xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Create Admin
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#171c24] border border-white/5 p-6 rounded-3xl flex items-center gap-4">
          <div className="p-3.5 bg-brand-red/10 rounded-2xl">
            <Shield className="w-6 h-6 text-brand-red" />
          </div>
          <div>
            <h3 className="text-2xl font-black font-mono leading-none">{admins.length}</h3>
            <p className="text-[10px] text-white/40 uppercase tracking-wider font-bold mt-1.5">
              Total Admin Accounts
            </p>
          </div>
        </div>
        <div className="bg-[#171c24] border border-white/5 p-6 rounded-3xl flex items-center gap-4">
          <div className="p-3.5 bg-emerald-500/10 rounded-2xl">
            <UserCheck className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-2xl font-black font-mono leading-none">
              {admins.filter((a) => a.role === "SUPER_ADMIN").length}
            </h3>
            <p className="text-[10px] text-white/40 uppercase tracking-wider font-bold mt-1.5">
              Super Admin Accounts
            </p>
          </div>
        </div>
        <div className="bg-[#171c24] border border-white/5 p-6 rounded-3xl flex items-center gap-4">
          <div className="p-3.5 bg-brand-yellow/10 rounded-2xl">
            <School className="w-6 h-6 text-brand-yellow" />
          </div>
          <div>
            <h3 className="text-2xl font-black font-mono leading-none">
              {admins.filter((a) => a.role.includes("CAMPUS")).length}
            </h3>
            <p className="text-[10px] text-white/40 uppercase tracking-wider font-bold mt-1.5">
              Campus Admins & Heads
            </p>
          </div>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-[#171c24] border border-white/5 rounded-3xl p-5 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-white/40" />
          <input
            type="text"
            placeholder="Search admins by email or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#13161c] border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-colors"
          />
        </div>
      </div>

      {/* Table grid */}
      <div className="bg-[#171c24] border border-white/5 rounded-3xl overflow-hidden">
        {loading ? (
          <div className="p-16 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-8 h-8 text-brand-red animate-spin" />
            <span className="text-xs font-bold uppercase tracking-wider text-white/40">
              Loading admins list...
            </span>
          </div>
        ) : filteredAdmins.length === 0 ? (
          <div className="p-16 text-center text-white/30 text-xs italic">
            No admin accounts match your search query.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-white/2">
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-white/50">
                    Admin User
                  </th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-white/50">
                    Assigned Role
                  </th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-white/50">
                    Page Permissions
                  </th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-white/50">
                    Authorized Campuses
                  </th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-white/50 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredAdmins.map((admin) => {
                  const isPrimarySuper = admin.email === "admin@achariya.org";
                  return (
                    <tr
                      key={admin.id}
                      className="border-b border-white/5 hover:bg-white/1 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-brand-red/10 rounded-full flex items-center justify-center font-bold text-brand-red">
                            {admin.email[0].toUpperCase()}
                          </div>
                          <div>
                            <span className="text-xs font-bold text-white block">{admin.email}</span>
                            {isPrimarySuper && (
                              <span className="text-[8px] bg-brand-red/20 text-brand-red px-1.5 py-0.5 rounded font-black tracking-widest uppercase mt-1 inline-block">
                                Primary Super
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono tracking-wide text-brand-yellow">
                          {admin.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {admin.role === "SUPER_ADMIN" ? (
                          <span className="text-[10px] font-bold text-emerald-400">All Control (Full Access)</span>
                        ) : admin.accessiblePages && admin.accessiblePages.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5 max-w-xs">
                            {admin.accessiblePages.map((p) => (
                              <span
                                key={p}
                                className="px-1.5 py-0.5 bg-white/5 border border-white/10 rounded text-[9px] font-mono text-white/70"
                              >
                                {p.replace("/admin/", "")}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-[10px] text-white/30 italic">None Allocated</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {admin.authorizedSchools && admin.authorizedSchools.includes("*") ? (
                          <span className="text-[10px] text-emerald-400 font-bold">All Campuses</span>
                        ) : admin.authorizedSchools && admin.authorizedSchools.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5 max-w-xs">
                            {admin.authorizedSchools.map((code) => (
                              <span
                                key={code}
                                className="px-1.5 py-0.5 bg-brand-yellow/10 border border-brand-yellow/20 rounded text-[9px] font-mono text-brand-yellow"
                              >
                                {code}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-[10px] text-white/30 italic">No Campuses</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button
                          onClick={() => handleOpenEditModal(admin)}
                          className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all cursor-pointer inline-flex"
                          title="Edit Admin"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        {!isPrimarySuper && (
                          <button
                            onClick={() => setDeleteTarget(admin)}
                            className="p-2 bg-brand-red/10 hover:bg-brand-red text-white rounded-xl transition-all cursor-pointer inline-flex"
                            title="Delete Admin"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Dialog popup for create & edit admin */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs px-4">
          <div className="bg-[#171c24] border border-white/10 w-full max-w-2xl rounded-3xl p-6 space-y-6 shadow-2xl animate-fade-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <h2 className="text-sm font-heading font-black uppercase tracking-wider text-white flex items-center gap-2">
                <Shield className="w-5 h-5 text-brand-red" />
                {editingAdmin ? "Edit Admin Credentials" : "Create New Admin User"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="p-4 bg-brand-red/10 border border-brand-red/20 text-brand-red rounded-xl text-xs font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                {formError}
              </div>
            )}
            {formSuccess && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-bold flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                {formSuccess}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3 w-4 h-4 text-white/30" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@achariya.org"
                      className="w-full bg-[#13161c] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                    Password {editingAdmin ? "(Leave blank to keep current)" : "*"}
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3 w-4 h-4 text-white/30" />
                    <input
                      type="password"
                      required={!editingAdmin}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-[#13161c] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 col-span-1 md:col-span-2">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                    Assign Role *
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-[#13161c] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all cursor-pointer font-sans"
                  >
                    {ROLES.map((r) => (
                      <option key={r.value} value={r.value} className="bg-[#171c24]">
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Access Allocation check boxes */}
              {role !== "SUPER_ADMIN" && (
                <div className="space-y-3">
                  <h4 className="text-[10px] uppercase font-mono tracking-widest text-brand-yellow font-bold border-b border-white/5 pb-1">
                    Access Control Allocations (Pages)
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    {PAGES.map((page) => {
                      const isSelected = selectedPages.includes(page.path);
                      return (
                        <button
                          key={page.path}
                          type="button"
                          onClick={() => handleTogglePage(page.path)}
                          className={`flex items-center justify-between p-3.5 border rounded-2xl transition-all text-xs font-bold text-left cursor-pointer ${
                            isSelected
                              ? "bg-brand-red/10 border-brand-red text-white shadow-inner"
                              : "bg-[#13161c] border-white/5 text-white/60 hover:text-white"
                          }`}
                        >
                          <span>{page.label}</span>
                          {isSelected ? (
                            <ToggleRight className="w-5 h-5 text-brand-red" />
                          ) : (
                            <ToggleLeft className="w-5 h-5 text-white/20" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Campus Allocations */}
              {(role === "SCHOOL_CAMPUS_ADMIN" || role === "SCHOOL_CAMPUS_HEAD") && (
                <div className="space-y-3">
                  <h4 className="text-[10px] uppercase font-mono tracking-widest text-brand-yellow font-bold border-b border-white/5 pb-1 flex items-center gap-1.5">
                    <School className="w-3.5 h-3.5" />
                    Authorized School Campuses *
                  </h4>
                  <p className="text-[9px] text-white/40 italic leading-relaxed">
                    * The admin will strictly only be allowed to view and modify database records of the selected campuses.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[160px] overflow-y-auto p-2 bg-[#13161c] rounded-2xl border border-white/5">
                    {allSchoolsData.map((sch) => {
                      const isChecked = selectedSchools.includes(sch.schoolCode);
                      return (
                        <label
                          key={sch.schoolCode}
                          className="flex items-center gap-3 px-3 py-2 bg-white/2 hover:bg-white/5 rounded-xl text-xs font-medium cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleToggleSchool(sch.schoolCode)}
                            className="accent-brand-red cursor-pointer"
                          />
                          <div className="flex flex-col">
                            <span className="text-[11px] font-bold text-white">{sch.shortName}</span>
                            <span className="text-[9px] text-white/40 font-mono">{sch.schoolCode}</span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-3 border-t border-white/5 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-black uppercase tracking-widest cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="px-6 py-2.5 bg-brand-red hover:bg-brand-red-dark text-white rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {actionLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {editingAdmin ? "Update Admin" : "Create Admin"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs px-4">
          <div className="bg-[#171c24] border border-white/10 w-full max-w-md rounded-3xl p-6 space-y-6 shadow-2xl">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="p-4 bg-brand-red/10 border border-brand-red/25 rounded-full text-brand-red">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-sm font-heading font-black uppercase tracking-wider text-white">
                  Delete Admin Account
                </h3>
                <p className="text-xs text-white/50 font-medium leading-relaxed max-w-sm mt-2">
                  Are you absolutely sure you want to delete the admin account{" "}
                  <span className="text-white font-bold font-mono">{deleteTarget.email}</span>?
                  This action is permanent and cannot be undone.
                </p>
              </div>
            </div>

            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-black uppercase tracking-widest cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleteLoading}
                className="px-5 py-2.5 bg-brand-red hover:bg-brand-red-dark text-white rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {deleteLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Delete Account
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
