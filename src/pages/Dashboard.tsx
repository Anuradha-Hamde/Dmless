import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, XCircle, CheckCircle, Plus, ExternalLink, LogOut } from "lucide-react";

interface Job {
  id: string;
  title: string;
  created_at: string;
  candidates: { status: string }[];
}

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    async function fetchJobs() {
      const { data } = await supabase
        .from("jobs")
        .select("id, title, created_at, candidates(status)")
        .eq("recruiter_id", user!.id)
        .order("created_at", { ascending: false });

      setJobs((data as any) || []);
      setLoading(false);
    }

    if (user) fetchJobs();
  }, [user]);

  const totalApplied = jobs.reduce((s, j) => s + j.candidates.length, 0);
  const knockedOut = jobs.reduce(
    (s, j) => s + j.candidates.filter((c) => c.status === "knocked_out").length,
    0
  );
  const shortlisted = jobs.reduce(
    (s, j) => s + j.candidates.filter((c) => c.status === "shortlisted").length,
    0
  );

  const stats = [
    { label: "Total Applied", value: totalApplied, icon: Users, accent: "#a78bfa", glow: "rgba(167,139,250,0.15)", border: "rgba(139,92,246,0.3)" },
    { label: "Knocked Out",   value: knockedOut,   icon: XCircle, accent: "#f87171", glow: "rgba(248,113,113,0.12)", border: "rgba(248,113,113,0.25)" },
    { label: "Shortlisted",   value: shortlisted,  icon: CheckCircle, accent: "#34d399", glow: "rgba(52,211,153,0.12)", border: "rgba(52,211,153,0.25)" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#0d1117", fontFamily: "Inter, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes popIn  { from { opacity:0; transform:translateY(12px) scale(0.95); } to { opacity:1; transform:translateY(0) scale(1); } }
        @keyframes spin   { to { transform: rotate(360deg); } }
        .dash-stat-card {
          background: rgba(255,255,255,0.03);
          border-radius: 14px;
          border: 1px solid rgba(139,92,246,0.15);
          transition: transform 0.2s, box-shadow 0.2s;
          animation: fadeUp 0.5s ease both;
        }
        .dash-stat-card:hover {
          transform: translateY(-3px);
        }
        .dash-job-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(139,92,246,0.15);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.1rem 1.4rem;
          transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
          animation: fadeUp 0.5s ease both;
        }
        .dash-job-card:hover {
          border-color: rgba(139,92,246,0.4);
          box-shadow: 0 0 24px rgba(124,58,237,0.1);
          transform: translateY(-2px);
        }
        .btn-copy {
          background: rgba(255,255,255,0.05) !important;
          border: 1px solid rgba(139,92,246,0.25) !important;
          color: #a78bfa !important;
          border-radius: 8px !important;
          font-size: 0.8rem !important;
          font-weight: 500 !important;
          transition: background 0.2s, border-color 0.2s !important;
        }
        .btn-copy:hover {
          background: rgba(124,58,237,0.15) !important;
          border-color: rgba(139,92,246,0.5) !important;
        }
        .btn-view {
          background: rgba(124,58,237,0.15) !important;
          border: 1px solid rgba(139,92,246,0.3) !important;
          color: #c084fc !important;
          border-radius: 8px !important;
          font-size: 0.8rem !important;
          font-weight: 500 !important;
          transition: background 0.2s !important;
        }
        .btn-view:hover {
          background: rgba(124,58,237,0.28) !important;
        }
        .skeleton {
          background: linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%);
          background-size: 200% 100%;
          animation: shimmer 1.4s infinite;
          border-radius: 8px;
        }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
      `}</style>

      {/* ── NAV ── */}
      <nav
        style={{
          position: "sticky", top: 0, zIndex: 50,
          background: "rgba(13,17,23,0.9)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(139,92,246,0.15)",
        }}
      >
        <div
          className="container mx-auto px-4"
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}
        >
          <Link
            to="/"
            style={{ fontSize: "1.5rem", fontWeight: 900, letterSpacing: "-0.03em", color: "#fff", textDecoration: "none" }}
          >
            Dm<span style={{ color: "#a78bfa" }}>less</span>
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            {user?.email && (
              <span
                className="hidden sm:block"
                style={{
                  fontSize: "0.8rem", color: "#8b949e",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(139,92,246,0.15)",
                  borderRadius: 100, padding: "0.3rem 0.85rem",
                }}
              >
                {user.email}
              </span>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => { signOut(); navigate("/"); }}
              style={{
                color: "#8b949e",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 8,
                transition: "color 0.2s, background 0.2s",
              }}
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* ── MAIN ── */}
      <main className="container mx-auto px-4 py-10">

        {/* Header row */}
        <div
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
          style={{ animation: "fadeUp 0.4s ease both" }}
        >
          <div>
            <p style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#a78bfa", marginBottom: "0.3rem" }}>
              Recruiter Dashboard
            </p>
            <h1 style={{ fontSize: "2rem", fontWeight: 900, color: "#fff", letterSpacing: "-0.03em" }}>
              Your Hiring Hub
            </h1>
          </div>
          <Link to="/create-job">
            <Button
              className="gap-2"
              style={{
                background: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
                color: "#fff", border: "none",
                borderRadius: 8, fontWeight: 600,
                boxShadow: "0 0 20px rgba(124,58,237,0.4)",
                transition: "box-shadow 0.2s, transform 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 32px rgba(124,58,237,0.65)";
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 20px rgba(124,58,237,0.4)";
                (e.currentTarget as HTMLButtonElement).style.transform = "";
              }}
            >
              <Plus className="h-4 w-4" /> Create Hiring Link
            </Button>
          </Link>
        </div>

        {/* ── STATS ── */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          {stats.map(({ label, value, icon: Icon, accent, glow, border }, i) => (
            <div
              key={label}
              className="dash-stat-card"
              style={{ animationDelay: `${i * 80}ms`, padding: "1.4rem 1.6rem" }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                <span style={{ fontSize: "0.78rem", fontWeight: 500, color: "#8b949e", letterSpacing: "0.04em" }}>
                  {label}
                </span>
                <div
                  style={{
                    width: 36, height: 36,
                    background: glow,
                    border: `1px solid ${border}`,
                    borderRadius: 9,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >
                  <Icon size={18} style={{ color: accent }} strokeWidth={1.8} />
                </div>
              </div>
              <p style={{ fontSize: "2.25rem", fontWeight: 900, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1 }}>
                {loading ? <span className="skeleton" style={{ display: "inline-block", width: 40, height: 36 }} /> : value}
              </p>
            </div>
          ))}
        </div>

        {/* ── JOBS ── */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#fff", letterSpacing: "-0.02em" }}>
            Your Hiring Links
          </h2>
          {!loading && jobs.length > 0 && (
            <span
              style={{
                fontSize: "0.75rem", color: "#8b949e",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 100, padding: "0.2rem 0.75rem",
              }}
            >
              {jobs.length} job{jobs.length !== 1 ? "s" : ""}
            </span>
          )}
        </div>

        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {[1, 2, 3].map((n) => (
              <div key={n} className="skeleton" style={{ height: 72, borderRadius: 12 }} />
            ))}
          </div>
        ) : jobs.length === 0 ? (
          <div
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px dashed rgba(139,92,246,0.25)",
              borderRadius: 14, padding: "3.5rem 2rem",
              textAlign: "center",
              animation: "fadeUp 0.5s ease both",
            }}
          >
            
            <p style={{ color: "#8b949e", fontSize: "0.95rem", marginBottom: "0.4rem" }}>
              No hiring links yet
            </p>
            <p style={{ color: "rgba(139,92,246,0.6)", fontSize: "0.8rem" }}>
              Create your first hiring link to get started!
            </p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            {jobs.map((job, i) => (
              <div
                key={job.id}
                className="dash-job-card"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div>
                  <h3 style={{ fontWeight: 700, color: "#fff", fontSize: "0.95rem", marginBottom: "0.2rem", letterSpacing: "-0.01em" }}>
                    {job.title}
                  </h3>
                  <p style={{ fontSize: "0.78rem", color: "#8b949e" }}>
                    <span
                      style={{
                        background: "rgba(139,92,246,0.12)",
                        color: "#a78bfa",
                        borderRadius: 100, padding: "0.1rem 0.55rem",
                        fontSize: "0.72rem", fontWeight: 500,
                        marginRight: "0.4rem",
                      }}
                    >
                      {job.candidates.length} applicant{job.candidates.length !== 1 ? "s" : ""}
                    </span>
                    Created {new Date(job.created_at).toLocaleDateString()}
                  </p>
                </div>

                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <Button
                    variant="outline"
                    size="sm"
                    className="btn-copy"
                    onClick={() => {
                      const applyUrl = `${window.location.origin}/apply/${job.id}`;
                      navigator.clipboard.writeText(applyUrl);
                      setShowPopup(true);
                      setTimeout(() => setShowPopup(false), 3000);
                    }}
                  >
                    <ExternalLink className="mr-1 h-3 w-3" />
                    Copy Link
                  </Button>

                  <Link to={`/dashboard/candidates/${job.id}`}>
                    <Button size="sm" variant="secondary" className="btn-view">
                      View Candidates
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ── POPUP TOAST ── */}
      {showPopup && (
        <div
          style={{
            position: "fixed", bottom: 24, right: 24,
            background: "rgba(22,27,34,0.95)",
            border: "1px solid rgba(52,211,153,0.4)",
            borderRadius: 12,
            padding: "0.85rem 1.25rem",
            display: "flex", alignItems: "center", gap: "0.6rem",
            boxShadow: "0 0 24px rgba(52,211,153,0.15), 0 8px 32px rgba(0,0,0,0.4)",
            animation: "popIn 0.3s ease both",
            zIndex: 100,
            backdropFilter: "blur(12px)",
          }}
        >
          <div
            style={{
              width: 28, height: 28,
              background: "rgba(52,211,153,0.15)",
              border: "1px solid rgba(52,211,153,0.3)",
              borderRadius: 7,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <CheckCircle size={15} style={{ color: "#34d399" }} />
          </div>
          <div>
            <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "#fff", marginBottom: "0.05rem" }}>
              Link copied!
            </p>
            <p style={{ fontSize: "0.75rem", color: "#8b949e" }}>
              Share it with your candidate.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
