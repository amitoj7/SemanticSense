"use client";

import { motion } from "framer-motion";
import { Activity, BrainCircuit, FileCheck2, Layers3, MessageSquareText, Search } from "lucide-react";

const panels = [
  {
    title: "Classify",
    icon: BrainCircuit,
    copy: "Assign multiple business categories with confidence, latency, and category reasoning."
  },
  {
    title: "Retrieve",
    icon: Search,
    copy: "Embed documents, rank relevant context, and expose the source trail behind every result."
  },
  {
    title: "Generate",
    icon: MessageSquareText,
    copy: "Answer with grounded context, citations, follow-up questions, and memory-aware responses."
  },
  {
    title: "Explain",
    icon: FileCheck2,
    copy: "Surface keywords, attention intensity, and why each model decision was made."
  }
];

export function ProductShowcase() {
  return (
    <section className="bg-white px-5 py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Product System</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-normal text-slate-950">A full-stack AI workspace, not a static demo.</h2>
          <p className="mt-5 text-base leading-7 text-slate-600">
            SemanticSense is structured like a real product: typed UI components, API contracts, reusable hooks, backend inference endpoints, sample datasets, Docker files, and deployment configuration.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {panels.map((panel, index) => {
              const Icon = panel.icon;
              return (
                <motion.div
                  key={panel.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-5"
                >
                  <Icon className="mb-4 h-5 w-5 text-teal-600" />
                  <h3 className="font-semibold text-slate-950">{panel.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{panel.copy}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-lg border border-slate-200 bg-slate-950 p-3 shadow-panel"
        >
          <div className="rounded-md border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,0.96),rgba(30,41,59,0.9))] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">SemanticSense Control Plane</p>
                <p className="mt-1 text-xl font-semibold text-white">Enterprise corpus health</p>
              </div>
              <span className="rounded-md bg-teal-400/15 px-3 py-1 text-sm font-semibold text-teal-200">Live</span>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                ["1.28M", "documents indexed"],
                ["94.2%", "mean confidence"],
                ["0.3%", "error rate"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-md border border-white/10 bg-white/[0.05] p-4">
                  <p className="text-2xl font-semibold tracking-normal text-white">{value}</p>
                  <p className="mt-1 text-xs text-slate-400">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-md border border-white/10 bg-white/[0.04] p-4">
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Layers3 className="h-4 w-4 text-teal-200" />
                Retrieval pipeline trace
              </div>
              {["Text normalization", "DistilBERT multi-label inference", "BGE-M3 embedding", "FAISS top-k retrieval", "RAG response with citations"].map((item, index) => (
                <div key={item} className="flex items-center gap-3 border-t border-white/10 py-3 first:border-t-0 first:pt-0 last:pb-0">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-teal-300/10 text-xs font-semibold text-teal-200">{index + 1}</span>
                  <span className="text-sm text-slate-300">{item}</span>
                  {index === 4 ? <Activity className="ml-auto h-4 w-4 text-emerald-300" /> : null}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

