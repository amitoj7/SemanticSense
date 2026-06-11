"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Boxes, CheckCircle2, Database, Search, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { NeuralBackground } from "@/components/marketing/neural-background";
import { BrandLogo } from "@/components/brand-logo";

const executiveSignals = [
  { label: "Corpus Coverage", value: "95%", detail: "RCV1-v2 + enterprise KB" },
  { label: "Recall@10", value: "92%", detail: "MS MARCO-style retrieval" },
  { label: "Search Latency", value: "128ms", detail: "FAISS vector index" }
];

const sourceCards = [
  { title: "Supplier Exposure Memo", score: "94%", tag: "Supply Chain" },
  { title: "Cloud Identity Review", score: "91%", tag: "Security" },
  { title: "AI Governance Assessment", score: "88%", tag: "Risk" }
];

export function LandingHero() {
  return (
    <section className="relative min-h-[94vh] overflow-hidden text-white">
      <NeuralBackground />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_24%,rgba(20,184,166,0.2),transparent_27%),linear-gradient(to_bottom,rgba(7,17,31,0.08),rgba(7,17,31,0.76))]" />
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <Link href="/" className="text-sm">
          <BrandLogo className="rounded-full border border-white/10 bg-white/[0.05] py-1 pl-1 pr-4 backdrop-blur" markClassName="h-10 w-10 rounded-full" />
        </Link>
        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] p-1 text-sm text-slate-300 backdrop-blur md:flex">
          {[
            ["#features", "Features"],
            ["#architecture", "Architecture"],
            ["#research", "Research"]
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">
              {label}
            </a>
          ))}
        </div>
      </nav>
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 pb-14 pt-12 lg:grid-cols-[0.94fr_1.06fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
          <Badge className="mb-6 border-teal-200/20 bg-teal-200/10 text-teal-100 shadow-glow">
            <Sparkles className="mr-2 h-3.5 w-3.5" />
            Retrieval, classification, and grounded generation in one intelligence layer
          </Badge>
          <h1 className="text-balance text-6xl font-semibold tracking-normal sm:text-7xl lg:text-[6.2rem] lg:leading-[0.94]">SemanticSense</h1>
          <p className="mt-6 max-w-2xl text-balance text-[1.7rem] font-medium leading-[1.18] text-slate-100 sm:text-3xl">
            Enterprise Knowledge Intelligence, powered by Retrieval-Augmented AI
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            A production-shaped AI workspace for turning private documents, benchmark corpora, and operational knowledge into classified evidence, semantic answers, and explainable executive insight.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="shadow-[0_18px_70px_rgba(20,184,166,0.36)]">
              <Link href="/platform">
                Launch Platform
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/15">
              <a href="#architecture">
                View Architecture
                <Boxes className="h-4 w-4" />
              </a>
            </Button>
          </div>
          <div className="mt-9 grid gap-3 sm:grid-cols-3">
            {executiveSignals.map((signal) => (
              <div key={signal.label} className="rounded-lg border border-white/10 bg-white/[0.07] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur">
                <p className="text-2xl font-semibold tracking-normal">{signal.value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">{signal.label}</p>
                <p className="mt-2 text-xs leading-5 text-slate-400">{signal.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="dark-glass gradient-border rounded-lg p-3 shadow-glow">
          <div className="overflow-hidden rounded-md border border-white/10 bg-slate-950/72 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-teal-300" />
              </div>
              <span className="rounded-md bg-teal-400/15 px-2.5 py-1 text-xs font-semibold text-teal-200">Evidence graph live</span>
            </div>
            <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="border-b border-white/10 p-5 lg:border-b-0 lg:border-r">
                  <div className="rounded-md border border-white/10 bg-white/[0.04] p-3">
                    <div className="flex items-center gap-2 text-sm leading-6 text-slate-300">
                    <Search className="h-4 w-4 text-teal-200" />
                    Explain Q2 operational risk using only cited sources
                  </div>
                </div>
                <div className="mt-5 space-y-4">
                  <div>
                    <p className="text-sm text-slate-400">Grounded answer</p>
                    <h3 className="mt-2 text-2xl font-semibold leading-[1.08] text-white">Supplier exposure, identity drift, and governance gaps form one risk cluster.</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">
                      SemanticSense retrieves high-confidence evidence, assigns categories, and produces an executive-ready response with traceable citations.
                    </p>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {["DistilBERT", "BGE-M3", "FAISS"].map((item) => (
                      <div key={item} className="rounded-md border border-white/10 bg-white/[0.04] p-2.5">
                        <CheckCircle2 className="mb-2 h-4 w-4 text-teal-200" />
                        <p className="text-xs font-medium text-slate-200">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-2.5 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">Retrieved Sources</p>
                    <p className="text-xs text-slate-400">ranked by semantic relevance</p>
                  </div>
                  <Database className="h-5 w-5 text-teal-200" />
                </div>
                {sourceCards.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 + index * 0.12 }}
                    className="rounded-md border border-white/10 bg-white/[0.05] p-3.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold leading-5 text-slate-100">{item.title}</p>
                        <p className="mt-1 text-xs text-slate-400">{item.tag}</p>
                      </div>
                      <span className="text-sm font-semibold text-teal-200">{item.score}</span>
                    </div>
                  </motion.div>
                ))}
                <div className="rounded-md border border-emerald-300/20 bg-emerald-300/10 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-100">
                    <ShieldCheck className="h-4 w-4" />
                    Citation coverage verified
                  </div>
                  <p className="mt-2 text-xs leading-5 text-slate-300">Every generated claim maps back to retrieved context.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
