"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";

export function KpiCard({ label, value, change, index = 0 }: { label: string; value: string; change: string; index?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
      <Card className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-3 text-3xl font-semibold tracking-normal text-slate-950">{value}</p>
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-teal-50 text-teal-600">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-4 text-sm font-medium text-teal-600">{change} vs last period</p>
      </Card>
    </motion.div>
  );
}

