import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Shield, Zap, Users } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const TYPING_PHRASES = ["No DMs.", "No Noise.", "Just Talent."];

function useTypingEffect(phrases: string[], speed = 80, pause = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setPhraseIdx((i) => (i + 1) % phrases.length);
    }
    setDisplayed(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, phraseIdx, phrases, speed, pause]);

  return displayed;
}

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible] as const;
}

const features = [
  {
    icon: Zap,
    title: "Create a test",
    desc: "Build MCQ-based knockout screening in minutes. Set the bar, not the bias.",
  },
  {
    icon: Users,
    title: "Share a link",
    desc: "Send one hiring link. Candidates self-screen — no logins, no friction.",
  },
  {
    icon: Shield,
    title: "Review winners",
    desc: "Only see resumes from candidates who passed. Zero noise, all signal.",
  },
];

function FeatureCard({
  icon: Icon,
  title,
  desc,
  delay,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
  delay: number;
}) {
  const [ref, visible] = useScrollReveal();
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(36px)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(139,92,246,0.18)",
        borderRadius: "14px",
        padding: "2rem 1.75rem",
        position: "relative",
        overflow: "hidden",
        backdropFilter: "blur(8px)",
        cursor: "default",
      }}
      className="group hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] transition-all duration-300"
    >
      {/* top glow on hover */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(139,92,246,0.1),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div
        style={{
          width: 44,
          height: 44,
          background: "rgba(124,58,237,0.15)",
          border: "1px solid rgba(139,92,246,0.25)",
          borderRadius: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "1.1rem",
          color: "#a78bfa",
        }}
      >
        <Icon size={22} strokeWidth={1.8} />
      </div>
      <h3
        style={{
          fontSize: "1.05rem",
          fontWeight: 700,
          color: "#fff",
          marginBottom: "0.5rem",
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </h3>
      <p style={{ fontSize: "0.9rem", fontWeight: 300, lineHeight: 1.7, color: "#8b949e" }}>
        {desc}
      </p>
    </div>
  );
}

const Index = () => {
  const typed = useTypingEffect(TYPING_PHRASES);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="min-h-screen"
      style={{ background: "#0d1117", color: "#fff", fontFamily: "Inter, sans-serif", overflowX: "hidden" }}
    >
      {/* Global styles injected inline */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&display=swap');
        @keyframes blobPulse {
          0%   { transform: translate(-50%,-50%) scale(1);    opacity: 0.8; }
          50%  { transform: translate(-48%,-52%) scale(1.08); opacity: 1;   }
          100% { transform: translate(-52%,-48%) scale(0.95); opacity: 0.75;}
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes tagPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }
        @keyframes scrollPulse { 0%,100%{opacity:0.5;transform:scaleY(1)} 50%{opacity:1;transform:scaleY(1.2)} }
        .dmless-cursor {
          display: inline-block;
          width: 3px; height: 0.8em;
          background: #a78bfa;
          margin-left: 2px;
          vertical-align: middle;
          border-radius: 2px;
          animation: blink 1s step-end infinite;
        }
        .dmless-tag-dot {
          width: 6px; height: 6px;
          background: #a78bfa;
          border-radius: 50%;
          animation: tagPulse 2s ease-in-out infinite;
        }
        .dmless-scroll-line {
          width: 1px; height: 36px;
          background: linear-gradient(to bottom, rgba(139,92,246,0.6), transparent);
          animation: scrollPulse 2s ease-in-out infinite;
        }
      `}</style>

      {/* ── NAV ── */}
      <nav
        className="fixed top-0 z-50 w-full flex items-center justify-between px-10 h-16 transition-all duration-300"
        style={
          scrolled
            ? { background: "rgba(13,17,23,0.85)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(139,92,246,0.15)" }
            : { background: "transparent" }
        }
      >
        <span style={{ fontSize: "1.4rem", fontWeight: 900, letterSpacing: "-0.03em", color: "#fff" }}>
          Dm<span style={{ color: "#a78bfa" }}>less</span>
        </span>
        <Link to="/login">
          <Button
            variant="outline"
            size="sm"
            style={{
              background: "rgba(139,92,246,0.08)",
              border: "1px solid rgba(139,92,246,0.4)",
              color: "#a78bfa",
              borderRadius: 6,
            }}
          >
            Login
          </Button>
        </Link>
      </nav>

      {/* ── HERO ── */}
      <section
        className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center"
        style={{ paddingTop: "7rem", paddingBottom: "5rem", overflow: "hidden" }}
      >
        {/* starfield */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              radial-gradient(1px 1px at 20% 30%, rgba(255,255,255,0.6) 0%, transparent 100%),
              radial-gradient(1px 1px at 55% 15%, rgba(255,255,255,0.4) 0%, transparent 100%),
              radial-gradient(1px 1px at 75% 60%, rgba(255,255,255,0.5) 0%, transparent 100%),
              radial-gradient(1px 1px at 10% 70%, rgba(255,255,255,0.3) 0%, transparent 100%),
              radial-gradient(1px 1px at 90% 20%, rgba(255,255,255,0.4) 0%, transparent 100%),
              radial-gradient(1px 1px at 40% 85%, rgba(255,255,255,0.3) 0%, transparent 100%)
            `,
          }}
        />

        {/* purple glow blob */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "38%", left: "50%",
            width: 700, height: 480,
            background: "radial-gradient(ellipse at center, rgba(124,58,237,0.48) 0%, rgba(109,40,217,0.22) 35%, transparent 70%)",
            borderRadius: "50%",
            animation: "blobPulse 6s ease-in-out infinite alternate",
            zIndex: 0,
          }}
        />

        {/* pink accent */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "10%", right: "5%",
            width: 280, height: 280,
            background: "radial-gradient(circle, rgba(219,39,119,0.18) 0%, transparent 70%)",
            borderRadius: "50%",
            zIndex: 0,
          }}
        />

        {/* content */}
        <div className="relative z-10 max-w-3xl">
          {/* tag */}
          <div
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              fontSize: "0.78rem", fontWeight: 500, letterSpacing: "0.1em",
              textTransform: "uppercase", color: "#a78bfa",
              background: "rgba(124,58,237,0.12)",
              border: "1px solid rgba(139,92,246,0.3)",
              borderRadius: 100, padding: "0.35rem 1rem",
              marginBottom: "2rem",
            }}
          >
            <span className="dmless-tag-dot" />
            Hiring, Reimagined
          </div>

          {/* headline */}
          <h1
            className="mb-6"
            style={{
              fontSize: "clamp(2.8rem, 7vw, 5rem)",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.04em",
              color: "#fff",
            }}
          >
            Hire smarter.
            <br />
            <span
              style={{
                display: "block",
                background: "linear-gradient(135deg, #a78bfa 0%, #c084fc 50%, #db2777 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                minHeight: "1.15em",
              }}
            >
              {typed}
              <span className="dmless-cursor" />
            </span>
          </h1>

          <p
            className="mb-10 mx-auto"
            style={{ maxWidth: 520, fontSize: "1.1rem", fontWeight: 300, lineHeight: 1.75, color: "#8b949e" }}
          >
            Create knockout screening tests, share a link, and only review resumes from candidates who actually qualify.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/login/recruiter">
              <Button
                size="lg"
                className="gap-2"
                style={{
                  background: "#7c3aed",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  fontWeight: 600,
                  boxShadow: "0 0 24px rgba(124,58,237,0.5)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 36px rgba(124,58,237,0.7)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform = "";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 24px rgba(124,58,237,0.5)";
                }}
              >
                Get Started <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="#features">
              <Button
                size="lg"
                variant="outline"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "rgba(255,255,255,0.8)",
                  borderRadius: 8,
                  fontWeight: 500,
                }}
              >
                Learn More
              </Button>
            </a>
          </div>
        </div>

        {/* scroll hint */}
        <div
          className="relative z-10 flex flex-col items-center gap-2 mt-16"
          style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase" }}
        >
          <div className="dmless-scroll-line" />
          scroll
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section
        id="features"
        className="relative py-24"
        style={{ background: "#0d1117" }}
      >
        {/* top divider glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: 600, height: 1,
            background: "linear-gradient(90deg, transparent, #8b5cf6, transparent)",
          }}
        />

        <div className="container mx-auto px-4">
          <p
            style={{
              textAlign: "center", fontSize: "0.72rem", fontWeight: 600,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: "#a78bfa", marginBottom: "0.85rem",
            }}
          >
            How it works
          </p>
          <h2
            className="mb-14 text-center"
            style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)", fontWeight: 900, letterSpacing: "-0.03em", color: "#fff" }}
          >
            Three steps to{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #c084fc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              better hires
            </span>
          </h2>

          <div className="grid gap-5 md:grid-cols-3">
            {features.map(({ icon, title, desc }, i) => (
              <FeatureCard key={title} icon={icon} title={title} desc={desc} delay={i * 120} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section
        className="relative py-24 text-center overflow-hidden"
        style={{ background: "#161b22" }}
      >
        {/* top glow line */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: 800, height: 1,
            background: "linear-gradient(90deg, transparent, #8b5cf6, transparent)",
          }}
        />
        {/* blob */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "50%", left: "50%",
            width: 600, height: 400,
            background: "radial-gradient(ellipse at center, rgba(124,58,237,0.28) 0%, rgba(109,40,217,0.12) 40%, transparent 70%)",
            borderRadius: "50%",
            animation: "blobPulse 7s ease-in-out infinite alternate",
            zIndex: 0,
          }}
        />
        <div className="relative z-10 container mx-auto px-4">
          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 900,
              color: "#fff", letterSpacing: "-0.03em", marginBottom: "1rem",
            }}
          >
            Ready to cut the noise?
          </h2>
          <p style={{ color: "#8b949e", fontSize: "1rem", fontWeight: 300, marginBottom: "2.25rem", lineHeight: 1.7 }}>
            Join recruiters who hire on merit, not messaging volume.
          </p>
          <Link to="/login/recruiter">
            <Button
              size="lg"
              className="gap-2"
              style={{
                background: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                fontWeight: 600,
                boxShadow: "0 0 28px rgba(124,58,237,0.5)",
              }}
            >
              Start for free <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="py-8 text-center text-sm"
        style={{
          background: "#0d1117",
          color: "rgba(255,255,255,0.2)",
          borderTop: "1px solid rgba(139,92,246,0.1)",
          letterSpacing: "0.04em",
          fontWeight: 300,
        }}
      >
        © {new Date().getFullYear()} Dmless. All rights reserved.
      </footer>
    </div>
  );
};

export default Index;
