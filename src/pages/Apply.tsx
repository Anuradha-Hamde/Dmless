import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, XCircle, Upload } from "lucide-react";

interface MCQ {
  question: string;
  options: string[];
  correctAnswer: number;
}

type Phase = "info" | "quiz" | "result";

export default function Apply() {
  const { jobId } = useParams<{ jobId: string }>();
  const { toast } = useToast();
  const [job, setJob] = useState<{ title: string; description: string; mcqs: MCQ[] } | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phase, setPhase] = useState<Phase>("info");
  const [currentQ, setCurrentQ] = useState(0);
  const [status, setStatus] = useState<"shortlisted" | "knocked_out" | null>(null);
  const [candidateId, setCandidateId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  useEffect(() => {
    async function fetchJob() {
      const { data } = await supabase.from("jobs").select("title, description, mcqs").eq("id", jobId!).single();
      if (data) setJob({ title: data.title, description: data.description, mcqs: data.mcqs as unknown as MCQ[] });
      setLoading(false);
    }
    fetchJob();
  }, [jobId]);

  const startQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data, error } = await supabase.from("candidates").insert({ job_id: jobId!, name, email, status: "pending" }).select("id").single();
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
      return;
    }
    setCandidateId(data.id);
    setPhase("quiz");
  };

  const handleAnswer = async (selectedIdx: number) => {
    const mcq = job!.mcqs[currentQ];
    if (selectedIdx !== mcq.correctAnswer) {
      await supabase.from("candidates").update({ status: "knocked_out" }).eq("id", candidateId!);
      setStatus("knocked_out");
      setPhase("result");
      return;
    }
    if (currentQ + 1 >= job!.mcqs.length) {
      await supabase.from("candidates").update({ status: "shortlisted" }).eq("id", candidateId!);
      setStatus("shortlisted");
      setPhase("result");
    } else {
      setCurrentQ((p) => p + 1);
    }
  };

  const handleResume = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const path = `${jobId}/${candidateId}/${file.name}`;
    const { error: uploadErr } = await supabase.storage.from("resumes").upload(path, file);
    if (uploadErr) {
      toast({ title: "Upload failed", description: uploadErr.message, variant: "destructive" });
      setUploading(false);
      return;
    }
    const { data: urlData } = supabase.storage.from("resumes").getPublicUrl(path);
    await supabase.from("candidates").update({ resume_url: urlData.publicUrl }).eq("id", candidateId!);
    setUploaded(true);
    setUploading(false);
  };

  // ── LOADING ──
  if (loading) return (
    <div style={{ display: "flex", minHeight: "100vh", alignItems: "center", justifyContent: "center", background: "#0d1117" }}>
      <div style={{
        width: 40, height: 40, borderRadius: "50%",
        border: "3px solid rgba(139,92,246,0.2)",
        borderTop: "3px solid #a78bfa",
        animation: "spin 0.9s linear infinite",
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  // ── NOT FOUND ──
  if (!job) return (
    <div style={{ display: "flex", minHeight: "100vh", alignItems: "center", justifyContent: "center", background: "#0d1117", color: "#8b949e", fontFamily: "Inter, sans-serif" }}>
      Job not found.
    </div>
  );

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-4 py-12"
      style={{ background: "#0d1117", fontFamily: "Inter, sans-serif", position: "relative", overflow: "hidden" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&display=swap');
        @keyframes fadeUp  { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
        @keyframes popIn   { from { opacity:0; transform:scale(0.95); } to { opacity:1; transform:scale(1); } }
        @keyframes blobPulse {
          0%   { transform:translate(-50%,-50%) scale(1);    opacity:0.7; }
          50%  { transform:translate(-48%,-52%) scale(1.08); opacity:1;   }
          100% { transform:translate(-52%,-48%) scale(0.94); opacity:0.7; }
        }
        .apply-input {
          background: rgba(255,255,255,0.05) !important;
          border: 1px solid rgba(139,92,246,0.25) !important;
          color: #fff !important;
          border-radius: 8px !important;
          font-size: 0.9rem !important;
          transition: border-color 0.2s, box-shadow 0.2s !important;
        }
        .apply-input::placeholder { color: rgba(255,255,255,0.22) !important; }
        .apply-input:focus {
          border-color: rgba(139,92,246,0.65) !important;
          box-shadow: 0 0 0 3px rgba(124,58,237,0.15) !important;
          outline: none !important;
        }
        .apply-label {
          color: rgba(255,255,255,0.7) !important;
          font-size: 0.82rem !important;
          font-weight: 500 !important;
        }
        .apply-card {
          background: rgba(255,255,255,0.03) !important;
          border: 1px solid rgba(139,92,246,0.2) !important;
          border-radius: 16px !important;
          backdrop-filter: blur(12px) !important;
          animation: fadeUp 0.45s ease both;
        }
        .opt-btn {
          width: 100%;
          display: flex; align-items: center; text-align: left;
          padding: 0.85rem 1rem;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(139,92,246,0.18);
          border-radius: 10px;
          color: #e2e8f0;
          font-size: 0.9rem;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s, transform 0.15s;
          gap: 0.75rem;
          font-family: Inter, sans-serif;
        }
        .opt-btn:hover {
          background: rgba(124,58,237,0.1);
          border-color: rgba(139,92,246,0.5);
          transform: translateX(3px);
        }
        .opt-letter {
          display: flex; align-items: center; justify-content: center;
          width: 30px; height: 30px; flex-shrink: 0;
          border-radius: 8px;
          background: rgba(124,58,237,0.15);
          border: 1px solid rgba(139,92,246,0.3);
          font-size: 0.75rem; font-weight: 700; color: #a78bfa;
        }
      `}</style>

      {/* Background blobs */}
      <div style={{
        position: "fixed", top: "40%", left: "50%",
        width: 550, height: 420,
        background: "radial-gradient(ellipse at center, rgba(124,58,237,0.35) 0%, rgba(109,40,217,0.15) 40%, transparent 70%)",
        borderRadius: "50%",
        animation: "blobPulse 6s ease-in-out infinite alternate",
        pointerEvents: "none", zIndex: 0,
      }} />
      <div style={{
        position: "fixed", top: "10%", right: "6%",
        width: 200, height: 200,
        background: "radial-gradient(circle, rgba(219,39,119,0.14) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none", zIndex: 0,
      }} />
      {/* starfield */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: `
          radial-gradient(1px 1px at 15% 20%, rgba(255,255,255,0.45) 0%, transparent 100%),
          radial-gradient(1px 1px at 65% 10%, rgba(255,255,255,0.35) 0%, transparent 100%),
          radial-gradient(1px 1px at 82% 55%, rgba(255,255,255,0.4)  0%, transparent 100%),
          radial-gradient(1px 1px at 6%  78%, rgba(255,255,255,0.28) 0%, transparent 100%),
          radial-gradient(1px 1px at 90% 25%, rgba(255,255,255,0.32) 0%, transparent 100%)
        `,
      }} />

      {/* Logo */}
      <span
        style={{
          fontSize: "1.6rem", fontWeight: 900, letterSpacing: "-0.03em",
          color: "#fff", marginBottom: "2rem",
          position: "relative", zIndex: 1,
          animation: "fadeUp 0.35s ease both",
        }}
      >
        Dm<span style={{ color: "#a78bfa" }}>less</span>
      </span>

      {/* ── PHASE: INFO ── */}
      {phase === "info" && (
        <Card className="apply-card w-full max-w-md" style={{ position: "relative", zIndex: 1 }}>
          <CardHeader style={{ paddingBottom: "1rem" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "0.4rem",
              fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em",
              textTransform: "uppercase", color: "#a78bfa",
              background: "rgba(124,58,237,0.1)", border: "1px solid rgba(139,92,246,0.25)",
              borderRadius: 100, padding: "0.25rem 0.75rem", marginBottom: "0.75rem",
              width: "fit-content",
            }}>
              Application
            </div>
            <CardTitle style={{ color: "#fff", fontSize: "1.25rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
              {job.title}
            </CardTitle>
            {job.description && (
              <CardDescription style={{ color: "#8b949e", fontSize: "0.875rem", lineHeight: 1.65, marginTop: "0.3rem" }}>
                {job.description}
              </CardDescription>
            )}
          </CardHeader>
          <CardContent>
            <form onSubmit={startQuiz} className="space-y-4">
              <div className="space-y-2">
                <Label className="apply-label">Full Name</Label>
                <Input className="apply-input" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" />
              </div>
              <div className="space-y-2">
                <Label className="apply-label">Email</Label>
                <Input className="apply-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@example.com" />
              </div>

              {/* info note */}
              <div style={{
                background: "rgba(124,58,237,0.08)",
                border: "1px solid rgba(139,92,246,0.2)",
                borderRadius: 8, padding: "0.65rem 0.85rem",
                fontSize: "0.78rem", color: "#8b949e", lineHeight: 1.6,
              }}>
                📋 You'll answer a short screening quiz. Make sure you're ready before starting.
              </div>

              <Button
                type="submit"
                className="w-full"
                style={{
                  background: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
                  color: "#fff", border: "none", borderRadius: 8,
                  fontWeight: 600, fontSize: "0.95rem", height: 44,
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
                Start Screening
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* ── PHASE: QUIZ ── */}
      {phase === "quiz" && (
        <Card className="apply-card w-full max-w-lg" style={{ position: "relative", zIndex: 1 }}>
          <CardHeader style={{ paddingBottom: "1.25rem" }}>
            {/* progress bar */}
            <div style={{ marginBottom: "1rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
                <span style={{ fontSize: "0.72rem", color: "#8b949e", fontWeight: 500 }}>
                  Question {currentQ + 1} of {job.mcqs.length}
                </span>
                <span style={{ fontSize: "0.72rem", color: "#a78bfa", fontWeight: 600 }}>
                  {Math.round(((currentQ) / job.mcqs.length) * 100)}% complete
                </span>
              </div>
              <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 100 }}>
                <div style={{
                  height: "100%", borderRadius: 100,
                  width: `${(currentQ / job.mcqs.length) * 100}%`,
                  background: "linear-gradient(90deg, #7c3aed, #a78bfa)",
                  transition: "width 0.4s ease",
                }} />
              </div>
            </div>

            <CardTitle style={{ color: "#fff", fontSize: "1.1rem", fontWeight: 700, lineHeight: 1.5, letterSpacing: "-0.01em" }}>
              {job.mcqs[currentQ].question}
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {job.mcqs[currentQ].options.map((opt, idx) => (
                <button key={idx} className="opt-btn" onClick={() => handleAnswer(idx)}>
                  <span className="opt-letter">{String.fromCharCode(65 + idx)}</span>
                  <span>{opt}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* ── PHASE: RESULT ── */}
      {phase === "result" && (
        <Card
          className="apply-card w-full max-w-md"
          style={{
            position: "relative", zIndex: 1,
            border: status === "shortlisted"
              ? "1px solid rgba(52,211,153,0.3) !important"
              : "1px solid rgba(248,113,113,0.3) !important",
            animation: "popIn 0.4s ease both",
          }}
        >
          <CardContent style={{ paddingTop: "2.5rem", paddingBottom: "2.5rem", textAlign: "center" }}>
            {status === "shortlisted" ? (
              <>
                {/* success icon */}
                <div style={{
                  width: 72, height: 72, margin: "0 auto 1.5rem",
                  background: "rgba(52,211,153,0.12)",
                  border: "1px solid rgba(52,211,153,0.35)",
                  borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <CheckCircle size={36} style={{ color: "#34d399" }} strokeWidth={1.8} />
                </div>

                <h2 style={{ fontSize: "1.5rem", fontWeight: 900, color: "#fff", letterSpacing: "-0.03em", marginBottom: "0.5rem" }}>
                  Congratulations!
                </h2>
                <p style={{ fontSize: "0.9rem", color: "#8b949e", lineHeight: 1.7, marginBottom: "1.75rem", maxWidth: 320, margin: "0 auto 1.75rem" }}>
                  You passed the screening. Upload your resume to complete your application.
                </p>

                {!uploaded ? (
                  <div>
                    <Label
                      htmlFor="resume"
                      style={{
                        display: "inline-flex", alignItems: "center", gap: "0.5rem",
                        background: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
                        color: "#fff", borderRadius: 8,
                        padding: "0.7rem 1.5rem",
                        fontSize: "0.875rem", fontWeight: 600,
                        cursor: uploading ? "not-allowed" : "pointer",
                        boxShadow: "0 0 18px rgba(124,58,237,0.4)",
                        opacity: uploading ? 0.6 : 1,
                        transition: "opacity 0.2s",
                      }}
                    >
                      {uploading ? (
                        <>
                          <div style={{
                            width: 14, height: 14, borderRadius: "50%",
                            border: "2px solid rgba(255,255,255,0.3)",
                            borderTop: "2px solid #fff",
                            animation: "spin 0.8s linear infinite",
                          }} />
                          Uploading...
                        </>
                      ) : (
                        <><Upload size={15} /> Upload Resume (PDF)</>
                      )}
                    </Label>
                    <input id="resume" type="file" accept=".pdf" className="hidden" onChange={handleResume} disabled={uploading} />
                  </div>
                ) : (
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: "0.5rem",
                    background: "rgba(52,211,153,0.12)",
                    border: "1px solid rgba(52,211,153,0.3)",
                    borderRadius: 100, padding: "0.5rem 1.1rem",
                    fontSize: "0.85rem", fontWeight: 600, color: "#34d399",
                  }}>
                    <CheckCircle size={14} /> Resume uploaded successfully!
                  </div>
                )}
              </>
            ) : (
              <>
                {/* failure icon */}
                <div style={{
                  width: 72, height: 72, margin: "0 auto 1.5rem",
                  background: "rgba(248,113,113,0.1)",
                  border: "1px solid rgba(248,113,113,0.3)",
                  borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <XCircle size={36} style={{ color: "#f87171" }} strokeWidth={1.8} />
                </div>

                <h2 style={{ fontSize: "1.5rem", fontWeight: 900, color: "#fff", letterSpacing: "-0.03em", marginBottom: "0.5rem" }}>
                  Not this time
                </h2>
                <p style={{ fontSize: "0.9rem", color: "#8b949e", lineHeight: 1.7, maxWidth: 300, margin: "0 auto" }}>
                  Unfortunately, you didn't pass the screening. Better luck next time!
                </p>
              </>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
