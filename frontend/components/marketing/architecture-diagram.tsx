"use client";

import { motion } from "framer-motion";
import { ArrowDown, Brain, Database, FileText, MessageSquare, Network, Search, Sparkles } from "lucide-react";

const nodes = [
  { label: "User Query", icon: MessageSquare },
  { label: "DistilBERT Classifier", icon: Brain },
  { label: "BGE-M3 Embedding Model", icon: Network },
  { label: "FAISS Vector Database", icon: Database },
  { label: "Retriever", icon: Search },
  { label: "Context Builder", icon: FileText },
  { label: "LLM Generator", icon: Sparkles },
  { label: "Grounded Response", icon: MessageSquare }
];

export function ArchitectureDiagram() {
  return (
    <section id="architecture" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">Architecture</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-normal text-slate-950">Interactive AI pipeline from query to grounded response.</h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              SemanticSense models the complete intelligence loop: classify intent, embed context, retrieve evidence, build a prompt, and generate cited answers.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-950 p-4 shadow-panel">
            <div className="grid gap-3 md:grid-cols-2">
              {nodes.map((node, index) => {
                const Icon = node.icon;
                return (
                  <motion.div
                    key={node.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06 }}
                    whileHover={{ scale: 1.02 }}
                    className="group relative rounded-md border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-teal-300/10 text-teal-200 ring-1 ring-teal-200/20">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{node.label}</p>
                        <p className="text-xs text-slate-400">Stage {index + 1}</p>
                      </div>
                    </div>
                    {index < nodes.length - 1 ? (
                      <motion.div animate={{ opacity: [0.25, 1, 0.25] }} transition={{ repeat: Infinity, duration: 1.7, delay: index * 0.12 }} className="mt-3 flex justify-center text-teal-200 md:hidden">
                        <ArrowDown className="h-4 w-4" />
                      </motion.div>
                    ) : null}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

