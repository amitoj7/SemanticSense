"use client";

import { motion } from "framer-motion";
import { BarChart3, BrainCircuit, DatabaseZap, FileSearch, Gauge, GitBranch, MessagesSquare, SearchCheck } from "lucide-react";

const features = [
  { title: "Multi-Label Classification", icon: BrainCircuit, copy: "RCV1-v2-style taxonomy prediction with calibrated category confidence and rationale." },
  { title: "Dense Vector Retrieval", icon: DatabaseZap, copy: "BGE-M3 document embeddings designed for FAISS indexing and low-latency retrieval." },
  { title: "Semantic Search", icon: SearchCheck, copy: "Natural-language discovery that ranks meaning, evidence quality, and source authority." },
  { title: "Retrieval-Augmented Generation", icon: MessagesSquare, copy: "Cited answers assembled from retrieved context, conversation memory, and source constraints." },
  { title: "Explainable AI", icon: FileSearch, copy: "Keyword attribution, attention heatmaps, and category-level reasoning for every prediction." },
  { title: "Enterprise Analytics", icon: BarChart3, copy: "Executive KPIs for recall, coverage, confidence drift, throughput, and adoption." },
  { title: "Knowledge Discovery", icon: GitBranch, copy: "Relationship mapping across documents, topics, signals, and operational dependencies." },
  { title: "Real-Time Intelligence", icon: Gauge, copy: "Observability for API latency, search throughput, error rates, and model health." }
];

export function FeatureGrid() {
  return (
    <section id="features" className="bg-[linear-gradient(180deg,#f8fafc_0%,#eef2ff_100%)] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-600">Platform Capabilities</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-normal text-slate-950">A complete intelligence workflow, from raw documents to grounded decisions.</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
            The interface is designed around the actual work: classify content, retrieve the right evidence, inspect why the model responded, and monitor whether the system is improving.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: index * 0.04 }}
                whileHover={{ y: -6 }}
                className="gradient-border rounded-lg bg-white/88 p-5 shadow-panel backdrop-blur"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-md bg-slate-950 text-teal-200">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-950">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{feature.copy}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
