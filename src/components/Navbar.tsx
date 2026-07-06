"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";
import logo from "@/assets/images/achariya-logos/Achariya-Logo-01.png";
import { Mail, PhoneCall, ChevronDown, ChevronRight } from "lucide-react";
import { navConfig, NavItem } from "@/data/navConfig";
import Link from "next/link";
import bgRed from "@/assets/images/bg/New-banner-BG.jpg";
import { slugify } from "@/utils/slugify";
// ─────────────────────────────────────────────────────────────────────────────
// Desktop: Recursive flyout submenu
// ─────────────────────────────────────────────────────────────────────────────

interface FlyoutMenuProps {
  items: NavItem[];
  depth?: number;
}

function FlyoutMenu({ items, depth = 0 }: FlyoutMenuProps) {
  const hasAnySubmenus = items.some((item) => item.children && item.children.length > 0);

  return (
    <ul
      role="menu"
      className={`
        w-[260px] bg-white dark:bg-[#1a1a1a]
        border border-brand-dark/8 dark:border-white/8
        shadow-2xl rounded-md py-1.5 scrollbar-thin
        transition-all duration-200 ease-out
        ${hasAnySubmenus ? "overflow-visible" : "max-h-[600px] overflow-y-auto"}
      `}
    >
      {items.map((item, idx) => (
        <FlyoutItem key={`${item.label}-${idx}`} item={item} depth={depth} />
      ))}
    </ul>
  );
}

