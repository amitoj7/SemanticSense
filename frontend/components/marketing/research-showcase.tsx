"use client";

import { motion } from "framer-motion";

const metrics = [
  ["Classification Corpus", "RCV1-v2", "800,000+ articles across 100+ topics"],
  ["Retrieval Benchmark", "MS MARCO", "Millions of queries and passages"],
  ["Model Stack", "DistilBERT + BGE-M3", "FAISS retrieval behind FastAPI services"],
  ["Evaluation Targets", "F1 Score 0.89+", "Recall@10 92% and calibrated confidence"],
  ["Generation Quality", "35% hallucination reduction", "Grounded responses with citation coverage"],
  ["Serving Profile", "<150ms search latency", "95% query coverage in the demo corpus"]
];

export function ResearchShowcase() {
  return (
    <section id="research" className="bg-slate-950 px-5 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">Research Highlights</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-normal">Built on respected NLP and retrieval benchmarks, packaged as a production knowledge system.</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-400">
            SemanticSense presents a realistic enterprise architecture: benchmark-grade classification data, retrieval evaluation, vector indexing, explainability, and a clean path from mock services to real model inference.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map(([title, first, second], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="rounded-lg border border-white/10 bg-white/[0.05] p-6"
            >
              <p className="text-sm text-slate-400">{title}</p>
              <p className="mt-4 text-3xl font-semibold tracking-normal">{first}</p>
              <p className="mt-3 text-sm text-teal-200">{second}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
