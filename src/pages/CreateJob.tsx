import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, ArrowRight, CheckCircle, FileText, HelpCircle } from "lucide-react";

interface MCQ {
  question: string;
  options: string[];
  correctAnswer: number;
}

export default function CreateJob() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [mcqCount, setMcqCount] = useState(3);
  const [mcqs, setMcqs] = useState<MCQ[]>([]);
  const [step, setStep] = useState<"info" | "mcqs">("info");
  const [saving, setSaving] = useState(false);

  const handleInfoNext = () => {
    if (!title.trim()) return;
    const count = Math.max(1, Math.min(20, mcqCount));
    setMcqs(Array.from({ length: count }, () => ({ question: "", options: ["", "", "", ""], correctAnswer: 0 })));
    setStep("mcqs");
  };

  const updateMCQ = (idx: number, field: string, value: any) => {
    setMcqs((prev) => prev.map((m, i) => (i === idx ? { ...m, [field]: value } : m)));
  };

  const updateOption = (mcqIdx: number, optIdx: number, value: string) => {
    setMcqs((prev) =>
      prev.map((m, i) =>
        i === mcqIdx ? { ...m, options: m.options.map((o, j) => (j === optIdx ? value : o)) } : m
      )
    );
  };

  const handleSubmit = async () => {
    const incomplete = mcqs.some((m) => !m.question.trim() || m.options.some((o) => !o.trim()));
    if (incomplete) {
      toast({ title: "Incomplete", description: "Fill in all questions and options.", variant: "destructive" });
      return;
    }
    setSaving(true);
    const { error } = await supabase.from("jobs").insert({
      title,
      description,
      mcq_count: mcqs.length,
      mcqs: mcqs as any,
      recruiter_id: user!.id,
    });
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Hiring link created!" });
      navigate("/dashboard");
    }
    setSaving(false);
  };

  return (
    <div className="min-h-screen" style={{ background: "#0d1117", fontFamily: "Inter, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes spin   { to { transform: rotate(360deg); } }

        .cj-input {
          background: rgba(255,255,255,0.05) !important;
          border: 1px solid rgba(139,92,246,0.25) !important;
          color: #fff !important;
          border-radius: 8px !important;
          font-size: 0.9rem !important;
          transition: border-color 0.2s, box-shadow 0.2s !important;
        }
        .cj-input::placeholder { color: rgba(255,255,255,0.22) !important; }
        .cj-input:focus {
          border-color: rgba(139,92,246,0.65) !important;
          box-shadow: 0 0 0 3px rgba(124,58,237,0.15) !important;
          outline: none !important;
        }
        .cj-textarea {
          width: 100%; min-height: 100px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(139,92,246,0.25);
          border-radius: 8px;
          color: #fff;
          font-size: 0.9rem;
          padding: 0.65rem 0.85rem;
          resize: vertical;
          font-family: Inter, sans-serif;
          transition: border-color 0.2s, box-shadow 0.2s;
          outline: none;
        }
        .cj-textarea::placeholder { color: rgba(255,255,255,0.22); }
        .cj-textarea:focus {
          border-color: rgba(139,92,246,0.65);
          box-shadow: 0 0 0 3px rgba(124,58,237,0.15);
        }
        .cj-label {
          color: rgba(255,255,255,0.7) !important;
          font-size: 0.82rem !important;
          font-weight: 500 !important;
          letter-spacing: 0.02em !important;
        }
        .cj-card {
          background: rgba(255,255,255,0.03) !important;
          border: 1px solid rgba(139,92,246,0.18) !important;
          border-radius: 14px !important;
          animation: fadeUp 0.45s ease both;
        }
        .cj-card:hover {
          border-color: rgba(139,92,246,0.32) !important;
        }
        .cj-card-title {
          color: #fff !important;
          font-size: 1rem !important;
          font-weight: 700 !important;
          letter-spacing: -0.02em !important;
        }
        .cj-radio-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.5rem 0.65rem;
          border-radius: 8px;
          border: 1px solid rgba(139,92,246,0.12);
          background: rgba(255,255,255,0.02);
          transition: border-color 0.2s, background 0.2s;
        }
        .cj-radio-row:has([data-state=checked]) {
          border-color: rgba(139,92,246,0.5);
          background: rgba(124,58,237,0.08);
        }
        .cj-radio-row:hover {
          border-color: rgba(139,92,246,0.3);
        }

        /* override RadioGroupItem to purple */
        [data-state=checked].radio-item {
          background: #ffffff !important;
          border-color: #7c3aed !important;
        }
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

      <main className="container mx-auto px-4 py-10" style={{ maxWidth: 680 }}>

        {/* Page header + stepper */}
        <div style={{ marginBottom: "2rem", animation: "fadeUp 0.4s ease both" }}>
          <p style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#a78bfa", marginBottom: "0.3rem" }}>
            New Position
          </p>
          <h1 style={{ fontSize: "1.9rem", fontWeight: 900, color: "#fff", letterSpacing: "-0.03em", marginBottom: "1.5rem" }}>
            Create Hiring Link
          </h1>

          {/* Stepper */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            {[
              { label: "Job Details", icon: FileText, key: "info" },
              { label: "Add Questions", icon: HelpCircle, key: "mcqs" },
            ].map((s, i) => {
              const active = step === s.key;
              const done = step === "mcqs" && s.key === "info";
              return (
                <div key={s.key} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: 8,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: done ? "rgba(52,211,153,0.15)" : active ? "rgba(124,58,237,0.25)" : "rgba(255,255,255,0.04)",
                      border: done ? "1px solid rgba(52,211,153,0.4)" : active ? "1px solid rgba(139,92,246,0.5)" : "1px solid rgba(255,255,255,0.08)",
                      transition: "all 0.3s",
                    }}>
                      {done
                        ? <CheckCircle size={14} style={{ color: "#34d399" }} />
                        : <s.icon size={13} style={{ color: active ? "#a78bfa" : "#555" }} />
                      }
                    </div>
                    <span style={{ fontSize: "0.8rem", fontWeight: 500, color: active ? "#fff" : done ? "#34d399" : "#555" }}>
                      {s.label}
                    </span>
                  </div>
                  {i < 1 && (
                    <div style={{ width: 32, height: 1, background: step === "mcqs" ? "rgba(139,92,246,0.5)" : "rgba(255,255,255,0.08)", margin: "0 0.25rem" }} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── STEP 1: INFO ── */}
        {step === "info" && (
          <Card className="cj-card">
            <CardHeader style={{ paddingBottom: "0.5rem" }}>
              <CardTitle className="cj-card-title" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <FileText size={16} style={{ color: "#a78bfa" }} /> Job Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label className="cj-label">Job Role</Label>
                <Input
                  className="cj-input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Frontend Developer"
                />
              </div>

              <div className="space-y-2">
                <Label className="cj-label">Job Description</Label>
                <textarea
                  className="cj-textarea"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the role..."
                />
              </div>

              <div className="space-y-2">
                <Label className="cj-label">Number of MCQs</Label>
                <Input
                  className="cj-input"
                  type="number"
                  min={1}
                  max={20}
                  value={mcqCount}
                  onChange={(e) => setMcqCount(Number(e.target.value))}
                  style={{ maxWidth: 120 }}
                />
                <p style={{ fontSize: "0.75rem", color: "#8b949e", marginTop: "0.25rem" }}>
                  Between 1 and 20 questions.
                </p>
              </div>

              <Button
                onClick={handleInfoNext}
                disabled={!title.trim()}
                className="gap-2"
                style={{
                  background: title.trim()
                    ? "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)"
                    : "rgba(124,58,237,0.3)",
                  color: "#fff", border: "none", borderRadius: 8,
                  fontWeight: 600, fontSize: "0.9rem",
                  boxShadow: title.trim() ? "0 0 18px rgba(124,58,237,0.4)" : "none",
                  transition: "box-shadow 0.2s, transform 0.2s",
                  cursor: title.trim() ? "pointer" : "not-allowed",
                }}
              >
                Next: Add Questions <ArrowRight size={15} />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* ── STEP 2: MCQs ── */}
        {step === "mcqs" && (
          <div className="space-y-4">
            {mcqs.map((mcq, idx) => (
              <Card
                key={idx}
                className="cj-card"
                style={{ animationDelay: `${idx * 60}ms` }}
              >
                <CardHeader style={{ paddingBottom: "0.5rem" }}>
                  <CardTitle className="cj-card-title" style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <div style={{
                      width: 26, height: 26, borderRadius: 7,
                      background: "rgba(124,58,237,0.15)",
                      border: "1px solid rgba(139,92,246,0.3)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "0.72rem", fontWeight: 700, color: "#a78bfa",
                    }}>
                      {idx + 1}
                    </div>
                    Question {idx + 1}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    className="cj-input"
                    value={mcq.question}
                    onChange={(e) => updateMCQ(idx, "question", e.target.value)}
                    placeholder="Enter your question"
                  />

                  <RadioGroup
                    value={String(mcq.correctAnswer)}
                    onValueChange={(v) => updateMCQ(idx, "correctAnswer", Number(v))}
                    className="space-y-2"
                  >
                    {mcq.options.map((opt, optIdx) => (
                      <div key={optIdx} className="cj-radio-row">
                        <RadioGroupItem
                          value={String(optIdx)}
                          id={`q${idx}-o${optIdx}`}
                          style={{ flexShrink: 0 }}
                        />
                        <span style={{
                          fontSize: "0.72rem", fontWeight: 700,
                          color: "#a78bfa", minWidth: 18, textAlign: "center",
                        }}>
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <Input
                          value={opt}
                          onChange={(e) => updateOption(idx, optIdx, e.target.value)}
                          placeholder={`Option ${String.fromCharCode(65 + optIdx)}`}
                          className="cj-input flex-1"
                          style={{ border: "none !important", background: "transparent !important", boxShadow: "none !important", padding: "0 !important" }}
                        />
                      </div>
                    ))}
                  </RadioGroup>

                  <p style={{ fontSize: "0.72rem", color: "#8b949e", display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <CheckCircle size={11} style={{ color: "#34d399" }} />
                    Select the radio button next to the correct answer.
                  </p>
                </CardContent>
              </Card>
            ))}

            <div style={{ display: "flex", gap: "0.75rem", paddingTop: "0.5rem" }}>
              <Button
                variant="outline"
                onClick={() => setStep("info")}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(139,92,246,0.25)",
                  color: "#a78bfa", borderRadius: 8, fontWeight: 500,
                  display: "flex", alignItems: "center", gap: "0.4rem",
                }}
              >
                <ArrowLeft size={14} /> Back
              </Button>

              <Button
                onClick={handleSubmit}
                disabled={saving}
                style={{
                  flex: 1,
                  background: saving
                    ? "rgba(124,58,237,0.4)"
                    : "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
                  color: "#fff", border: "none", borderRadius: 8,
                  fontWeight: 600, fontSize: "0.9rem",
                  boxShadow: saving ? "none" : "0 0 20px rgba(124,58,237,0.4)",
                  cursor: saving ? "not-allowed" : "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem",
                }}
              >
                {saving ? (
                  <>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: "spin 1s linear infinite" }}>
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Saving...
                  </>
                ) : (
                  <><CheckCircle size={15} /> Create Hiring Link</>
                )}
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