function FlyoutItem({ item, depth }: { item: NavItem; depth: number }) {
  const [open, setOpen] = useState(false);
  const itemRef = useRef<HTMLLIElement>(null);
  const hasChildren = !!(item.children && item.children.length > 0);

  // Detect viewport overflow and flip submenu to left if needed
  const [flipLeft, setFlipLeft] = useState(false);

  const handleMouseEnter = useCallback(() => {
    if (!hasChildren) return;
    setOpen(true);
    if (itemRef.current) {
      const rect = itemRef.current.getBoundingClientRect();
      const submenuWidth = 260;
      const wouldOverflow = rect.right + submenuWidth > window.innerWidth - 16;
      setFlipLeft(wouldOverflow);
    }
  }, [hasChildren]);

  const handleMouseLeave = useCallback(() => {
    setOpen(false);
  }, []);

  const baseLink =
    "flex items-center justify-between gap-2 w-full px-4 py-2 text-[13px] font-medium font-sans text-brand-dark/75 dark:text-white/75 hover:text-brand-dark dark:hover:text-brand-yellow hover:bg-brand-red/10 dark:hover:bg-white/5 transition-all duration-150 leading-tight";

  // If item is a Category Header
  if (item.isHeader) {
    return (
      <li role="none" className="pt-2 pb-1.5 px-4 select-none border-b border-brand-dark/5 dark:border-white/5 bg-brand-light/10 dark:bg-white/2">
        <span className="block font-heading font-black text-brand-red dark:text-brand-yellow text-[10px] uppercase tracking-wider">
          {item.label}
        </span>
      </li>
    );
  }

  if (!hasChildren) {
    return (
      <li role="none">
        <Link href={item.href ?? "#"} role="menuitem" className={baseLink}>
          <span className="flex-1 truncate">{item.label}</span>
        </Link>
      </li>
    );
  }

  return (
    <li
      ref={itemRef}
      role="none"
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {item.href ? (
        <Link href={item.href} role="menuitem" className={baseLink}>
          <span className="flex-1 truncate text-brand-dark">{item.label}</span>
          <ChevronRight size={13} className="flex-shrink-0 text-brand-light/35 dark:text-white/35" />
        </Link>
      ) : (
        <button role="menuitem" className={`${baseLink} cursor-default`} tabIndex={-1}>
          <span className="flex-1 text-left truncate">{item.label}</span>
          <ChevronRight size={13} className="flex-shrink-0 text-brand-light/35 dark:text-white/35" />
        </button>
      )}

      {/* Nested submenu */}
      <div
        className={`
          absolute top-0 z-[60]
          ${flipLeft ? "right-full pr-1.5" : "left-full pl-1.5"}
          transition-all duration-200 ease-out
          ${open ? "opacity-100 visible translate-x-0" : "opacity-0 invisible"}
        `}
        style={{ pointerEvents: open ? "auto" : "none" }}
      >
        <FlyoutMenu items={item.children!} depth={depth + 1} />
      </div>
    </li>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Desktop: Top-level nav item (link or dropdown trigger)
// ─────────────────────────────────────────────────────────────────────────────

function DesktopNavItem({
  item,
  scrolled,
}: {
  item: NavItem;
  scrolled: boolean;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const hasChildren = !!(item.children && item.children.length > 0);

  const labelCls = `
    relative flex items-center gap-1 py-2 font-sans text-[14px] xl:text-[15px] font-semibold tracking-wide
    transition-colors duration-200 cursor-pointer whitespace-nowrap
    ${scrolled
      ? "text-brand-light hover:text-brand-yellow"
      : "text-brand-light dark:text-brand-light hover:text-brand-yellow dark:hover:text-brand-yellow"
    }
  `;

  const underline = (
    <span
      className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
        scrolled ? "bg-brand-yellow" : "bg-brand-red"
      }`}
    />
  );

  if (!hasChildren) {
    return (
      <Link href={item.href ?? "/"} className={`${labelCls} group`}>
        {item.label}
        {underline}
      </Link>
    );
  }

  return (
    <div
      ref={triggerRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className={labelCls} aria-haspopup="true" aria-expanded={open}>
        {item.label}
        <ChevronDown
          size={13}
          className={`transition-transform duration-250 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* L1 Dropdown */}
      <div
        className={`
          absolute top-full left-0 pt-2 z-50
          transition-all duration-200 origin-top
          ${open ? "opacity-100 visible scale-100 translate-y-0" : "opacity-0 invisible scale-95 -translate-y-1"}
        `}
        style={{ pointerEvents: open ? "auto" : "none" }}
      >
        <FlyoutMenu items={item.children!} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Mobile: Recursive accordion item
// ─────────────────────────────────────────────────────────────────────────────

function MobileAccordionItem({
  item,
  depth = 0,
  onClose,
}: {
  item: NavItem;
  depth?: number;
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);
  const hasChildren = !!(item.children && item.children.length > 0);

  const indent = depth * 12; // px

  if (!hasChildren) {
    return (
      <Link
        href={item.href ?? "#"}
        onClick={onClose}
        style={{ paddingLeft: `${indent + 4}px` }}
        className="block py-2 text-sm font-medium text-white/60 hover:text-brand-yellow transition-colors duration-200"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen((p) => !p)}
        style={{ paddingLeft: `${indent + 4}px` }}
        className={`
          w-full flex justify-between items-center py-2 text-left transition-colors duration-200 focus:outline-none cursor-pointer
          ${depth === 0
            ? "font-sans font-semibold text-base text-white/80 hover:text-brand-yellow"
            : "text-sm font-medium text-white/60 hover:text-brand-yellow"
          }
        `}
      >
        <span>{item.label}</span>
        <ChevronRight
          size={depth === 0 ? 16 : 14}
          className={`flex-shrink-0 transition-transform duration-250 mr-1 ${
            open ? "rotate-90 text-brand-yellow" : "text-white/30"
          }`}
        />
      </button>

      {/* Children accordion */}
      <div
        className={`
          overflow-hidden transition-all duration-300
          ${open ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"}
        `}
        style={{ borderLeft: depth === 0 ? "1px solid rgba(255,255,255,0.12)" : undefined, marginLeft: `${indent + 14}px` }}
      >
        <div className="py-0.5 space-y-0">
          {item.children!
            .filter((child) => child.label !== "Higher Education")
            .map((child) => (
              <MobileAccordionItem
                key={child.label}
                item={child}
                depth={depth + 1}
                onClose={onClose}
              />
            ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Navbar
// ─────────────────────────────────────────────────────────────────────────────

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuItems, setMenuItems] = useState<NavItem[]>(navConfig);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    async function loadSchools() {
      try {
        const res = await fetch("/api/schools");
        const json = await res.json();
        if (json.success && json.data && json.data.length > 0) {
          const schools = json.data;
          const getSchoolsByBoard = (boardName: string) => {
            return schools
              .filter((school: any) => school.board === boardName)
              .map((school: any) => ({
                label: school.shortName,
                href: `/${slugify(school.state)}/${slugify(school.district)}/${slugify(school.shortName)}`,
              }));
          };
          const getSchoolsByType = (type: string) => {
            return schools
              .filter((school: any) => school.type === type)
              .map((school: any) => ({
                label: school.shortName,
                href: `/${slugify(school.state)}/${slugify(school.district)}/${slugify(school.shortName)}`,
              }));
          };
          const newConfig = navConfig.map((item) => {
            if (item.label === "Achariya Schools") {
              return {
                ...item,
                children: [
                  { label: "CBSE Schools", isHeader: true },
                  ...getSchoolsByBoard("CBSE"),
                  { label: "State Board Schools", isHeader: true },
                  ...getSchoolsByBoard("State Board"),
                  { label: "Primary Feeder Centers", isHeader: true },
                  ...getSchoolsByType("FEEDER_CENTER"),
                ],
              };
            }
            return item;
          });
          setMenuItems(newConfig);
        }
      } catch (err) {
        // Fallback
      }
    }
    loadSchools();
  }, []);

  const closeDrawer = useCallback(() => setIsOpen(false), []);

  return (
    <>
      {/* ── Top contact bar ─────────────────────────────────────────────── */}
      <div
        style={{
          backgroundImage: `url(${bgRed.src})`,
          backgroundPosition: "center",
          backgroundSize: "cover"
        }}
        className={`w-full py-2.5 transition-all duration-300 text-brand-light`} 
      > 
        <div className="container mx-auto px-6 flex flex-wrap justify-between md:justify-end items-center gap-y-2 text-xs md:text-sm font-medium">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <PhoneCall size={14} />
              <a
                href="tel:18008906019"
                className="hover:text-brand-yellow hover:underline underline-offset-4 transition duration-200"
              >
                1800 890 6019 (Toll Free)
              </a>
            </div>
            <span className="hidden sm:inline text-white/30">/</span>
            <a
              href="tel:6232396232"
              className="hover:text-brand-yellow hover:underline underline-offset-4 transition duration-200"
            >
              +91 62323 96232
            </a>
          </div>
          <span className="hidden md:inline mx-4 text-white/30">|</span>
          <div className="flex items-center gap-2">
            <Mail size={14} />
            <a
              href="mailto:admissions@achariya.org"
              className="hover:text-brand-yellow hover:underline underline-offset-4 transition duration-200"
            >
              admissions@achariya.org
            </a>
          </div>
        </div>
      </div>

      {/* ── Main navbar ─────────────────────────────────────────────────── */}
      {/* <nav
        aria-label="Main Navigation"
        className={`sticky top-0 z-[40] py-3 transition-all duration-300 backdrop-blur-md ${
          scrolled
            ? "bg-brand-red-dark text-brand-light shadow-lg border-b border-brand-red/10"
            : "bg-white/95 dark:bg-brand-dark/95 md:bg-white/20 md:dark:bg-brand-dark/20 text-brand-light dark:text-brand-light"
        }`}
      > */}
      <nav
        aria-label="Main Navigation"
        style={{
          backgroundImage: `url(${bgRed.src})`,
          backgroundPosition: "center",
          backgroundSize: "cover"
        }}
        className={`sticky top-0 z-[40] border-t border-white/30 text-brand-light py-3 transition-all duration-300`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <Link
            href="/"
            className="hover:scale-105 transition-transform duration-250 flex items-center"
            aria-label="Achariya Home"
          >
            <Image
              src={logo}
              width={68}
              height={68}
              alt="Achariya Logo"
              className="transition-all duration-300"
              priority
            />
          </Link>

          {/* Desktop nav items */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {menuItems.map((item) => (
              <DesktopNavItem key={item.label} item={item} scrolled={scrolled} />
            ))}
          </div>

          {/* Hamburger button (visible on all sizes — opens mobile drawer) */}
          {/* Contact Button for Desktop */}
          <Link
            href="/contact"
            className="hidden lg:inline-flex items-center justify-center bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-sans font-semibold text-sm px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            Contact
          </Link>

          {/* Hamburger button (visible on mobile/tablet — hidden on desktop lg+) */}
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-drawer"
            className={`lg:hidden p-2 rounded-full border transition-all duration-300 focus:outline-none flex items-center justify-center cursor-pointer ${
              scrolled
                ? "border-white/10 text-white hover:bg-white/10"
                : "border-brand-dark/10 dark:border-white/10 text-brand-light dark:text-white hover:bg-brand-dark/10 dark:hover:bg-white/10"
            }`}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* ── Mobile/Tablet drawer ────────────────────────────────────────── */}
      <div
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed inset-0 z-[50] flex justify-end transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          onClick={closeDrawer}
          aria-hidden="true"
        />

        {/* Drawer panel */}
        <div
          className={`relative w-full max-w-[320px] bg-[#0c0c0e] border-l border-white/10 text-white h-full flex flex-col shadow-2xl transition-transform duration-300 z-10 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer header */}
          <div className="flex justify-between items-center px-6 py-5 border-b border-white/10 flex-shrink-0">
            <div className="flex items-center gap-3.5">
              <Image
                src={logo}
                width={48}
                height={48}
                alt="Achariya Logo"
                className="transition-all duration-300"
              />
              <div>
                <h4 className="font-heading font-black text-white text-base uppercase tracking-tight leading-none">
                  ACHARIYA
                </h4>
                <p className="font-mono text-[9px] font-bold text-brand-yellow tracking-widest uppercase mt-1">
                  World Class Education
                </p>
              </div>
            </div>
            <button
              onClick={closeDrawer}
              aria-label="Close menu"
              className="p-2 rounded-full hover:bg-white/10 transition-colors duration-200 text-white/40 hover:text-white focus:outline-none cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Scrollable nav list */}
          <div className="flex-1 overflow-y-auto px-5 py-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-white/30 mb-3">
              Navigation
            </p>
            <nav aria-label="Mobile navigation">
              <div className="space-y-0.5">
                {menuItems
                  .filter((item) => item.label !== "Achariya Schools")
                  .map((item) => (
                    <MobileAccordionItem
                      key={item.label}
                      item={item}
                      depth={0}
                      onClose={closeDrawer}
                    />
                  ))}
              </div>
            </nav>
          </div>

          {/* Drawer footer */}
          <div className="flex-shrink-0 border-t border-white/8 px-6 py-5 space-y-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-white/30">
              Contact
            </p>
            <div className="space-y-2.5 text-xs">
              <a
                href="tel:18008906019"
                className="flex items-center gap-2.5 text-white/55 hover:text-white transition-colors duration-200"
              >
                <PhoneCall size={13} className="text-brand-red flex-shrink-0" />
                <span>1800 890 6019 (Toll Free)</span>
              </a>
              <a
                href="tel:6232396232"
                className="flex items-center gap-2.5 text-white/55 hover:text-white transition-colors duration-200"
              >
                <PhoneCall size={13} className="text-brand-red flex-shrink-0" />
                <span>+91 62323 96232</span>
              </a>
              <a
                href="mailto:admissions@achariya.org"
                className="flex items-center gap-2.5 text-white/55 hover:text-white transition-colors duration-200"
              >
                <Mail size={13} className="text-brand-red flex-shrink-0" />
                <span>admissions@achariya.org</span>
              </a>
            </div>

            {/* Social icons */}
            <div className="flex gap-2.5 pt-1">
              {[
                {
                  href: "https://facebook.com/AchariyaABSMCBSEPondicherry",
                  label: "Facebook",
                  path: "M9 8H7v3h2v9h3v-9h3l.5-3H12V6c0-.88.72-1 1-1h2V2h-3C9.72 2 9 3.22 9 5v3z",
                  filled: true,
                },
                {
                  href: "https://twitter.com/achariyaschools",
                  label: "X/Twitter",
                  path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
                  filled: true,
                },
                {
                  href: "https://youtube.com/c/AchariyaWorldClassEducation",
                  label: "YouTube",
                  path: "M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
                  filled: true,
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-full bg-white/6 hover:bg-brand-red hover:text-white transition-all duration-200 flex items-center justify-center text-white/40"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
