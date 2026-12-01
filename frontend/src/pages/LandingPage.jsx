import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Sparkles,
  ShieldCheck,
  Zap,
  ArrowRight,
  Plus,
  ChevronDown,
  CheckCircle2,
  BookOpen,
} from "lucide-react";

export default function LandingPage() {
  const [activePreviewPage, setActivePreviewPage] = useState(11);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-indigo-500 selection:text-white">
      {/* 1. Sticky Frosted Navigation */}
      <nav className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-semibold text-sm shadow-sm">
              D
            </div>
            <span className="font-semibold text-white tracking-tight text-lg">
              DocuSense
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            <a href="#features" className="hover:text-white transition">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-white transition">
              How it Works
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm font-medium text-slate-300 hover:text-white px-3 py-2 transition"
            >
              Sign in
            </Link>
            <Link
              to="/register"
              className="text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg shadow-sm transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* 2. Dark Hero Section (#0F172A) */}
      <section className="bg-slate-900 text-slate-50 pt-20 pb-28 px-6 border-b border-slate-800">
        <div className="max-w-5xl mx-auto text-center">
          {/* Subtle Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-xs font-medium text-indigo-300 mb-8">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Grounded AI Document Intelligence</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.1] max-w-3xl mx-auto">
            Ask your PDFs anything.{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-300 bg-clip-text text-transparent">
              Verify every answer.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Upload research papers, technical manuals, or reports. DocuSense
            retrieves exact passages, streams cited answers in real time, and
            never invents facts outside your document.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm shadow-lg shadow-indigo-600/20 transition"
            >
              <span>Upload your first PDF</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-slate-200 border border-slate-700 font-medium text-sm transition"
            >
              Explore capabilities
            </a>
          </div>

          {/* Interactive Product Preview Window (Matches Dropdown + '+' Workspace) */}
          <div className="mt-16 text-left rounded-2xl bg-white text-slate-900 shadow-2xl shadow-black/40 border border-slate-700/60 overflow-hidden">
            {/* Mock Top Header */}
            <div className="h-12 px-4 bg-white border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="font-semibold text-sm text-slate-900">
                  DocuSense
                </span>
                <span className="text-slate-300">/</span>
                <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-100 text-xs font-medium text-slate-700">
                  <FileText className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Fake_Document_Detection_GLCM_CNN.pdf</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <span className="w-6 h-6 rounded-md bg-indigo-600 text-white flex items-center justify-center">
                  <Plus className="w-3.5 h-3.5" />
                </span>
              </div>
              <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-md bg-slate-900 text-white text-[11px] font-medium">
                Sources
              </span>
            </div>

            {/* Mock Two-Column Body */}
            <div className="grid md:grid-cols-12 bg-white">
              {/* Left Chat Stream */}
              <div className="md:col-span-8 p-6 space-y-5 border-b md:border-b-0 md:border-r border-slate-200">
                <div className="flex justify-end">
                  <div className="bg-slate-100 text-slate-800 text-xs sm:text-sm px-4 py-2.5 rounded-2xl rounded-br-sm max-w-md">
                    Compare the precision and F1-score of the standalone CNN and
                    proposed Hybrid model.
                  </div>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <p className="font-medium text-slate-900">
                    Based on Table I, here is the performance comparison:
                  </p>
                  <ul className="space-y-2 pl-4 list-disc">
                    <li>
                      <strong className="text-slate-900">
                        Standalone Deep CNN:
                      </strong>{" "}
                      91.2% Precision and 91.0% F1-score{" "}
                      <button
                        type="button"
                        onClick={() => setActivePreviewPage(11)}
                        className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition"
                      >
                        Page 11
                      </button>
                    </li>
                    <li>
                      <strong className="text-slate-900">
                        Proposed Hybrid (GLCM + CNN):
                      </strong>{" "}
                      98.4% Precision and 98.4% F1-score{" "}
                      <button
                        type="button"
                        onClick={() => setActivePreviewPage(12)}
                        className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition"
                      >
                        Page 12
                      </button>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Source Snippet Inspector */}
              <div className="md:col-span-4 bg-slate-50 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Verified Snippet
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Page {activePreviewPage} • 92% match
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 leading-relaxed shadow-xs">
                    {activePreviewPage === 11
                      ? "“Table I: Experimental evaluation demonstrates that the standalone Deep CNN achieves a precision rate of 91.2%, recall of 90.8%, and an F1-score of 91.0% across the test benchmark...”"
                      : "“By fusing second-order GLCM texture features with convolutional spatial maps, the proposed Hybrid architecture raises precision, recall, and F1-score to 98.4%...”"}
                  </div>
                </div>
                <p className="mt-4 text-[11px] text-slate-400">
                  Click any Page pill on the left to inspect its exact source.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bento Feature Grid (#FFFFFF & #F8FAFC) */}
      <section id="features" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Built for precision
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              Everything you need to trust AI answers.
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mb-5">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Page-Level Citations
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Every claim links straight to its source page with cosine
                  similarity scores and verbatim text snippets.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center mb-5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Zero-Hallucination Guardrails
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Strictly grounded in retrieved chunks. If a metric or clause
                  isn’t in your PDF, DocuSense tells you directly.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center mb-5">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Instant Token Streaming
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Powered by vector search, Redis caching, and Server-Sent
                  Events for smooth, real-time responses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Minimal 3-Step Workflow */}
      <section
        id="how-it-works"
        className="py-20 px-6 bg-slate-50 border-t border-slate-200"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 text-center">
            From static PDF to interactive knowledge in seconds
          </h2>

          <div className="mt-12 grid sm:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Upload your PDF",
                desc: "Drop in any paper, specification, or report using the + button.",
              },
              {
                step: "02",
                title: "Ask follow-up questions",
                desc: "Context-aware query rewriting understands multi-turn conversations.",
              },
              {
                step: "03",
                title: "Inspect exact sources",
                desc: "Click any Page badge to verify the original paragraph side by side.",
              },
            ].map((item) => (
              <div key={item.step} className="space-y-2.5">
                <span className="text-xs font-mono font-semibold text-indigo-600">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bottom CTA & Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 px-6 border-t border-slate-800">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-white font-semibold text-lg">
              <CheckCircle2 className="w-5 h-5 text-indigo-400" />
              <span>DocuSense</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Grounded RAG Document Assistant • Built with MERN, Vector Search
              & Gemini.
            </p>
          </div>

          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition"
          >
            <span>Start analyzing PDFs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </footer>
    </div>
  );
}