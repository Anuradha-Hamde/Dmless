import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function RecruiterAuth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        await signIn(email, password);
      } else {
        await signUp(email, password);
      }
      navigate("/dashboard");
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="grid min-h-screen lg:grid-cols-2"
      style={{ background: "#0d1117", fontFamily: "Inter, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&display=swap');
        @keyframes blobPulse {
          0%   { transform: translate(-50%,-50%) scale(1);    opacity: 0.8; }
          50%  { transform: translate(-48%,-52%) scale(1.1);  opacity: 1;   }
          100% { transform: translate(-52%,-48%) scale(0.95); opacity: 0.75;}
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .auth-input {
          background: rgba(255,255,255,0.05) !important;
          border: 1px solid rgba(139,92,246,0.25) !important;
          color: #fff !important;
          border-radius: 8px !important;
          transition: border-color 0.2s, box-shadow 0.2s !important;
          font-size: 0.9rem !important;
        }
        .auth-input::placeholder { color: rgba(255,255,255,0.25) !important; }
        .auth-input:focus {
          border-color: rgba(139,92,246,0.7) !important;
          box-shadow: 0 0 0 3px rgba(124,58,237,0.15) !important;
          outline: none !important;
        }
        .auth-label {
          color: rgba(255,255,255,0.7) !important;
          font-size: 0.85rem !important;
          font-weight: 500 !important;
        }
        .auth-card {
          background: rgba(255,255,255,0.03) !important;
          border: 1px solid rgba(139,92,246,0.2) !important;
          border-radius: 16px !important;
          backdrop-filter: blur(16px) !important;
          box-shadow: 0 0 60px rgba(124,58,237,0.08), 0 24px 64px rgba(0,0,0,0.4) !important;
          animation: fadeUp 0.5s ease both;
        }
        .auth-card .card-title {
          color: #fff !important;
          font-size: 1.4rem !important;
          font-weight: 700 !important;
          letter-spacing: -0.02em !important;
        }
        .auth-card .card-desc {
          color: #8b949e !important;
          font-size: 0.875rem !important;
        }
      `}</style>

      {/* ── LEFT BRANDING PANEL ── */}
      <div
        className="hidden lg:flex flex-col items-center justify-center relative overflow-hidden"
        style={{ background: "#0d1117" }}
      >
        {/* starfield */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              radial-gradient(1px 1px at 15% 25%, rgba(255,255,255,0.55) 0%, transparent 100%),
              radial-gradient(1px 1px at 60% 10%, rgba(255,255,255,0.4)  0%, transparent 100%),
              radial-gradient(1px 1px at 80% 55%, rgba(255,255,255,0.45) 0%, transparent 100%),
              radial-gradient(1px 1px at 8%  75%, rgba(255,255,255,0.3)  0%, transparent 100%),
              radial-gradient(1px 1px at 92% 30%, rgba(255,255,255,0.4)  0%, transparent 100%),
              radial-gradient(1px 1px at 35% 90%, rgba(255,255,255,0.3)  0%, transparent 100%),
              radial-gradient(1px 1px at 55% 50%, rgba(255,255,255,0.5)  0%, transparent 100%)
            `,
          }}
        />

        {/* purple glow blob */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "50%", left: "50%",
            width: 520, height: 420,
            background: "radial-gradient(ellipse at center, rgba(124,58,237,0.45) 0%, rgba(109,40,217,0.2) 40%, transparent 70%)",
            borderRadius: "50%",
            animation: "blobPulse 6s ease-in-out infinite alternate",
          }}
        />

        {/* pink accent blob */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "15%", right: "10%",
            width: 220, height: 220,
            background: "radial-gradient(circle, rgba(219,39,119,0.18) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />

        {/* bottom-left accent */}
        <div
          className="absolute pointer-events-none"
          style={{
            bottom: "10%", left: "5%",
            width: 180, height: 180,
            background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />

        {/* content */}
        <div className="relative z-10 text-center px-10" style={{ animation: "fadeUp 0.6s ease both" }}>
          <Link
            to="/"
            style={{
              fontSize: "3.5rem", fontWeight: 900,
              letterSpacing: "-0.04em", color: "#fff",
              textDecoration: "none", display: "block", marginBottom: "0.1em",
            }}
          >
            Dm<span style={{ color: "#a78bfa" }}>less</span>
          </Link>

          {/* divider line */}
          <div
            style={{
              width: 48, height: 2, margin: "1.25rem auto",
              background: "linear-gradient(90deg, #7c3aed, #c084fc)",
              borderRadius: 4,
            }}
          />

          <p
            style={{
              maxWidth: 280, textAlign: "center",
              color: "#8b949e", fontSize: "1rem",
              fontWeight: 300, lineHeight: 1.75,
              margin: "0 auto",
            }}
          >
            The smarter way to screen candidates before you ever read a resume.
          </p>

          {/* feature pills */}
          <div
            style={{
              marginTop: "2.5rem",
              display: "flex", flexDirection: "column", gap: "0.75rem",
              alignItems: "center",
            }}
          >
            {["✦  No cold DMs", "✦  Skill-first screening", "✦  Zero hiring noise"].map((item) => (
              <div
                key={item}
                style={{
                  fontSize: "0.8rem", fontWeight: 500,
                  color: "rgba(167,139,250,0.85)",
                  background: "rgba(124,58,237,0.1)",
                  border: "1px solid rgba(139,92,246,0.2)",
                  borderRadius: 100, padding: "0.3rem 1rem",
                  letterSpacing: "0.03em",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT FORM PANEL ── */}
      <div
        className="flex items-center justify-center px-4"
        style={{ background: "#0d1117", position: "relative" }}
      >
        {/* subtle right-side glow */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "30%", right: "-10%",
            width: 350, height: 350,
            background: "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />

        <Card className="auth-card w-full max-w-md" style={{ padding: "0.5rem" }}>
          <CardHeader style={{ paddingBottom: "1.25rem" }}>
            {/* mobile logo */}
            <Link
              to="/"
              className="lg:hidden mb-3 block"
              style={{ fontSize: "1.6rem", fontWeight: 900, letterSpacing: "-0.03em", color: "#fff", textDecoration: "none" }}
            >
              Dm<span style={{ color: "#a78bfa" }}>less</span>
            </Link>

            {/* tab switcher */}
            <div
              style={{
                display: "flex",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(139,92,246,0.15)",
                borderRadius: 10, padding: 4,
                marginBottom: "1.25rem",
              }}
            >
              {["Sign In", "Sign Up"].map((tab) => {
                const active = tab === "Sign In" ? isLogin : !isLogin;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setIsLogin(tab === "Sign In")}
                    style={{
                      flex: 1, padding: "0.5rem",
                      borderRadius: 7, border: "none",
                      fontSize: "0.875rem", fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.2s",
                      background: active ? "rgba(124,58,237,0.85)" : "transparent",
                      color: active ? "#fff" : "#8b949e",
                      boxShadow: active ? "0 0 12px rgba(124,58,237,0.4)" : "none",
                    }}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <CardTitle className="card-title" style={{ color: "#fff", fontSize: "1.4rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
              {isLogin ? "Welcome back" : "Create an account"}
            </CardTitle>
            <CardDescription className="card-desc" style={{ color: "#8b949e", fontSize: "0.875rem" }}>
              {isLogin ? "Sign in to your recruiter dashboard" : "Start screening candidates today"}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="auth-label" style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.85rem", fontWeight: 500 }}>
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="auth-input"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="auth-label" style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.85rem", fontWeight: 500 }}>
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  minLength={6}
                  className="auth-input"
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={loading}
                style={{
                  background: loading
                    ? "rgba(124,58,237,0.5)"
                    : "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  height: 44,
                  boxShadow: loading ? "none" : "0 0 20px rgba(124,58,237,0.45)",
                  transition: "box-shadow 0.2s, transform 0.2s",
                  cursor: loading ? "not-allowed" : "pointer",
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 32px rgba(124,58,237,0.65)";
                    (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
                  }
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 20px rgba(124,58,237,0.45)";
                  (e.currentTarget as HTMLButtonElement).style.transform = "";
                }}
              >
                {loading ? (
                  <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: "center" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: "spin 1s linear infinite" }}>
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Please wait...
                  </span>
                ) : isLogin ? "Sign In" : "Sign Up"}
              </Button>

              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </form>

            <p
              className="mt-5 text-center text-sm"
              style={{ color: "#8b949e" }}
            >
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                style={{
                  background: "none", border: "none",
                  color: "#a78bfa", fontWeight: 600,
                  cursor: "pointer", fontSize: "0.875rem",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#c084fc")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#a78bfa")}
              >
                {isLogin ? "Sign up" : "Sign in"}
              </button>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
