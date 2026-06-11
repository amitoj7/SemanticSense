"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { classificationDistribution, confidenceData, monitoring, trends } from "@/lib/mock-data";

const colors = ["#14b8a6", "#6366f1", "#f59e0b", "#f43f5e", "#38bdf8", "#8b5cf6"];

export function DistributionChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={classificationDistribution} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={4}>
          {classificationDistribution.map((entry, index) => (
            <Cell key={entry.name} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function TrendChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={trends}>
        <defs>
          <linearGradient id="search" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.45} />
            <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="month" stroke="#64748b" />
        <YAxis stroke="#64748b" />
        <Tooltip />
        <Area type="monotone" dataKey="search" stroke="#14b8a6" fill="url(#search)" strokeWidth={3} />
        <Line type="monotone" dataKey="rag" stroke="#6366f1" strokeWidth={3} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function ConfidenceChart() {
  return (
    <ResponsiveContainer width="100%" height={230}>
      <BarChart data={confidenceData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="bucket" stroke="#64748b" />
        <YAxis stroke="#64748b" />
        <Tooltip />
        <Bar dataKey="count" radius={[6, 6, 0, 0]} fill="#6366f1" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function MonitoringChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={monitoring}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="name" stroke="#64748b" />
        <YAxis stroke="#64748b" />
        <Tooltip />
        <Line type="monotone" dataKey="latency" stroke="#f59e0b" strokeWidth={3} />
        <Line type="monotone" dataKey="rpm" stroke="#14b8a6" strokeWidth={3} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function RadarConfidenceChart({ data }: { data: Array<{ subject: string; value: number }> }) {
  return (
    <ResponsiveContainer width="100%" height={290}>
      <RadarChart data={data}>
        <PolarGrid />
        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
        <Radar dataKey="value" stroke="#14b8a6" fill="#14b8a6" fillOpacity={0.28} />
        <Tooltip />
      </RadarChart>
    </ResponsiveContainer>
  );
}

