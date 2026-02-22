import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Briefcase, User } from "lucide-react";
import { useState } from "react";

export default function Login() {
  const [showCandidateMsg, setShowCandidateMsg] = useState(false);

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-4"
      style={{ background: "#0d1117", fontFamily: "Inter, sans-serif", position: "relative", overflow: "hidden" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&display=swap');
        @keyframes fadeUp   { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
        @keyframes blobPulse {
          0%   { transform:translate(-50%,-50%) scale(1);    opacity:0.7; }
          50%  { transform:translate(-48%,-52%) scale(1.08); opacity:1;   }
          100% { transform:translate(-52%,-48%) scale(0.94); opacity:0.7; }
        }
        @keyframes popIn { from { opacity:0; transform:translateY(10px) scale(0.97); } to { opacity:1; transform:translateY(0) scale(1); } }

        .role-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(139,92,246,0.2);
          border-radius: 16px;
          cursor: pointer;
          transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s;
          overflow: hidden;
          position: relative;
        }
        .role-card::before {
          content: '';
          position: absolute; inset: 0;
          background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,92,246,0.08), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .role-card:hover {
          border-color: rgba(139,92,246,0.55);
          box-shadow: 0 0 28px rgba(124,58,237,0.18), 0 8px 32px rgba(0,0,0,0.3);
          transform: translateY(-4px);
        }
        .role-card:hover::before { opacity: 1; }
      `}</style>

      {/* Background blobs */}
      <div style={{
        position: "absolute", top: "40%", left: "50%",
        width: 600, height: 450,
        background: "radial-gradient(ellipse at center, rgba(124,58,237,0.38) 0%, rgba(109,40,217,0.18) 40%, transparent 70%)",
        borderRadius: "50%",
        animation: "blobPulse 6s ease-in-out infinite alternate",
        pointerEvents: "none", zIndex: 0,
      }} />
      <div style={{
        position: "absolute", top: "12%", right: "8%",
        width: 220, height: 220,
        background: "radial-gradient(circle, rgba(219,39,119,0.15) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none", zIndex: 0,
      }} />
      {/* starfield */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: `
          radial-gradient(1px 1px at 18% 22%, rgba(255,255,255,0.5) 0%, transparent 100%),
          radial-gradient(1px 1px at 60% 12%, rgba(255,255,255,0.38) 0%, transparent 100%),
          radial-gradient(1px 1px at 80% 58%, rgba(255,255,255,0.42) 0%, transparent 100%),
          radial-gradient(1px 1px at 7%  74%, rgba(255,255,255,0.28) 0%, transparent 100%),
          radial-gradient(1px 1px at 91% 28%, rgba(255,255,255,0.35) 0%, transparent 100%),
          radial-gradient(1px 1px at 38% 88%, rgba(255,255,255,0.28) 0%, transparent 100%)
        `,
      }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 440, display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* Logo */}
        <Link
          to="/"
          style={{
            fontSize: "2rem", fontWeight: 900, letterSpacing: "-0.04em",
            color: "#fff", textDecoration: "none", marginBottom: "2.25rem",
            animation: "fadeUp 0.4s ease both",
            display: "block",
          }}
        >
          Dm<span style={{ color: "#a78bfa" }}>less</span>
        </Link>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "2rem", animation: "fadeUp 0.45s ease both" }}>
          <h1 style={{ fontSize: "1.6rem", fontWeight: 900, color: "#fff", letterSpacing: "-0.03em", marginBottom: "0.4rem" }}>
            Continue as
          </h1>
          <p style={{ fontSize: "0.9rem", color: "#8b949e", fontWeight: 300 }}>
            Choose how you'd like to proceed
          </p>
        </div>

        {/* Cards grid */}
        <div
          className="grid w-full gap-4 sm:grid-cols-2"
          style={{ animation: "fadeUp 0.5s ease both" }}
        >
          {/* Recruiter */}
          <Link to="/login/recruiter" style={{ textDecoration: "none" }}>
            <div className="role-card" style={{ padding: "1.75rem 1.25rem" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
                <div style={{
                  width: 58, height: 58,
                  background: "rgba(124,58,237,0.15)",
                  border: "1px solid rgba(139,92,246,0.35)",
                  borderRadius: 16,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Briefcase size={26} style={{ color: "#a78bfa" }} strokeWidth={1.8} />
                </div>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontSize: "1rem", fontWeight: 700, color: "#fff", marginBottom: "0.2rem" }}>Recruiter</p>
                  <p style={{ fontSize: "0.8rem", color: "#8b949e", fontWeight: 300 }}>Create tests & hire</p>
                </div>
              </div>
              {/* bottom accent bar */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
                background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.6), transparent)",
                opacity: 0, transition: "opacity 0.3s",
              }} className="card-bar" />
            </div>
          </Link>

          {/* Candidate */}
          <div
            className="role-card"
            style={{ padding: "1.75rem 1.25rem" }}
            onClick={() => setShowCandidateMsg(true)}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
              <div style={{
                width: 58, height: 58,
                background: "rgba(167,139,250,0.1)",
                border: "1px solid rgba(167,139,250,0.25)",
                borderRadius: 16,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <User size={26} style={{ color: "#c084fc" }} strokeWidth={1.8} />
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: "1rem", fontWeight: 700, color: "#fff", marginBottom: "0.2rem" }}>Candidate</p>
                <p style={{ fontSize: "0.8rem", color: "#8b949e", fontWeight: 300 }}>Take a test</p>
              </div>
            </div>
          </div>
        </div>

        {/* Candidate info message */}
        {showCandidateMsg && (
          <div style={{
            marginTop: "1.5rem",
            width: "100%",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(139,92,246,0.25)",
            borderRadius: 12,
            padding: "1rem 1.25rem",
            display: "flex", gap: "0.75rem", alignItems: "flex-start",
            animation: "popIn 0.3s ease both",
          }}>
            <div style={{
              width: 30, height: 30, flexShrink: 0,
              background: "rgba(124,58,237,0.12)",
              border: "1px solid rgba(139,92,246,0.3)",
              borderRadius: 8,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <User size={14} style={{ color: "#a78bfa" }} />
            </div>
            <p style={{ fontSize: "0.82rem", color: "#8b949e", lineHeight: 1.65, margin: 0 }}>
              Candidates don't need an account.{" "}
              <span style={{ color: "#a78bfa", fontWeight: 500 }}>
                Apply directly using the hiring link
              </span>{" "}
              shared by the recruiter.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
