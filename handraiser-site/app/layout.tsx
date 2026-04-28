import type { Metadata } from "next";
import { Linkedin, Twitter } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thierry De Belder — AI Enthusiast & Automation Builder",
  description:
    "AI enthusiast, vibe coder, and automation builder. Following every model drop, building with the latest tools, and sharing it all on LinkedIn and X.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-white antialiased min-h-screen">
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-md">
          <div className="container mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <a href="/" className="font-semibold text-sm text-white/90 hover:text-white transition">
              Thierry De Belder
            </a>
            <div className="flex items-center gap-3 sm:gap-4">
              <a
                href="https://www.linkedin.com/in/thierry-de-belder/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white transition"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/Thierry_DeBe"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white transition"
                aria-label="X (Twitter)"
              >
                <Twitter className="w-4 h-4" />
              </a>

              <a
                href="/#contact"
                className="text-xs font-semibold bg-cyan-500 hover:bg-cyan-400 text-zinc-950 px-3.5 py-1.5 rounded-full transition"
              >
                Hire me
              </a>
            </div>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
