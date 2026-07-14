"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Calendar,
  LogOut,
  Menu,
  X,
  User,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Shield,
  Sparkles,
  School,
  MessageSquare,
  BookMarked,
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminRole, setAdminRole] = useState("");
  const [accessiblePages, setAccessiblePages] = useState<string[]>([]);

  useEffect(() => {
    if (pathname === "/admin/login") return;

    async function checkSession() {
      try {
        const res = await fetch("/api/admin/auth/me");
        const json = await res.json();
        if (json.success && json.data) {
          const user = json.data;
          setAdminEmail(user.email);
          setAdminRole(user.role);
          setAccessiblePages(user.accessiblePages || []);

          const isPrimarySuper = ["admin@achariya.org", "admin@achairya.org"].includes(user.email.toLowerCase());
          const isSuperAdmin = isPrimarySuper || user.role === "SUPER_ADMIN";
          const isCampusUser = user.role === "SCHOOL_CAMPUS_ADMIN" || user.role === "SCHOOL_CAMPUS_HEAD";
          
          if (pathname === "/admin/admins" && !isPrimarySuper) {
            router.push("/admin");
            return;
          }

          if (pathname !== "/admin" && pathname !== "/admin/admins") {
            const isSchoolsPath = pathname.startsWith("/admin/schools");
            const hasAccess = isSuperAdmin || 
                              (isSchoolsPath && isCampusUser) ||
                              (user.accessiblePages && user.accessiblePages.some((p: string) => pathname.startsWith(p)));
            if (!hasAccess) {
              router.push("/admin");
            }
          }
        } else {
          router.push("/admin/login");
        }
      } catch (err) {
        console.error("Session verification failed:", err);
      }
    }
    checkSession();
  }, [pathname, router]);

  // Don't wrap login page in layout wrapper
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/admin/auth/me"); // simple logout fetch
      await fetch("/api/admin/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const allNavItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Schools CRUD", href: "/admin/schools", icon: School },
    { label: "Blogs CRUD", href: "/admin/blogs", icon: FileText },
    { label: "Events CRUD", href: "/admin/events", icon: Calendar },
    { label: "Celebrations CRUD", href: "/admin/celebrations", icon: Sparkles },
    { label: "Learning Concepts", href: "/admin/concepts", icon: BookMarked },
    { label: "Enquiries", href: "/admin/enquiries", icon: MessageSquare },
    { label: "Manage Admins", href: "/admin/admins", icon: Shield },
  ];

  const isPrimarySuper = ["admin@achariya.org", "admin@achairya.org"].includes(adminEmail.toLowerCase());
  const isSuperAdmin = isPrimarySuper || adminRole === "SUPER_ADMIN";
  const isCampusUser = adminRole === "SCHOOL_CAMPUS_ADMIN" || adminRole === "SCHOOL_CAMPUS_HEAD";
  const navItems = allNavItems.filter((item) => {
    if (item.href === "/admin") return true;
    if (item.href === "/admin/admins") return isPrimarySuper;
    if (item.href === "/admin/schools") return isSuperAdmin || isCampusUser || accessiblePages.includes(item.href);
    return isSuperAdmin || accessiblePages.includes(item.href);
  });

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#151515] border-r border-white/5 text-white">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
        <Link href="/admin" className="flex items-center gap-3">
          <div className="p-2 bg-brand-red rounded-xl shadow-md">
            <Shield className="w-5 h-5 text-white" />
          </div>
          {!isSidebarCollapsed && (
            <div className="flex flex-col">
              <span className="font-heading font-black text-sm uppercase tracking-wider leading-none text-white">
                ACHARIYA
              </span>
              <span className="text-[9px] uppercase tracking-widest text-brand-yellow font-bold mt-1">
                Admin Panel
              </span>
            </div>
          )}
        </Link>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileSidebarOpen(false)}
              className={`
                flex items-center gap-3 px-4 py-3.5 rounded-2xl font-sans font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer
                ${isActive
                  ? "bg-brand-red text-white shadow-lg shadow-brand-red/10 border-l-4 border-brand-yellow"
                  : "text-white/60 hover:text-white hover:bg-white/5"
                }
              `}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {(!isSidebarCollapsed || isMobileSidebarOpen) && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer Info / Logout */}
      <div className="p-4 border-t border-white/5 space-y-3">
        {(!isSidebarCollapsed || isMobileSidebarOpen) && adminEmail && (
          <div className="flex items-center gap-3 px-3 py-2 bg-white/5 rounded-xl border border-white/5">
            <User className="w-4 h-4 text-brand-gold" />
            <div className="flex flex-col truncate">
              <span className="text-[9px] text-white/40 uppercase tracking-widest font-black leading-none">
                Logged In As
              </span>
              <span className="text-[10px] text-white/80 font-mono mt-1 truncate">
                {adminEmail}
              </span>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-brand-dark hover:bg-brand-red/25 border border-white/10 text-xs font-sans font-black uppercase tracking-widest text-white/80 hover:text-white transition-all cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          {(!isSidebarCollapsed || isMobileSidebarOpen) && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-brand-dark/95 text-white font-sans overflow-x-hidden">
      {/* Desktop Sidebar */}
      <aside
        className={`
          hidden md:block transition-all duration-300 ease-in-out flex-shrink-0
          ${isSidebarCollapsed ? "w-[80px]" : "w-[260px]"}
        `}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Drawer */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          <div className="relative flex flex-col w-[260px] h-full shadow-2xl z-10 animate-slide-in">
            <div className="absolute top-4 right-4 z-20">
              <button
                onClick={() => setIsMobileSidebarOpen(false)}
                className="p-1.5 bg-brand-dark rounded-lg text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Responsive Header */}
        <header className="h-[70px] bg-[#151515] border-b border-white/5 px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Mobile Hamburger menu */}
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="p-2 bg-white/5 border border-white/10 rounded-xl text-white md:hidden hover:bg-white/10 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Collapse toggle (desktop only) */}
            <button
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className="hidden md:flex p-2 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-colors"
            >
              {isSidebarCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>

            <span className="font-heading font-black text-sm uppercase tracking-wider text-white hidden sm:inline-block">
              {pathname === "/admin" && "Dashboard Overview"}
              {pathname === "/admin/blogs" && "Blogs & Content Management"}
              {pathname === "/admin/events" && "Events Scheduling"}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 text-[10px] uppercase font-bold tracking-wider text-white/80 hover:text-white rounded-lg hover:bg-white/10 transition-all"
            >
              Visit Website
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </header>

        {/* Content Section */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
