"use client";

import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  Plus,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  Calendar,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  RefreshCw,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Search,
  Filter,
  LogIn,
  LogOut,
  Layers,
  BookOpen,
  LayoutDashboard,
  FileText,
  PlusCircle,
  X,
  Globe,
  TrendingUp,
  FolderKanban,
  Home,
  Share2,
  BarChart3,
  PieChart,
  Rocket,
  Bell,
  ChevronDown,
  Mail,
  Target,
  Users,
  ShoppingCart,
  DollarSign,
  Zap,
  Star,
} from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import mbsaLogo from "@/app/Logo.png";
import mbsaLogoDark from "@/app/Logo-dark.png";
import mbsaAvatar from "@/app/avatar-mbsa.png";
import { BlogPost, FALLBACK_BLOGS, CATEGORIES, PRESET_COVERS } from "@/lib/fallbackBlogs";
import {
  fetchBlogs,
  deleteBlog,
  loginAdmin,
  getStoredAdminToken,
  removeAdminToken
} from "@/lib/blogApi";
import { SERVICES_DATA } from "@/lib/servicesData";
import { ALL_ANALYTICS_PROOFS } from "@/lib/analyticsData";
import { PROJECTS_DATA_FULL } from "@/lib/projectsData";

type TrafficRange = "7D" | "30D" | "90D" | "1Y";

const TRAFFIC_CHART_DATA: Record<
  TrafficRange,
  { label: string; points: { date: string; value: number; display: string }[] }
> = {
  "7D": {
    label: "Last 7 Days",
    points: [
      { date: "Mon", value: 38, display: "38.2K" },
      { date: "Tue", value: 46, display: "46.0K" },
      { date: "Wed", value: 41, display: "41.4K" },
      { date: "Thu", value: 58, display: "58.1K" },
      { date: "Fri", value: 64, display: "64.8K" },
      { date: "Sat", value: 52, display: "52.3K" },
      { date: "Sun", value: 71, display: "71.5K" },
    ],
  },
  "30D": {
    label: "Last 30 Days",
    points: [
      { date: "Nov 1", value: 34, display: "34.2K" },
      { date: "Nov 7", value: 55, display: "55.0K" },
      { date: "Nov 11", value: 40, display: "40.5K" },
      { date: "Nov 14", value: 57, display: "57.2K" },
      { date: "Nov 17", value: 46, display: "46.1K" },
      { date: "Nov 21", value: 78.5, display: "78.5K" },
      { date: "Nov 25", value: 56, display: "56.4K" },
      { date: "Nov 30", value: 72, display: "72.0K" },
    ],
  },
  "90D": {
    label: "Last 90 Days",
    points: [
      { date: "Sep 1", value: 29, display: "29.0K" },
      { date: "Sep 18", value: 44, display: "44.2K" },
      { date: "Oct 4", value: 51, display: "51.6K" },
      { date: "Oct 20", value: 63, display: "63.8K" },
      { date: "Nov 5", value: 71, display: "71.1K" },
      { date: "Nov 20", value: 86, display: "86.4K" },
      { date: "Nov 30", value: 92, display: "92.3K" },
    ],
  },
  "1Y": {
    label: "Last 1 Year",
    points: [
      { date: "Jan", value: 22, display: "22.4K" },
      { date: "Mar", value: 35, display: "35.1K" },
      { date: "May", value: 49, display: "49.7K" },
      { date: "Jul", value: 58, display: "58.3K" },
      { date: "Sep", value: 74, display: "74.9K" },
      { date: "Nov", value: 89, display: "89.2K" },
      { date: "Dec", value: 96, display: "96.5K" },
    ],
  },
};

const CHANNEL_BREAKDOWN = [
  { name: "Organic Search", pct: 68, color: "#2563EB", dotClass: "bg-[#2563EB]" },
  { name: "Social Media", pct: 18, color: "#8B5CF6", dotClass: "bg-[#8B5CF6]" },
  { name: "Direct", pct: 9, color: "#10B981", dotClass: "bg-[#10B981]" },
  { name: "Referral", pct: 5, color: "#F59E0B", dotClass: "bg-[#F59E0B]" },
];

