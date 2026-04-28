import {
  ArrowRight,
  Bot,
  ExternalLink,
  Linkedin,
  PenLine,
  Sparkles,
  Twitter,
  Workflow,
  Zap,
} from "lucide-react";

const tools = [
  { name: "Claude", color: "text-orange-400 border-orange-400/30 bg-orange-400/10" },
  { name: "Cursor", color: "text-blue-400 border-blue-400/30 bg-blue-400/10" },
  { name: "ChatGPT", color: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10" },
  { name: "v0", color: "text-white border-white/20 bg-white/5" },
  { name: "Lovable", color: "text-pink-400 border-pink-400/30 bg-pink-400/10" },
  { name: "Perplexity", color: "text-violet-400 border-violet-400/30 bg-violet-400/10" },
  { name: "n8n", color: "text-red-400 border-red-400/30 bg-red-400/10" },
  { name: "Make", color: "text-purple-400 border-purple-400/30 bg-purple-400/10" },
  { name: "Zapier", color: "text-orange-300 border-orange-300/30 bg-orange-300/10" },
  { name: "Midjourney", color: "text-cyan-400 border-cyan-400/30 bg-cyan-400/10" },
  { name: "Notion AI", color: "text-zinc-300 border-zinc-300/30 bg-zinc-300/10" },
  { name: "ElevenLabs", color: "text-yellow-400 border-yellow-400/30 bg-yellow-400/10" },
];

const projects = [
  {
    title: "AI Personal Brand Site",
    desc: "This site. Designed, built, and deployed in a single session using Claude and Cursor. Vibe coded from zero to production.",
    tags: ["Next.js", "Claude", "Cursor"],
    status: "Live",
  },
  {
    title: "Content Automation Pipeline",
    desc: "End-to-end workflow that drafts, reviews, and schedules LinkedIn and X posts with AI — cutting content creation time by 80%.",
    tags: ["n8n", "Claude API", "Zapier"],
    status: "In use",
  },
  {
    title: "Daily AI News Briefing",
    desc: "Automated pipeline that monitors AI sources, summarises with Claude, and delivers a personal briefing every morning.",
    tags: ["Claude API", "Perplexity", "n8n"],
    status: "In use",
  },
];

export default function HomePage() {
  return (
    <div className="pt-16">

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-40" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl orb-1 pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-600/15 rounded-full blur-3xl orb-2 pointer-events-none" />

        <div className="relative z-10 container mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm mb-8">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open to AI roles &amp; collaborations</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6">
            I automate everything I can.
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Then I automate the automation.
            </span>
          </h1>

          <p className="text-zinc-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            AI enthusiast, vibe coder, and automation builder. I follow every model drop, ship with
            the latest tools, and post about it daily on{" "}
            <span className="text-white font-medium">LinkedIn</span> and{" "}
            <span className="text-white font-medium">X</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://www.linkedin.com/in/thierry-de-belder/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition w-full sm:w-auto justify-center"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a
              href="https://x.com/Thierry_DeBe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-sm transition w-full sm:w-auto justify-center border border-white/10"
            >
              <Twitter className="w-4 h-4" />
              X (Twitter)
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold text-sm transition w-full sm:w-auto justify-center"
            >
              Get in touch
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── PILLARS ──────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-cyan-400 text-sm font-medium uppercase tracking-widest mb-3">
              What I&apos;m about
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">Three things I do every day</h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-violet-500/40 hover:bg-violet-500/5 transition group">
              <div className="w-11 h-11 rounded-xl bg-violet-500/20 flex items-center justify-center mb-5 group-hover:bg-violet-500/30 transition">
                <Bot className="w-5 h-5 text-violet-400" />
              </div>
              <h3 className="font-semibold text-lg text-white mb-2">Vibe Coding with AI</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Building real products with Claude, Cursor, v0, and Lovable. From idea to deployed
                app with zero friction — shipping fast, learning faster.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-cyan-500/40 hover:bg-cyan-500/5 transition group">
              <div className="w-11 h-11 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-5 group-hover:bg-cyan-500/30 transition">
                <Workflow className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="font-semibold text-lg text-white mb-2">AI Automation</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Workflows, agents, and pipelines with n8n, Make, and Zapier. If it&apos;s
                repetitive, I&apos;m automating it — then using the time saved to automate more.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-blue-500/40 hover:bg-blue-500/5 transition group">
              <div className="w-11 h-11 rounded-xl bg-blue-500/20 flex items-center justify-center mb-5 group-hover:bg-blue-500/30 transition">
                <PenLine className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="font-semibold text-lg text-white mb-2">AI Content &amp; Trends</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Daily posts on LinkedIn and X covering the latest models, tools, and real
                experiments. Tracking what matters and sharing what actually works.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── AI STACK ─────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 border-t border-white/10 bg-white/[0.02]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-cyan-400 text-sm font-medium uppercase tracking-widest mb-3">
              Tools
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">My AI stack</h2>
            <p className="text-zinc-400 mt-3 max-w-sm mx-auto text-sm">
              The tools I actually use. Daily.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {tools.map((tool) => (
              <span
                key={tool.name}
                className={`px-4 py-2 rounded-full border text-sm font-medium ${tool.color}`}
              >
                {tool.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOCIAL ───────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-cyan-400 text-sm font-medium uppercase tracking-widest mb-3">
              Find me online
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">I post about AI daily</h2>
            <p className="text-zinc-400 mt-3 max-w-md mx-auto text-sm">
              Tips, tools, experiments, and takes — all on LinkedIn and X.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <a
              href="https://www.linkedin.com/in/thierry-de-belder/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-8 hover:border-blue-500/40 hover:bg-blue-500/5 transition overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-600/10 rounded-full blur-2xl group-hover:bg-blue-600/20 transition pointer-events-none" />
              <Linkedin className="w-8 h-8 text-blue-400 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">LinkedIn</h3>
              <p className="text-zinc-400 text-sm mb-5 leading-relaxed">
                Professional insights, AI tool breakdowns, and automation case studies.
              </p>
              <span className="inline-flex items-center text-blue-400 text-sm font-medium gap-1.5">
                Follow <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </a>

            <a
              href="https://x.com/Thierry_DeBe"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-8 hover:border-zinc-500/40 hover:bg-white/10 transition overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition pointer-events-none" />
              <Twitter className="w-8 h-8 text-white mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">X (Twitter)</h3>
              <p className="text-zinc-400 text-sm mb-5 leading-relaxed">
                Hot takes on AI, real-time model reactions, and quick automation wins.
              </p>
              <span className="inline-flex items-center text-zinc-300 text-sm font-medium gap-1.5">
                Follow <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 border-t border-white/10 bg-white/[0.02]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-cyan-400 text-sm font-medium uppercase tracking-widest mb-3">
              Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">Things I built with AI</h2>
            <p className="text-zinc-400 mt-3 text-sm">Shipping with AI is my default mode.</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {projects.map((project) => (
              <div
                key={project.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 flex flex-col hover:border-white/20 transition"
              >
                <div className="mb-4">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-500/20">
                    {project.status}
                  </span>
                </div>
                <h3 className="font-semibold text-white text-lg mb-2">{project.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed flex-1 mb-5">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-zinc-400 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA / CONTACT ────────────────────────────────────── */}
      <section id="contact" className="py-20 sm:py-28 border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-sm mb-8">
              <Zap className="w-3.5 h-3.5" />
              <span>Open to AI roles &amp; consulting</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight">
              Building something with AI?
              <br />
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Let&apos;s talk.
              </span>
            </h2>

            <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
              Whether you&apos;re hiring, building an AI-powered product, or just want to nerd out
              about the latest models — I&apos;m always open to a conversation.
            </p>

            <a
              href="https://www.linkedin.com/in/thierry-de-belder/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold text-base transition"
            >
              <Linkedin className="w-4 h-4" />
              Message me on LinkedIn
            </a>
            <p className="mt-5 text-zinc-500 text-sm">
              or email: thierrydebelder (at) gmail (dot) com
            </p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer className="py-8 border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-zinc-500">
          <span>© {new Date().getFullYear()} Thierry De Belder</span>
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/thierry-de-belder/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://x.com/Thierry_DeBe"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
              aria-label="X (Twitter)"
            >
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
