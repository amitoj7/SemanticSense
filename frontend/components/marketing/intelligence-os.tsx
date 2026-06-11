"use client";

import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, DatabaseZap, FileSearch, Gauge, LockKeyhole, MessageSquareText } from "lucide-react";

const workflow = [
  { title: "Ingest", icon: FileSearch, copy: "Documents, reports, tickets, policies, and benchmark corpora enter one governed knowledge layer." },
  { title: "Understand", icon: BrainCircuit, copy: "Multi-label classification assigns taxonomy, confidence, and category reasoning." },
  { title: "Retrieve", icon: DatabaseZap, copy: "Dense embeddings and vector retrieval surface evidence by meaning, not exact terms." },
  { title: "Answer", icon: MessageSquareText, copy: "RAG responses are grounded in ranked context with citations and follow-up prompts." }
];

const systemMetrics = [
  ["Classifier F1", "0.89+", "RCV1-v2 evaluation target"],
  ["Recall@10", "92%", "MS MARCO retrieval profile"],
  ["Latency", "128ms", "FAISS-style search path"],
  ["Coverage", "95%", "indexed query coverage"]
];

export function IntelligenceOS() {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-5 py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(45,212,191,0.16),transparent_24%),radial-gradient(circle_at_82%_28%,rgba(56,189,248,0.14),transparent_28%)]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">Intelligence Operating System</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-normal text-white sm:text-5xl">Every answer carries the evidence trail with it.</h2>
            <p className="mt-5 text-base leading-7 text-slate-400">
              SemanticSense connects classification, retrieval, generation, and observability into one interface built for high-trust knowledge work.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-4">
            {systemMetrics.map(([label, value, detail]) => (
              <div key={label} className="rounded-lg border border-white/10 bg-white/[0.05] p-4 backdrop-blur">
                <p className="font-display text-3xl font-semibold tracking-normal text-white">{value}</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal-200">{label}</p>
                <p className="mt-2 text-xs leading-5 text-slate-400">{detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-4">
          {workflow.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="group rounded-lg border border-white/10 bg-white/[0.05] p-5 backdrop-blur transition hover:-translate-y-1 hover:border-teal-200/30 hover:bg-white/[0.08]"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-teal-300/10 text-teal-200 ring-1 ring-teal-200/20">
                    <Icon className="h-5 w-5" />
                  </span>
                  {index < workflow.length - 1 ? <ArrowRight className="hidden h-4 w-4 text-slate-500 lg:block" /> : <Gauge className="hidden h-4 w-4 text-slate-500 lg:block" />}
                </div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{item.copy}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-lg border border-white/10 bg-white/[0.05] p-5 backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">Grounding Trace</p>
                <p className="text-xs text-slate-400">source attribution, category confidence, and safety constraints</p>
              </div>
              <span className="rounded-md bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-200">Verified</span>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {["Evidence retrieved from 14 chunks", "4 high-confidence labels assigned", "Every claim mapped to citation"].map((item) => (
                <div key={item} className="rounded-md border border-white/10 bg-slate-950/50 p-4 text-sm leading-6 text-slate-300">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.05] p-5 backdrop-blur">
            <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-white">
              <LockKeyhole className="h-4 w-4 text-teal-200" />
              Enterprise Controls
            </div>
            <div className="space-y-3 text-sm text-slate-300">
              {["Source-level access control", "Confidence thresholds", "Explainability traces", "RAG-only grounded mode"].map((item) => (
                <div key={item} className="flex items-center justify-between rounded-md border border-white/10 bg-slate-950/50 px-3 py-2.5">
                  <span>{item}</span>
                  <span className="text-teal-200">On</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