export default function AdminPage() {
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [checkingAuth, setCheckingAuth] = useState<boolean>(true);
  const [passcodeInput, setPasscodeInput] = useState<string>("");
  const [showPasscode, setShowPasscode] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string>("");
  const [loginLoading, setLoginLoading] = useState<boolean>(false);

  // Active Sidebar Navigation Tab
  const [activeTab, setActiveTab] = useState<
    "overview" | "blogs" | "seo" | "analytics" | "projects" | "reviews" | "create"
  >("overview");
  const [trafficRange, setTrafficRange] = useState<TrafficRange>("30D");
  const [hoveredChartIdx, setHoveredChartIdx] = useState<number>(5);
  const [rangeMenuOpen, setRangeMenuOpen] = useState<boolean>(false);

  // Blogs Data State
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loadingBlogs, setLoadingBlogs] = useState<boolean>(false);

  // Reviews Data State
  const [reviews, setReviews] = useState<
    {
      id: string;
      name: string;
      email: string;
      rating: number;
      description: string;
      approved: boolean;
      createdAt: string;
    }[]
  >([]);
  const [loadingReviews, setLoadingReviews] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [serviceSearch, setServiceSearch] = useState<string>("");

  // Delete Confirmation State
  const [deleteConfirmBlog, setDeleteConfirmBlog] = useState<BlogPost | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  // Toast Feedback State
  const [toastMessage, setToastMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  const showToast = (text: string, type: "success" | "error" = "success") => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Check stored admin token on mount
  useEffect(() => {
    const token = getStoredAdminToken();
    if (token) {
      setIsAuthenticated(true);
    }
    setCheckingAuth(false);
  }, []);

  // Fetch blogs when authenticated
  const loadBlogs = useCallback(async () => {
    setLoadingBlogs(true);
    try {
      const data = await fetchBlogs();
      if (data.blogs && data.blogs.length > 0) {
        setBlogs(data.blogs);
      } else {
        setBlogs(FALLBACK_BLOGS);
      }
    } catch {
      setBlogs(FALLBACK_BLOGS);
    } finally {
      setLoadingBlogs(false);
    }
  }, []);

  const loadReviews = useCallback(async () => {
    const token = getStoredAdminToken();
    if (!token) return;
    setLoadingReviews(true);
    try {
      const reviewsApiUrl = (process.env.NEXT_PUBLIC_REVIEWS_API_URL || "/api/reviews").replace(/\/+$/, "");
      const res = await fetch(`${reviewsApiUrl}?admin=1`, {
        headers: { "x-admin-key": token },
        cache: "no-store",
      });
      const data = await res.json().catch(() => null);
      if (res.ok && Array.isArray(data?.reviews)) {
        setReviews(data.reviews);
      }
    } catch {
      // ignore fetch error
    } finally {
      setLoadingReviews(false);
    }
  }, []);

  const handleToggleReviewApproval = async (id: string, currentApproved: boolean) => {
    const token = getStoredAdminToken();
    if (!token) return;
    try {
      const reviewsApiUrl = (process.env.NEXT_PUBLIC_REVIEWS_API_URL || "/api/reviews").replace(/\/+$/, "");
      const res = await fetch(`${reviewsApiUrl}/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": token,
        },
        body: JSON.stringify({ approved: !currentApproved }),
      });
      if (res.ok) {
        setReviews((prev) =>
          prev.map((r) => (r.id === id ? { ...r, approved: !currentApproved } : r))
        );
        showToast(
          !currentApproved ? "Review approved for Homepage Testimonials." : "Review hidden from Homepage.",
          "success"
        );
      }
    } catch {
      showToast("Could not update review status.", "error");
    }
  };

  const handleDeleteReview = async (id: string) => {
    const token = getStoredAdminToken();
    if (!token) return;
    try {
      const reviewsApiUrl = (process.env.NEXT_PUBLIC_REVIEWS_API_URL || "/api/reviews").replace(/\/+$/, "");
      const res = await fetch(`${reviewsApiUrl}/${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { "x-admin-key": token },
      });
      if (res.ok) {
        setReviews((prev) => prev.filter((r) => r.id !== id));
        showToast("Review deleted.", "success");
      }
    } catch {
      showToast("Could not delete review.", "error");
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadBlogs();
      loadReviews();
    }
  }, [isAuthenticated, loadBlogs, loadReviews]);

  // Ctrl+K shortcut for dashboard global search
  useEffect(() => {
    if (!isAuthenticated) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAuthenticated]);

  const visibleProjects = useMemo(
    () => PROJECTS_DATA_FULL.filter((p) => !p.hidden),
    []
  );

  const activeTraffic = TRAFFIC_CHART_DATA[trafficRange];
  const safeHoveredIdx =
    hoveredChartIdx < activeTraffic.points.length
      ? hoveredChartIdx
      : Math.floor(activeTraffic.points.length / 2);

  // Handle Admin Passcode Login
  const handlePasscodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);

    try {
      const res = await loginAdmin(passcodeInput.trim());
      if (res.success) {
        setIsAuthenticated(true);
        setPasscodeInput("");
        showToast("Admin session unlocked! Dashboard ready.", "success");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Incorrect admin passcode. Access denied.";
      setLoginError(msg);
    } finally {
      setLoginLoading(false);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    removeAdminToken();
    setIsAuthenticated(false);
    showToast("Signed out of Admin Dashboard.", "success");
  };

  // Handle Delete Blog
  const handleConfirmDelete = async () => {
    if (!deleteConfirmBlog) return;
    setIsDeleting(true);

    try {
      const token = getStoredAdminToken();
      await deleteBlog(deleteConfirmBlog._id, token || undefined);
      setBlogs((prev) => prev.filter((b) => b._id !== deleteConfirmBlog._id));
      showToast(`Article "${deleteConfirmBlog.title}" deleted successfully.`, "success");
      setDeleteConfirmBlog(null);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to delete article";
      showToast(msg, "error");
    } finally {
      setIsDeleting(false);
    }
  };

  // Filtered blogs list
  const filteredBlogs = useMemo(() => {
    let result = [...blogs];

    if (selectedCategory !== "All") {
      result = result.filter((b) => b.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.description?.toLowerCase().includes(q) ||
          b.excerpt?.toLowerCase().includes(q) ||
          b.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }

    return result;
  }, [blogs, selectedCategory, searchQuery]);

  // Blog Statistics
  const stats = useMemo(() => {
    const total = blogs.length;
    const featured = blogs.filter((b) => b.featured).length;
    const totalCategories = new Set(blogs.map((b) => b.category)).size;

    // Categories breakdown
    const categoryCounts: Record<string, number> = {};
    blogs.forEach((b) => {
      const cat = b.category || "General";
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
    });

    return { total, featured, totalCategories, categoryCounts };
  }, [blogs]);

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1220] flex items-center justify-center transition-colors duration-500">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 border-2 border-[#2563EB]/30 border-t-[#2563EB] rounded-full animate-spin" />
            <div className="absolute inset-0 rounded-full bg-[#2563EB]/15 blur-md animate-pulse" />
          </div>
          <p className="text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-widest">
            Loading Admin Console...
          </p>
        </div>
      </div>
    );
  }

  /* ============================================================
     VIEW 1: DIGITAL MARKETING ADMIN LOGIN SCREEN
  ============================================================ */
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#EEF5FF] via-[#F8FAFC] to-[#DCEAFF] dark:from-[#060D1C] dark:via-[#0B1220] dark:to-[#0F1E3A] text-stone-900 dark:text-white flex flex-col justify-between relative overflow-hidden font-sans transition-colors duration-500">
        {/* Smooth Left-Side Curved Blue Wave & Soft Ambient Highlights */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <svg
            viewBox="0 0 600 900"
            preserveAspectRatio="none"
            className="absolute left-0 top-0 h-full w-[38%] sm:w-[22%] md:w-[16%] opacity-85 dark:opacity-45"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="adminWaveMain" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#2563EB" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="adminWaveSoft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.25" />
              </linearGradient>
            </defs>
            <path
              d="M0,0 L210,0 C110,190 290,380 230,610 C190,760 285,845 360,900 L0,900 Z"
              fill="url(#adminWaveSoft)"
            />
            <path
              d="M0,0 L110,0 C35,210 190,410 155,650 C130,785 215,855 270,900 L0,900 Z"
              fill="url(#adminWaveMain)"
            />
          </svg>
          <div className="absolute -top-20 right-[-5%] w-[360px] h-[360px] rounded-full bg-[#38BDF8]/15 dark:bg-[#2563EB]/15 blur-[110px]" />
          <div className="absolute -bottom-24 right-[10%] w-[320px] h-[320px] rounded-full bg-[#2563EB]/10 dark:bg-[#3B82F6]/12 blur-[120px]" />
        </div>

        {/* TOP BAR */}
        <header className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 flex items-center justify-between">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 dark:bg-[#111B2E]/90 border border-stone-200/80 dark:border-white/10 backdrop-blur-md text-xs sm:text-sm font-semibold text-stone-700 dark:text-stone-300 hover:text-[#2563EB] dark:hover:text-[#60A5FA] hover:border-[#2563EB]/40 transition-all shadow-xs"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>

          <ThemeToggle />
        </header>

        {/* 2-COLUMN SPLIT: LEFT CONTENT | RIGHT FORM CARD */}
        <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
            {/* LEFT SIDE: Brand Logo + Headline Content */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start"
            >
              {/* Brand Logo Row (Light / Dark Mode Adaptive) */}
              <div className="inline-flex items-center mb-6">
                <Image
                  src={mbsaLogo}
                  alt="MBSA Digital Solutions"
                  sizes="220px"
                  loading="eager"
                  className="service-img-light h-11 sm:h-12 w-auto object-contain"
                />
                <Image
                  src={mbsaLogoDark}
                  alt="MBSA Digital Solutions"
                  sizes="220px"
                  loading="eager"
                  className="service-img-dark h-11 sm:h-12 w-auto object-contain"
                />
              </div>

              {/* Hero Title */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-stone-900 dark:text-white leading-[1.08]">
                Digital Marketing
                <span className="block mt-1 text-[#2563EB] dark:text-[#3B82F6]">
                  Admin Panel
                </span>
              </h1>
              <p className="mt-4 text-sm sm:text-base lg:text-lg font-medium text-stone-600 dark:text-stone-300 max-w-md leading-relaxed">
                Manage, Analyze &amp; Grow Your Digital Presence
              </p>
            </motion.div>

            {/* RIGHT SIDE: Larger White Login Form Card */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
                className="w-full max-w-[480px] lg:max-w-[520px] rounded-2xl sm:rounded-[32px] bg-white dark:bg-[#111B2E] border border-stone-200/80 dark:border-white/10 shadow-[0_24px_70px_rgba(37,99,235,0.14)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.65)] p-5 sm:p-8 md:p-11"
              >
                {/* Card Header */}
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center gap-3 mb-2">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#2563EB]/30 shadow-xs shrink-0">
                      <Image
                        src={mbsaAvatar}
                        alt="MBSA Digital"
                        fill
                        sizes="40px"
                        loading="eager"
                        className="object-cover"
                      />
                    </div>
                    <h2 className="text-2xl sm:text-[28px] font-black tracking-tight text-stone-900 dark:text-white">
                      Login
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
                    Sign in to access your dashboard
                  </p>
                </div>

                {/* Login Form (Passcode Only, Password Suggestions Disabled) */}
                <form onSubmit={handlePasscodeSubmit} autoComplete="off" className="space-y-5">
                  {/* Passcode Input */}
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 dark:text-stone-400 pointer-events-none">
                      <Lock className="w-[18px] h-[18px]" />
                    </div>
                    <input
                      id="admin-passcode-input"
                      name="admin-access-key"
                      type={showPasscode ? "text" : "password"}
                      value={passcodeInput}
                      onChange={(e) => setPasscodeInput(e.target.value)}
                      placeholder="Enter passcode"
                      autoComplete="new-password"
                      data-lpignore="true"
                      data-form-type="other"
                      spellCheck={false}
                      autoFocus
                      required
                      className="w-full pl-11 pr-12 py-3.5 sm:py-4 rounded-2xl bg-stone-50/70 dark:bg-[#0B1220]/80 border border-stone-200 dark:border-white/15 hover:border-[#2563EB]/60 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15 text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-500 text-sm sm:text-[15px] outline-none transition-all duration-200"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasscode(!showPasscode)}
                      aria-label={showPasscode ? "Hide passcode" : "Show passcode"}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-500 hover:text-[#2563EB] dark:text-stone-400 dark:hover:text-[#60A5FA] transition p-1 rounded cursor-pointer"
                    >
                      {showPasscode ? <Eye className="w-[18px] h-[18px]" /> : <EyeOff className="w-[18px] h-[18px]" />}
                    </button>
                  </div>

                  {loginError && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-500/40 text-red-700 dark:text-red-300 text-xs sm:text-sm flex items-center gap-2 font-medium"
                    >
                      <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                      <span>{loginError}</span>
                    </motion.div>
                  )}

                  <button
                    type="submit"
                    disabled={loginLoading}
                    className="w-full py-4 px-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm sm:text-[15px] font-bold shadow-md shadow-[#2563EB]/25 hover:shadow-lg hover:shadow-[#2563EB]/35 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 transition-all duration-200 cursor-pointer touch-manipulation"
                  >
                    {loginLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Signing In...</span>
                      </>
                    ) : (
                      <>
                        <LogIn className="w-4 h-4" />
                        <span>Login</span>
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </main>

        {/* FOOTER */}
        <footer className="relative z-10 py-4 text-center text-xs text-stone-500 dark:text-stone-400 transition-colors">
          <span>MBSA Digital Solutions • Admin Portal</span>
        </footer>
      </div>
    );
  }

  /* ============================================================
     VIEW 2: ADMIN DASHBOARD WITH LEFT-SIDE PANEL (SIDEBAR)
  ============================================================ */
  return (
    <div className="min-h-screen bg-[#F1F5F9] dark:bg-[#0B1220] text-stone-900 dark:text-white transition-colors duration-500 flex flex-col lg:flex-row">
      {/* =========================================================
          LEFT-SIDE PANEL / DESKTOP SIDEBAR (HIDDEN ON MOBILE)
      ========================================================= */}
      <aside
        className="hidden lg:flex lg:sticky top-0 left-0 z-30 h-screen w-64 shrink-0 bg-white dark:bg-[#0F1B33] text-slate-900 dark:text-white border-r border-slate-200 dark:border-white/10 p-4 flex-col justify-between"
      >
        <div className="overflow-y-auto pr-0.5 space-y-5">
          {/* Sidebar Brand Logo (Light / Dark Mode Adaptive) */}
          <div className="flex items-center justify-between px-2 pt-1 pb-3 border-b border-slate-200 dark:border-white/10">
            <Link href="/" className="flex items-center">
              <Image
                src={mbsaLogo}
                alt="MBSA Digital Solutions"
                sizes="180px"
                loading="eager"
                className="service-img-light h-8 w-auto object-contain"
              />
              <Image
                src={mbsaLogoDark}
                alt="MBSA Digital Solutions"
                sizes="180px"
                loading="eager"
                className="service-img-dark h-8 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1">
            {[
              { id: "overview" as const, label: "Dashboard", icon: Home },
              { id: "seo" as const, label: "SEO Tools", icon: Search, badge: `${SERVICES_DATA.length}` },
              { id: "analytics" as const, label: "Analytics", icon: BarChart3, badge: `${ALL_ANALYTICS_PROOFS.length}` },
              { id: "blogs" as const, label: "Content", icon: FileText, badge: `${blogs.length}` },
              { id: "projects" as const, label: "Case Studies", icon: FolderKanban, badge: `${visibleProjects.length}` },
              { id: "reviews" as const, label: "Reviews", icon: Star, badge: `${reviews.length}` },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${isActive
                    ? "bg-[#2563EB] text-white shadow-lg shadow-[#2563EB]/30"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.07] hover:text-slate-900 dark:hover:text-white"
                    }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300"
                        }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            <Link
              href="/blog/create"
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.07] hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer"
            >
              <span className="flex items-center gap-3">
                <PlusCircle className="w-4 h-4 text-[#2563EB] dark:text-[#38BDF8] shrink-0" />
                <span>Create Article</span>
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#2563EB]/10 dark:bg-[#2563EB]/30 text-[#2563EB] dark:text-[#60A5FA]">
                New
              </span>
            </Link>

            <Link
              href="/"
              target="_blank"
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.07] hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer"
            >
              <span className="flex items-center gap-3">
                <Globe className="w-4 h-4 shrink-0" />
                <span>Live Website</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </Link>
          </nav>
        </div>

        {/* Bottom Sidebar Card + Theme/Sign Out */}
        <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-white/10">
          <div className="rounded-2xl bg-slate-50 dark:bg-[#162646] border border-slate-200 dark:border-white/10 p-4 text-center">
            <div className="w-10 h-10 rounded-xl bg-[#2563EB]/10 dark:bg-[#2563EB]/25 text-[#2563EB] dark:text-[#38BDF8] flex items-center justify-center mx-auto mb-2.5">
              <Rocket className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-slate-900 dark:text-white">Editorial Studio</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 mb-3">
              Publish SEO &amp; AI Search blogs
            </p>
            <Link
              href="/blog/create"
              className="block w-full py-2 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-[#2563EB]/30 transition-all"
            >
              Write Article
            </Link>
          </div>

          <div className="flex items-center justify-between gap-2 px-1">
            <ThemeToggle />
            <button
              type="button"
              onClick={handleLogout}
              className="flex-1 py-2 px-3 rounded-xl bg-red-500/10 dark:bg-red-500/15 hover:bg-red-600 border border-red-500/25 hover:border-red-600 text-red-600 dark:text-red-300 hover:text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
              title="Log out of admin dashboard"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* =========================================================
          MAIN DASHBOARD WORKSPACE
      ========================================================= */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {/* TOP HEADER BAR (SEARCH + NOTIFICATIONS + PROFILE) */}
        <header className="sticky top-0 z-20 border-b border-stone-200/80 dark:border-white/10 bg-white/95 dark:bg-[#0A1020]/95 backdrop-blur-xl">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0 max-w-xl">
              {/* Global Search Input */}
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (e.target.value.trim() && activeTab === "overview") {
                      setActiveTab("blogs");
                    }
                  }}
                  placeholder="Search anything... (Ctrl + K)"
                  className="w-full pl-9 sm:pl-10 pr-3 sm:pr-20 py-2 rounded-xl bg-[#F1F5F9] dark:bg-[#111B2E] border border-stone-200/80 dark:border-white/10 text-xs sm:text-sm text-stone-900 dark:text-white placeholder:text-stone-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-all"
                />
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md bg-white dark:bg-white/10 border border-stone-200 dark:border-white/10 text-[10px] font-semibold text-stone-400 absolute right-2.5 top-1/2 -translate-y-1/2">
                  Ctrl + K
                </span>
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              <ThemeToggle />
              <button
                type="button"
                onClick={loadBlogs}
                disabled={loadingBlogs}
                className="relative p-2 rounded-xl bg-[#F1F5F9] dark:bg-[#111B2E] border border-stone-200/80 dark:border-white/10 text-stone-600 dark:text-stone-300 hover:text-[#2563EB] transition cursor-pointer"
                title="Refresh articles"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                  {blogs.length > 9 ? "9+" : blogs.length}
                </span>
              </button>

              <Link
                href="/blog/create"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm shadow-[#2563EB]/25 transition-all cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 stroke-[3]" />
                <span>New Post</span>
              </Link>

              {/* Profile Chip */}
              <div className="flex items-center gap-2.5 pl-2 border-l border-stone-200 dark:border-white/10">
                <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#2563EB]/35 shadow-sm shrink-0">
                  <Image
                    src={mbsaAvatar}
                    alt="MBSA Admin"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <div className="hidden sm:block text-left leading-tight">
                  <div className="text-xs font-bold text-stone-900 dark:text-white">
                    MBSA Admin
                  </div>
                  <div className="text-[11px] text-stone-500 dark:text-stone-400">
                    Administrator
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet Compact Navigation Strip (Replaces Left Panel on < lg) */}
          <div className="lg:hidden border-t border-stone-200/70 dark:border-white/10 px-3 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto [scrollbar-width:none]">
            {[
              { id: "overview" as const, label: "Dashboard" },
              { id: "reviews" as const, label: `Reviews (${reviews.length})` },
              { id: "blogs" as const, label: `Content (${blogs.length})` },
              { id: "seo" as const, label: `SEO Tools (${SERVICES_DATA.length})` },
              { id: "analytics" as const, label: `Analytics (${ALL_ANALYTICS_PROOFS.length})` },
              { id: "projects" as const, label: `Case Studies (${visibleProjects.length})` },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#2563EB] text-white shadow-sm shadow-[#2563EB]/25"
                      : "bg-stone-100 dark:bg-white/[0.06] text-stone-700 dark:text-stone-300 hover:text-[#2563EB]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <Link
              href="/blog/create"
              className="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA]"
            >
              + Write Article
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold bg-red-500/10 text-red-600 dark:text-red-300 cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </header>

        {/* MAIN BODY CONTENT */}
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {/* =========================================================
              TAB 1: DASHBOARD OVERVIEW (MOCKUP LAYOUT)
          ========================================================= */}
          {activeTab === "overview" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Greeting Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900 dark:text-white">
                    Welcome Back, Admin!
                  </h1>
                  <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-1">
                    Here&apos;s what&apos;s happening with your digital marketing &amp; content today.
                  </p>
                </div>

                {/* Date Range Dropdown */}
                <div className="relative self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setRangeMenuOpen((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#111B2E] border border-stone-200/90 dark:border-white/10 text-xs font-semibold text-stone-700 dark:text-stone-200 shadow-xs hover:border-[#2563EB]/50 transition cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{activeTraffic.label}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
                  </button>

                  {rangeMenuOpen && (
                    <div className="absolute right-0 mt-2 w-40 rounded-xl bg-white dark:bg-[#111B2E] border border-stone-200 dark:border-white/10 shadow-xl py-1 z-30">
                      {(["7D", "30D", "90D", "1Y"] as TrafficRange[]).map((rangeKey) => (
                        <button
                          key={rangeKey}
                          type="button"
                          onClick={() => {
                            setTrafficRange(rangeKey);
                            setRangeMenuOpen(false);
                          }}
                          className={`w-full text-left px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${trafficRange === rangeKey
                            ? "bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA]"
                            : "text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-white/5"
                            }`}
                        >
                          {TRAFFIC_CHART_DATA[rangeKey].label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* ROW 1: 4 SPARKLINE KPI CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
                {[
                  {
                    label: "Published Articles",
                    value: `${stats.total}`,
                    trend: `${stats.featured} Featured`,
                    color: "#2563EB",
                    bgIcon: "bg-blue-500/10 text-[#2563EB]",
                    gradId: "sparkBlue",
                    path: "M0,30 C25,22 45,28 70,18 C95,8 120,20 145,12 C165,6 180,10 200,4",
                    icon: BookOpen,
                  },
                  {
                    label: "Active Services",
                    value: `${SERVICES_DATA.length}`,
                    trend: "4 Core Pillars",
                    color: "#8B5CF6",
                    bgIcon: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
                    gradId: "sparkPurple",
                    path: "M0,32 C28,28 52,18 78,24 C105,28 125,10 155,14 C178,16 190,6 200,8",
                    icon: Target,
                  },
                  {
                    label: "Analytics Proofs",
                    value: `${ALL_ANALYTICS_PROOFS.length}`,
                    trend: "4 Client Portals",
                    color: "#10B981",
                    bgIcon: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                    gradId: "sparkEmerald",
                    path: "M0,28 C25,30 50,15 80,20 C110,25 135,12 160,8 C180,5 190,14 200,6",
                    icon: ShoppingCart,
                  },
                  {
                    label: "Case Studies",
                    value: `${visibleProjects.length}`,
                    trend: `${stats.totalCategories} Blog Topics`,
                    color: "#F59E0B",
                    bgIcon: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
                    gradId: "sparkAmber",
                    path: "M0,32 C30,24 55,30 82,19 C110,8 135,22 162,14 C180,9 190,4 200,7",
                    icon: DollarSign,
                  },
                ].map((card) => {
                  const CardIcon = card.icon;
                  return (
                    <div
                      key={card.label}
                      className="rounded-2xl bg-white dark:bg-[#111B2E] border border-stone-200/80 dark:border-white/10 p-5 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.bgIcon}`}>
                            <CardIcon className="w-5 h-5" />
                          </div>
                          <span className="text-xs sm:text-sm font-semibold text-stone-600 dark:text-stone-300">
                            {card.label}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900 dark:text-white">
                            {card.value}
                          </span>
                          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                            ↑ {card.trend}
                          </span>
                        </div>
                      </div>

                      {/* Mini Sparkline Wave */}
                      <div className="mt-3 -mx-5 -mb-5 h-10">
                        <svg viewBox="0 0 200 38" preserveAspectRatio="none" className="w-full h-full">
                          <defs>
                            <linearGradient id={card.gradId} x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor={card.color} stopOpacity="0.25" />
                              <stop offset="100%" stopColor={card.color} stopOpacity="0.01" />
                            </linearGradient>
                          </defs>
                          <path
                            d={`${card.path} L200,38 L0,38 Z`}
                            fill={`url(#${card.gradId})`}
                          />
                          <path
                            d={card.path}
                            fill="none"
                            stroke={card.color}
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* ROW 2: TRAFFIC OVERVIEW CHART (LEFT 8) + TOP CHANNELS DONUT (RIGHT 4) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Traffic Overview Line Chart */}
                <div className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#111B2E] border border-stone-200/80 dark:border-white/10 p-5 sm:p-6 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-[#2563EB] flex items-center justify-center">
                        <TrendingUp className="w-4 h-4" />
                      </div>
                      <h2 className="text-base sm:text-lg font-extrabold text-stone-900 dark:text-white">
                        Traffic Overview
                      </h2>
                    </div>

                    <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F1F5F9] dark:bg-[#0B1220] border border-stone-200/70 dark:border-white/10 self-start sm:self-auto">
                      {(["7D", "30D", "90D", "1Y"] as TrafficRange[]).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setTrafficRange(tab)}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${trafficRange === tab
                            ? "bg-[#2563EB] text-white shadow-xs"
                            : "text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white"
                            }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Smooth SVG Chart */}
                  {(() => {
                    const pts = activeTraffic.points;
                    const W = 680;
                    const H = 220;
                    const padL = 42;
                    const padR = 16;
                    const padT = 26;
                    const padB = 34;
                    const innerW = W - padL - padR;
                    const innerH = H - padT - padB;
                    const coords = pts.map((p, idx) => ({
                      x: padL + (idx / (pts.length - 1)) * innerW,
                      y: padT + innerH - (p.value / 100) * innerH,
                      ...p,
                    }));

                    let smoothD = `M ${coords[0].x} ${coords[0].y}`;
                    for (let i = 0; i < coords.length - 1; i++) {
                      const c = coords[i];
                      const n = coords[i + 1];
                      const mx = (c.x + n.x) / 2;
                      smoothD += ` C ${mx} ${c.y}, ${mx} ${n.y}, ${n.x} ${n.y}`;
                    }
                    const areaD = `${smoothD} L ${coords[coords.length - 1].x} ${padT + innerH} L ${coords[0].x} ${padT + innerH} Z`;
                    const activePt = coords[safeHoveredIdx] || coords[0];

                    return (
                      <div className="relative w-full overflow-x-auto">
                        <div className="min-w-[460px] relative">
                          {/* Hover Floating Tooltip */}
                          <div
                            className="pointer-events-none absolute -top-1 z-10 -translate-x-1/2 rounded-xl bg-white dark:bg-[#0B1220] border border-stone-200 dark:border-white/15 px-3 py-1.5 shadow-lg transition-all duration-200"
                            style={{ left: `${(activePt.x / W) * 100}%` }}
                          >
                            <div className="text-[11px] font-bold text-stone-800 dark:text-white">
                              {activePt.date}
                            </div>
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#2563EB] dark:text-[#60A5FA] whitespace-nowrap">
                              <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                              <span>{activePt.display} Visitors</span>
                            </div>
                          </div>

                          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-56 sm:h-64 overflow-visible">
                            <defs>
                              <linearGradient id="trafficAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.24" />
                                <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
                              </linearGradient>
                            </defs>

                            {[0, 25, 50, 75, 100].map((val) => {
                              const y = padT + innerH - (val / 100) * innerH;
                              return (
                                <g key={val}>
                                  <line
                                    x1={padL}
                                    y1={y}
                                    x2={W - padR}
                                    y2={y}
                                    stroke="currentColor"
                                    className="text-stone-200 dark:text-white/10"
                                    strokeDasharray={val === 0 ? undefined : "4 4"}
                                  />
                                  <text
                                    x={padL - 10}
                                    y={y + 4}
                                    textAnchor="end"
                                    className="fill-stone-400 text-[11px] font-medium"
                                  >
                                    {val === 0 ? "0" : `${val}k`}
                                  </text>
                                </g>
                              );
                            })}

                            {/* Vertical guide on active point */}
                            <line
                              x1={activePt.x}
                              y1={activePt.y}
                              x2={activePt.x}
                              y2={padT + innerH}
                              stroke="#2563EB"
                              strokeDasharray="3 3"
                              opacity="0.55"
                            />

                            {/* Area & Curve */}
                            <path d={areaD} fill="url(#trafficAreaGrad)" />
                            <path
                              d={smoothD}
                              fill="none"
                              stroke="#2563EB"
                              strokeWidth="3"
                              strokeLinecap="round"
                            />

                            {/* Interactive Points & X Labels */}
                            {coords.map((pt, idx) => {
                              const isCurrent = idx === safeHoveredIdx;
                              return (
                                <g
                                  key={pt.date}
                                  className="cursor-pointer"
                                  onMouseEnter={() => setHoveredChartIdx(idx)}
                                  onClick={() => setHoveredChartIdx(idx)}
                                >
                                  <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                                  <circle
                                    cx={pt.x}
                                    cy={pt.y}
                                    r={isCurrent ? 6 : 4}
                                    fill={isCurrent ? "#2563EB" : "#3B82F6"}
                                    stroke="#FFFFFF"
                                    strokeWidth="2.5"
                                  />
                                  <text
                                    x={pt.x}
                                    y={H - 8}
                                    textAnchor="middle"
                                    className={`text-[11px] font-semibold ${isCurrent ? "fill-[#2563EB]" : "fill-stone-400"
                                      }`}
                                  >
                                    {pt.date}
                                  </text>
                                </g>
                              );
                            })}
                          </svg>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Top Channels Donut Card */}
                <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#111B2E] border border-stone-200/80 dark:border-white/10 p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <PieChart className="w-4 h-4 text-[#2563EB]" />
                      <h2 className="text-base sm:text-lg font-extrabold text-stone-900 dark:text-white">
                        Top Channels
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("analytics")}
                      className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Donut Ring + Legend */}
                  <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-5 my-auto py-2">
                    <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
                      <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                        <circle
                          cx="60"
                          cy="60"
                          r="44"
                          fill="none"
                          stroke="#2563EB"
                          strokeWidth="18"
                          strokeDasharray="188 276.5"
                          strokeDashoffset="0"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="44"
                          fill="none"
                          stroke="#8B5CF6"
                          strokeWidth="18"
                          strokeDasharray="49.7 276.5"
                          strokeDashoffset="-188"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="44"
                          fill="none"
                          stroke="#10B981"
                          strokeWidth="18"
                          strokeDasharray="24.8 276.5"
                          strokeDashoffset="-237.7"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="44"
                          fill="none"
                          stroke="#F59E0B"
                          strokeWidth="18"
                          strokeDasharray="14 276.5"
                          strokeDashoffset="-262.5"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-xl font-black text-stone-900 dark:text-white leading-none">
                          68%
                        </span>
                        <span className="text-[10px] font-semibold text-stone-400 mt-1">
                          Organic Traffic
                        </span>
                      </div>
                    </div>

                    <div className="flex-1 w-full space-y-2.5">
                      {CHANNEL_BREAKDOWN.map((ch) => (
                        <div key={ch.name} className="flex items-center justify-between text-xs">
                          <span className="flex items-center gap-2 font-semibold text-stone-700 dark:text-stone-300">
                            <span className={`w-2.5 h-2.5 rounded-full ${ch.dotClass}`} />
                            <span>{ch.name}</span>
                          </span>
                          <span className="font-bold text-stone-900 dark:text-white">
                            {ch.pct}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ROW 3: RECENT PUBLICATIONS + MARKETING TOOLS + BOOST CTA CARD */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Recent Publications / Activity */}
                <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#111B2E] border border-stone-200/80 dark:border-white/10 p-5 sm:p-6 shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base font-extrabold text-stone-900 dark:text-white flex items-center gap-2">
                      <Zap className="w-4 h-4 text-[#2563EB]" />
                      <span>Recent Publications</span>
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("blogs")}
                      className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>View All</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {blogs.slice(0, 4).map((blog) => (
                      <div
                        key={blog._id}
                        className="flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-stone-50 dark:hover:bg-white/[0.04] transition"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-stone-200 dark:border-white/10">
                            <Image
                              src={blog.coverImage || blog.imageUrl || PRESET_COVERS[0].url}
                              alt={blog.title}
                              fill
                              unoptimized
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs sm:text-[13px] font-bold text-stone-900 dark:text-white truncate">
                              {blog.title}
                            </h4>
                            <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
                              {blog.category}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <Link
                            href={`/blog/create?id=${blog._id}`}
                            className="p-1.5 rounded-lg bg-stone-100 dark:bg-white/10 hover:bg-[#2563EB] text-stone-600 dark:text-stone-300 hover:text-white transition"
                            title="Edit article"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            href={`/blog/${blog.slug || blog._id}`}
                            target="_blank"
                            className="p-1.5 rounded-lg bg-stone-100 dark:bg-white/10 hover:bg-stone-200 dark:hover:bg-white/20 text-stone-600 dark:text-stone-300 transition"
                            title="Preview article"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Your Marketing Tools (4 Shortcut Tiles) */}
                <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#111B2E] border border-stone-200/80 dark:border-white/10 p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                  <h2 className="text-base font-extrabold text-stone-900 dark:text-white mb-4 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#2563EB]" />
                    <span>Your Marketing Tools</span>
                  </h2>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveTab("seo")}
                      className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#0B1220] border border-stone-200/80 dark:border-white/10 hover:border-[#2563EB]/60 text-center transition group cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-[#2563EB] flex items-center justify-center mx-auto mb-2.5 group-hover:scale-105 transition-transform">
                        <Search className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-stone-800 dark:text-white block">
                        SEO Services
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab("blogs")}
                      className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#0B1220] border border-stone-200/80 dark:border-white/10 hover:border-[#2563EB]/60 text-center transition group cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center mx-auto mb-2.5 group-hover:scale-105 transition-transform">
                        <Share2 className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-stone-800 dark:text-white block">
                        Blog Manager
                      </span>
                    </button>

                    <Link
                      href="/blog/create"
                      className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#0B1220] border border-stone-200/80 dark:border-white/10 hover:border-[#2563EB]/60 text-center transition group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-2.5 group-hover:scale-105 transition-transform">
                        <Mail className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-stone-800 dark:text-white block">
                        Write Article
                      </span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => setActiveTab("analytics")}
                      className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#0B1220] border border-stone-200/80 dark:border-white/10 hover:border-[#2563EB]/60 text-center transition group cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center mx-auto mb-2.5 group-hover:scale-105 transition-transform">
                        <BarChart3 className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-stone-800 dark:text-white block">
                        Analytics Proofs
                      </span>
                    </button>
                  </div>
                </div>

                {/* Boost Your Business Growth Promo Card */}
                <div className="lg:col-span-3 rounded-2xl bg-gradient-to-br from-[#3B82F6] via-[#2563EB] to-[#1D4ED8] text-white p-6 shadow-lg shadow-[#2563EB]/25 relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute -bottom-8 -right-8 w-36 h-36 rounded-full bg-white/15 blur-xl pointer-events-none" />
                  <div className="relative z-10">
                    <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4">
                      <Rocket className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-black leading-snug">
                      Boost Your Business Growth
                    </h3>
                    <p className="text-xs text-blue-100 mt-2 leading-relaxed">
                      Publish new SEO insights, showcase live analytics proof, and grow organic leads.
                    </p>
                  </div>

                  <Link
                    href="/blog/create"
                    className="relative z-10 mt-6 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white text-[#2563EB] hover:bg-blue-50 text-xs font-extrabold shadow-sm transition-all w-fit"
                  >
                    <span>Write Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}

          {/* =========================================================
              TAB 2: BLOG VIEW & FULL CATALOG (CRUD: CREATE, EDIT, DELETE)
          ========================================================= */}
          {activeTab === "blogs" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Search, Category Filter & Refresh Controls */}
              <div className="rounded-3xl border border-stone-200/80 dark:border-white/10 bg-white/85 dark:bg-[#0A1020]/90 backdrop-blur-xl p-4 sm:p-5 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Search Input */}
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search publications by title, excerpt, or tags..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs sm:text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-[#2563EB]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Category Filter & Refresh */}
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full md:w-auto">
                    <div className="flex items-center gap-2 flex-1 sm:flex-initial min-w-0">
                      <Filter className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full sm:w-auto px-3 py-2 rounded-2xl bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs sm:text-sm font-medium text-stone-800 dark:text-stone-200 focus:outline-none focus:border-[#2563EB] cursor-pointer"
                      >
                        <option value="All">All Categories ({blogs.length})</option>
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={loadBlogs}
                      disabled={loadingBlogs}
                      className="p-2.5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 hover:bg-stone-200 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 transition cursor-pointer"
                      title="Refresh article data"
                    >
                      <RefreshCw className={`w-4 h-4 ${loadingBlogs ? "animate-spin" : ""}`} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Articles Catalog Table */}
              <div className="rounded-3xl border border-stone-200/80 dark:border-white/10 bg-white/85 dark:bg-[#0A1020]/90 backdrop-blur-xl overflow-hidden shadow-sm">
                <div className="p-5 sm:p-6 border-b border-stone-200/80 dark:border-white/10 flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h3 className="text-base font-bold text-stone-900 dark:text-white">
                      All Publications ({filteredBlogs.length})
                    </h3>
                    <p className="text-xs text-stone-500">
                      Edit content in the studio or permanently delete entries.
                    </p>
                  </div>

                  <Link
                    href="/blog/create"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold transition shadow-sm cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Create Blog</span>
                  </Link>
                </div>

                {loadingBlogs ? (
                  <div className="py-20 flex flex-col items-center justify-center gap-3">
                    <div className="w-8 h-8 border-3 border-[#2563EB] border-t-transparent rounded-full animate-spin" />
                    <p className="text-xs font-mono text-stone-500">Retrieving articles...</p>
                  </div>
                ) : filteredBlogs.length === 0 ? (
                  <div className="py-16 px-4 text-center">
                    <div className="w-12 h-12 rounded-full bg-stone-100 dark:bg-stone-900 flex items-center justify-center mx-auto mb-3 text-stone-400">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <h4 className="text-sm font-bold text-stone-800 dark:text-stone-200 mb-1">
                      No publications found
                    </h4>
                    <p className="text-xs text-stone-500 max-w-sm mx-auto mb-4">
                      No articles match your current search query or filter.
                    </p>
                    <Link
                      href="/blog/create"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-bold hover:bg-blue-700 transition"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Write First Article</span>
                    </Link>
                  </div>
                ) : (
                  <div className="divide-y divide-stone-200/80 dark:divide-stone-800">
                    {filteredBlogs.map((blog) => (
                      <div
                        key={blog._id}
                        className="p-4 sm:p-6 hover:bg-stone-50/60 dark:hover:bg-stone-900/30 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        {/* Thumbnail & Title/Info */}
                        <div className="flex items-start gap-4 flex-1 min-w-0">
                          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900">
                            <Image
                              src={blog.coverImage || blog.imageUrl || PRESET_COVERS[0].url}
                              alt={blog.title}
                              fill
                              unoptimized
                              className="object-cover"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-[#2563EB] dark:text-[#60A5FA] border border-blue-500/20">
                                {blog.category}
                              </span>
                              {blog.featured && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center gap-1">
                                  <Sparkles className="w-2.5 h-2.5" />
                                  Featured
                                </span>
                              )}
                              <span className="text-[11px] text-stone-500 font-mono">
                                {blog.readTime || "5 min read"}
                              </span>
                            </div>

                            <h4 className="text-sm sm:text-base font-bold text-stone-900 dark:text-white line-clamp-1 mb-1">
                              {blog.title}
                            </h4>

                            <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed mb-2">
                              {blog.description || blog.excerpt}
                            </p>

                            <div className="flex items-center gap-4 text-[11px] text-stone-500 font-mono">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3 text-stone-400" />
                                {new Date(blog.createdAt).toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric"
                                })}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Actions (View, Edit, Delete) */}
                        <div className="flex flex-wrap items-center justify-end gap-2 shrink-0 self-stretch sm:self-end md:self-center pt-2 md:pt-0">
                          {/* Preview Live View */}
                          <Link
                            href={`/blog/${blog.slug || blog._id}`}
                            target="_blank"
                            className="p-2 sm:px-3 sm:py-2 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-100/70 dark:bg-stone-900/70 text-stone-700 dark:text-stone-300 hover:text-[#2563EB] text-xs font-semibold transition flex items-center gap-1.5"
                            title="Preview article"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Preview</span>
                          </Link>

                          {/* Edit Article -> NAVIGATES TO /blog/create?id=... */}
                          <Link
                            href={`/blog/create?id=${blog._id}`}
                            className="p-2 sm:px-3.5 sm:py-2 rounded-xl bg-stone-100 dark:bg-stone-900 hover:bg-[#2563EB] text-stone-800 dark:text-stone-200 hover:text-white border border-stone-200 dark:border-stone-800 hover:border-[#2563EB] text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                            title="Edit in full studio"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </Link>

                          {/* Delete Article */}
                          <button
                            type="button"
                            onClick={() => setDeleteConfirmBlog(blog)}
                            className="p-2 sm:px-3.5 sm:py-2 rounded-xl bg-red-500/10 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white border border-red-500/20 hover:border-red-600 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                            title="Delete article"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* =========================================================
              TAB 3: SEO TOOLS / 25 SERVICES DIRECTORY
          ========================================================= */}
          {activeTab === "seo" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-stone-900 dark:text-white">
                    SEO &amp; Growth Services ({SERVICES_DATA.length})
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
                    Inspect and open any live service landing page.
                  </p>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={serviceSearch}
                    onChange={(e) => setServiceSearch(e.target.value)}
                    placeholder="Filter 25 services..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-[#111B2E] border border-stone-200 dark:border-white/10 text-xs sm:text-sm text-stone-900 dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {SERVICES_DATA.filter((s) => {
                  const q = serviceSearch.trim().toLowerCase();
                  return (
                    !q ||
                    s.title.toLowerCase().includes(q) ||
                    s.category.toLowerCase().includes(q)
                  );
                }).map((srv) => (
                  <Link
                    key={srv.id}
                    href={`/services/${srv.slug}`}
                    target="_blank"
                    className="group rounded-2xl bg-white dark:bg-[#111B2E] border border-stone-200/80 dark:border-white/10 hover:border-[#2563EB]/60 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-500/10 text-[#2563EB] dark:text-[#60A5FA]">
                          {srv.category}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#2563EB] transition" />
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-stone-900 dark:text-white group-hover:text-[#2563EB] transition">
                        {srv.title}
                      </h3>
                      <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 line-clamp-2">
                        {srv.tagline}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}

          {/* =========================================================
              TAB 4: ANALYTICS PROOFS SUMMARY
          ========================================================= */}
          {activeTab === "analytics" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-stone-900 dark:text-white">
                    Analytics Proof Vault ({ALL_ANALYTICS_PROOFS.length} Screenshots)
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
                    Client GSC, GA4, GBP, and Social attribution records.
                  </p>
                </div>
                <Link
                  href="/analytics"
                  target="_blank"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition w-fit"
                >
                  <span>Open Full /analytics Page</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {Array.from(new Set(ALL_ANALYTICS_PROOFS.map((p) => p.clientName))).map((client) => {
                  const items = ALL_ANALYTICS_PROOFS.filter((p) => p.clientName === client);
                  return (
                    <div
                      key={client}
                      className="rounded-2xl bg-white dark:bg-[#111B2E] border border-stone-200/80 dark:border-white/10 p-5 shadow-xs"
                    >
                      <div className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">
                        Client Portal
                      </div>
                      <h3 className="text-base font-black text-stone-900 dark:text-white mt-1">
                        {client}
                      </h3>
                      <p className="text-2xl font-black text-stone-900 dark:text-white mt-3">
                        {items.length}
                      </p>
                      <p className="text-xs text-stone-500 dark:text-stone-400">
                        Verified screenshots
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* =========================================================
              TAB 5: CASE STUDIES OVERVIEW
          ========================================================= */}
          {activeTab === "projects" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-stone-900 dark:text-white">
                    Live Case Studies ({visibleProjects.length})
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
                    Active client projects displayed on the site.
                  </p>
                </div>
                <Link
                  href="/projects"
                  target="_blank"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition w-fit"
                >
                  <span>View /projects Page</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {visibleProjects.map((proj) => (
                  <Link
                    key={proj.id}
                    href={`/projects/${proj.id}`}
                    target="_blank"
                    className="group rounded-2xl bg-white dark:bg-[#111B2E] border border-stone-200/80 dark:border-white/10 hover:border-[#2563EB]/60 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-500/10 text-[#2563EB] dark:text-[#60A5FA]">
                        {proj.category}
                      </span>
                      <h3 className="text-base font-black text-stone-900 dark:text-white mt-3 group-hover:text-[#2563EB] transition">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-stone-500 dark:text-stone-400 mt-1.5 line-clamp-2">
                        {proj.overview}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-stone-200/70 dark:border-white/10 flex items-center justify-between text-xs font-bold">
                      <span className="text-[#2563EB]">{proj.heroMetric}</span>
                      <span className="text-stone-400 group-hover:text-[#2563EB] flex items-center gap-1">
                        Open <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}

          {/* =========================================================
              TAB: CLIENT REVIEWS MANAGEMENT
          ========================================================= */}
          {activeTab === "reviews" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black text-stone-900 dark:text-white">
                    Client Reviews ({reviews.length})
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
                    Manage reviews submitted from the public <span className="font-semibold text-[#2563EB]">/review</span> page and displayed in Homepage Testimonials.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={loadReviews}
                    disabled={loadingReviews}
                    className="px-3.5 py-2 rounded-xl border border-stone-200 dark:border-white/15 bg-white dark:bg-white/5 text-xs font-bold text-stone-700 dark:text-stone-200 hover:border-[#2563EB] cursor-pointer"
                  >
                    {loadingReviews ? "Refreshing..." : "Refresh"}
                  </button>
                  <Link
                    href="/review"
                    target="_blank"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm shadow-[#2563EB]/25"
                  >
                    <span>Open Review Page</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Reviews KPI Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <div className="rounded-2xl border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#0A1020] p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Total Reviews
                  </p>
                  <p className="mt-1.5 text-2xl font-black text-stone-900 dark:text-white">
                    {reviews.length}
                  </p>
                </div>
                <div className="rounded-2xl border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#0A1020] p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Live on Homepage
                  </p>
                  <p className="mt-1.5 text-2xl font-black text-emerald-600 dark:text-emerald-400">
                    {reviews.filter((r) => r.approved !== false).length}
                  </p>
                </div>
                <div className="rounded-2xl border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#0A1020] p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Average Rating
                  </p>
                  <p className="mt-1.5 text-2xl font-black text-amber-500">
                    {reviews.length > 0
                      ? `${(
                        reviews.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) /
                        reviews.length
                      ).toFixed(1)} ★`
                      : "5.0 ★"}
                  </p>
                </div>
              </div>

              {reviews.length === 0 ? (
                <div className="rounded-2xl border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#0A1020] p-10 text-center space-y-3">
                  <Star className="w-10 h-10 text-amber-400 mx-auto" />
                  <h3 className="text-base font-extrabold text-stone-900 dark:text-white">
                    No client reviews submitted yet
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 max-w-md mx-auto">
                    Share your <span className="font-semibold text-[#2563EB]">/review</span> page or QR codes with clients. Submitted reviews will appear here and in Homepage Testimonials.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((rev) => {
                    const isApproved = rev.approved !== false;
                    return (
                      <div
                        key={rev.id}
                        className="rounded-2xl border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#0A1020] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 shadow-xs"
                      >
                        <div className="space-y-2 min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                            <span className="text-base font-extrabold text-stone-900 dark:text-white">
                              {rev.name}
                            </span>
                            <span className="text-xs text-stone-500 dark:text-stone-400 break-all">
                              {rev.email}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${isApproved
                                ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25"
                                : "bg-stone-100 dark:bg-white/10 text-stone-600 dark:text-stone-300"
                                }`}
                            >
                              <CheckCircle2 className="w-3 h-3" />
                              {isApproved ? "Live on Testimonials" : "Hidden"}
                            </span>
                          </div>

                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`w-4 h-4 ${s <= rev.rating
                                  ? "text-amber-400 fill-amber-400"
                                  : "text-stone-300 dark:text-stone-600"
                                  }`}
                              />
                            ))}
                            <span className="ml-2 text-xs text-stone-400">
                              {new Date(rev.createdAt).toLocaleDateString()}
                            </span>
                          </div>

                          <p className="text-sm text-stone-700 dark:text-slate-300 leading-relaxed break-words">
                            &ldquo;{rev.description}&rdquo;
                          </p>
                        </div>

                        <div className="flex sm:flex-col items-center sm:items-end gap-2 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100 dark:border-white/10 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleReviewApproval(rev.id, isApproved)}
                            className={`flex-1 sm:flex-initial text-center px-3.5 py-2 sm:py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${isApproved
                              ? "border-amber-300 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 hover:bg-amber-100"
                              : "border-emerald-300 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100"
                              }`}
                          >
                            {isApproved ? "Hide" : "Approve"}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteReview(rev.id)}
                            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1 px-3.5 py-2 sm:py-1.5 rounded-xl text-xs font-bold border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-300 hover:bg-red-600 hover:text-white transition-all cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}

          {/* =========================================================
              TAB 6: CREATE BLOG LAUNCHPAD
          ========================================================= */}
          {activeTab === "create" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-2xl mx-auto space-y-6"
            >
              <div className="rounded-3xl border border-stone-200/80 dark:border-white/10 bg-white/85 dark:bg-[#0A1020]/90 backdrop-blur-xl p-6 sm:p-8 shadow-sm text-center">
                <div className="w-14 h-14 rounded-2xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center mx-auto mb-4">
                  <PlusCircle className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-black text-stone-900 dark:text-white mb-2">
                  Launch Editorial Studio
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 max-w-md mx-auto mb-6 leading-relaxed">
                  Our comprehensive editorial studio features live Markdown preview, SEO meta tags, cover presets, and canonical URLs.
                </p>

                <Link
                  href="/blog/create"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-[#2563EB]/25 hover:shadow-[#2563EB]/40 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>Open Full Article Editor</span>
                </Link>
              </div>
            </motion.div>
          )}
        </main>
      </div>

      {/* =========================================================
          DELETE CONFIRMATION MODAL
      ========================================================= */}
      <AnimatePresence>
        {deleteConfirmBlog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md rounded-3xl border border-red-500/30 bg-white dark:bg-[#0A1020] p-6 sm:p-8 shadow-2xl"
            >
              <div className="p-3 rounded-2xl bg-red-500/10 text-red-500 w-fit mb-4">
                <Trash2 className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100 mb-2">
                Delete Article Permanently?
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 mb-4 leading-relaxed">
                Are you sure you want to permanently delete:
                <br />
                <strong className="text-stone-900 dark:text-stone-200">
                  &ldquo;{deleteConfirmBlog.title}&rdquo;
                </strong>
                ? This action will remove the article from the database and cannot be undone.
              </p>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => setDeleteConfirmBlog(null)}
                  className="flex-1 py-2.5 rounded-xl border border-stone-300 dark:border-stone-800 text-stone-700 dark:text-stone-300 text-xs font-bold hover:bg-stone-100 dark:hover:bg-stone-900 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={handleConfirmDelete}
                  className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition shadow-lg shadow-red-600/30 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isDeleting ? "Deleting..." : "Yes, Delete"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================
          TOAST FEEDBACK ALERTS
      ========================================================= */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] px-5 py-3 rounded-2xl shadow-2xl backdrop-blur-xl border flex items-center gap-2.5 text-xs sm:text-sm font-semibold ${toastMessage.type === "success"
              ? "bg-emerald-950/90 border-emerald-500/40 text-emerald-200"
              : "bg-red-950/90 border-red-500/40 text-red-200"
              }`}
          >
            {toastMessage.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-400" />
            )}
            <span>{toastMessage.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
