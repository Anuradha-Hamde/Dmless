import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Download, Users, CheckCircle, XCircle, Clock } from "lucide-react";

interface Candidate {
  id: string;
  name: string;
  email: string;
  status: string;
  resume_url: string | null;
  created_at: string;
}

export default function Candidates() {
  const { jobId } = useParams<{ jobId: string }>();
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [jobTitle, setJobTitle] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      const [{ data: job }, { data: cands }] = await Promise.all([
        supabase.from("jobs").select("title").eq("id", jobId!).single(),
        supabase.from("candidates").select("*").eq("job_id", jobId!).order("created_at", { ascending: false }),
      ]);
      setJobTitle(job?.title || "");
      setCandidates((cands as Candidate[]) || []);
      setLoading(false);
    }
    fetch();
  }, [jobId]);

  const shortlisted = candidates.filter((c) => c.status === "shortlisted").length;
  const knockedOut  = candidates.filter((c) => c.status === "knocked_out").length;
  const pending     = candidates.filter((c) => c.status !== "shortlisted" && c.status !== "knocked_out").length;

  const statusConfig: Record<string, { label: string; color: string; bg: string; border: string; icon: React.ElementType }> = {
    shortlisted: { label: "Shortlisted", color: "#34d399", bg: "rgba(52,211,153,0.12)", border: "rgba(52,211,153,0.3)",  icon: CheckCircle },
    knocked_out: { label: "Knocked Out", color: "#f87171", bg: "rgba(248,113,113,0.1)", border: "rgba(248,113,113,0.3)", icon: XCircle },
  };
  const getStatus = (status: string) =>
    statusConfig[status] ?? { label: "Pending", color: "#facc15", bg: "rgba(250,204,21,0.1)", border: "rgba(250,204,21,0.3)", icon: Clock };

  return (
    <div className="min-h-screen" style={{ background: "#0d1117", fontFamily: "Inter, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
        .skeleton {
          background: linear-gradient(90deg,rgba(255,255,255,0.04) 25%,rgba(255,255,255,0.08) 50%,rgba(255,255,255,0.04) 75%);
          background-size: 200% 100%;
          animation: shimmer 1.4s infinite;
          border-radius: 6px;
        }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }

        .cand-table-head th {
          background: rgba(124,58,237,0.08) !important;
          color: #8b949e !important;
          font-size: 0.75rem !important;
          font-weight: 600 !important;
          letter-spacing: 0.08em !important;
          text-transform: uppercase !important;
          border-bottom: 1px solid rgba(139,92,246,0.18) !important;
          padding: 0.85rem 1rem !important;
        }
        .cand-table-row td {
          border-bottom: 1px solid rgba(139,92,246,0.1) !important;
          color: #e2e8f0 !important;
          font-size: 0.875rem !important;
          padding: 0.9rem 1rem !important;
        }
        .cand-table-row:last-child td { border-bottom: none !important; }
        .cand-table-row:hover td { background: rgba(124,58,237,0.05) !important; }
        .btn-download {
          background: rgba(52,211,153,0.1) !important;
          border: 1px solid rgba(52,211,153,0.3) !important;
          color: #34d399 !important;
          border-radius: 7px !important;
          font-size: 0.78rem !important;
          font-weight: 500 !important;
          transition: background 0.2s !important;
        }
        .btn-download:hover { background: rgba(52,211,153,0.2) !important; }
      `}</style>

      {/* ── NAV ── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(13,17,23,0.9)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(139,92,246,0.15)",
      }}>
        <div className="container mx-auto px-4" style={{ display: "flex", alignItems: "center", height: 64, gap: "1rem" }}>
          <Link
            to="/dashboard"
            style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              width: 34, height: 34,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(139,92,246,0.2)",
              borderRadius: 8, color: "#a78bfa",
              transition: "background 0.2s",
            }}
          >
            <ArrowLeft size={16} />
          </Link>
          <span style={{ fontSize: "1.4rem", fontWeight: 900, letterSpacing: "-0.03em", color: "#fff" }}>
            Dm<span style={{ color: "#a78bfa" }}>less</span>
          </span>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-10">

        {/* ── PAGE HEADER ── */}
        <div style={{ marginBottom: "2rem", animation: "fadeUp 0.4s ease both" }}>
          <p style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#a78bfa", marginBottom: "0.3rem" }}>
            Hiring Pipeline
          </p>
          <h1 style={{ fontSize: "2rem", fontWeight: 900, color: "#fff", letterSpacing: "-0.03em", marginBottom: "0.25rem" }}>
            Candidates
          </h1>
          {jobTitle && (
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
              <span style={{
                fontSize: "0.8rem", color: "#a78bfa",
                background: "rgba(124,58,237,0.1)",
                border: "1px solid rgba(139,92,246,0.25)",
                borderRadius: 100, padding: "0.2rem 0.75rem",
                fontWeight: 500,
              }}>
                {jobTitle}
              </span>
            </div>
          )}
        </div>

        {/* ── MINI STATS ── */}
        {!loading && candidates.length > 0 && (
          <div
            className="grid gap-3 sm:grid-cols-3 mb-7"
            style={{ animation: "fadeUp 0.45s ease both" }}
          >
            {[
              { label: "Total",       value: candidates.length, icon: Users,        color: "#a78bfa", bg: "rgba(167,139,250,0.12)", border: "rgba(139,92,246,0.28)" },
              { label: "Shortlisted", value: shortlisted,        icon: CheckCircle,  color: "#34d399", bg: "rgba(52,211,153,0.1)",   border: "rgba(52,211,153,0.25)" },
              { label: "Knocked Out", value: knockedOut,         icon: XCircle,      color: "#f87171", bg: "rgba(248,113,113,0.1)",  border: "rgba(248,113,113,0.25)" },
            ].map(({ label, value, icon: Icon, color, bg, border }) => (
              <div
                key={label}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: `1px solid rgba(139,92,246,0.15)`,
                  borderRadius: 12,
                  padding: "1rem 1.25rem",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                }}
              >
                <div>
                  <p style={{ fontSize: "0.75rem", color: "#8b949e", fontWeight: 500, marginBottom: "0.25rem" }}>{label}</p>
                  <p style={{ fontSize: "1.75rem", fontWeight: 900, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1 }}>{value}</p>
                </div>
                <div style={{ width: 38, height: 38, background: bg, border: `1px solid ${border}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={18} style={{ color }} strokeWidth={1.8} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── LOADING ── */}
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", animation: "fadeUp 0.4s ease both" }}>
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="skeleton" style={{ height: 56, borderRadius: 10 }} />
            ))}
          </div>

        ) : candidates.length === 0 ? (
          /* ── EMPTY ── */
          <div style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px dashed rgba(139,92,246,0.25)",
            borderRadius: 14, padding: "4rem 2rem",
            textAlign: "center",
            animation: "fadeUp 0.5s ease both",
          }}>
            <div style={{
              width: 52, height: 52, margin: "0 auto 1rem",
              background: "rgba(124,58,237,0.1)",
              border: "1px solid rgba(139,92,246,0.25)",
              borderRadius: 14,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Users size={22} style={{ color: "#a78bfa" }} />
            </div>
            <p style={{ color: "#8b949e", fontSize: "0.95rem" }}>No candidates yet.</p>
            <p style={{ color: "rgba(139,92,246,0.5)", fontSize: "0.8rem", marginTop: "0.3rem" }}>
              Share your hiring link to start receiving applications.
            </p>
          </div>

        ) : (
          /* ── TABLE ── */
          <div style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(139,92,246,0.18)",
            borderRadius: 14, overflow: "hidden",
            animation: "fadeUp 0.5s ease both",
          }}>
            <Table>
              <TableHeader className="cand-table-head">
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Resume</TableHead>
                  <TableHead>Applied</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {candidates.map((c) => {
                  const s = getStatus(c.status);
                  const StatusIcon = s.icon;
                  return (
                    <TableRow key={c.id} className="cand-table-row">
                      <TableCell style={{ fontWeight: 600, color: "#fff" }}>{c.name}</TableCell>
                      <TableCell style={{ color: "#8b949e" }}>{c.email}</TableCell>
                      <TableCell>
                        <span style={{
                          display: "inline-flex", alignItems: "center", gap: "0.35rem",
                          fontSize: "0.75rem", fontWeight: 600,
                          color: s.color,
                          background: s.bg,
                          border: `1px solid ${s.border}`,
                          borderRadius: 100,
                          padding: "0.25rem 0.7rem",
                        }}>
                          <StatusIcon size={11} strokeWidth={2.5} />
                          {s.label}
                        </span>
                      </TableCell>
                      <TableCell>
                        {c.status === "shortlisted" && c.resume_url ? (
                          <a href={c.resume_url} target="_blank" rel="noopener noreferrer">
                            <Button variant="ghost" size="sm" className="btn-download">
                              <Download className="mr-1 h-3 w-3" /> Download
                            </Button>
                          </a>
                        ) : (
                          <span style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.15)" }}>—</span>
                        )}
                      </TableCell>
                      <TableCell style={{ color: "#8b949e", fontSize: "0.8rem" }}>
                        {new Date(c.created_at).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </main>
    </div>
  );
}
