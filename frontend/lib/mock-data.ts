export const categories = [
  "Corporate Finance",
  "Regulatory Risk",
  "Supply Chain",
  "Cybersecurity",
  "Market Intelligence",
  "Clinical Research",
  "Customer Operations",
  "Product Strategy"
];

export const kpis = [
  { label: "Indexed Documents", value: "1.28M", change: "+18.4%", tone: "teal" },
  { label: "Mean Confidence", value: "94.2%", change: "+3.1%", tone: "violet" },
  { label: "Recall@10", value: "92.0%", change: "+5.6%", tone: "amber" },
  { label: "Search Latency", value: "128ms", change: "-22ms", tone: "rose" }
];

export const classificationDistribution = [
  { name: "Finance", value: 29 },
  { name: "Risk", value: 18 },
  { name: "Supply", value: 14 },
  { name: "Cyber", value: 12 },
  { name: "Market", value: 17 },
  { name: "Product", value: 10 }
];

export const trends = [
  { month: "Jan", classification: 4200, search: 7600, rag: 3100 },
  { month: "Feb", classification: 5100, search: 8200, rag: 3900 },
  { month: "Mar", classification: 6700, search: 9800, rag: 4700 },
  { month: "Apr", classification: 7400, search: 11100, rag: 5600 },
  { month: "May", classification: 8600, search: 12600, rag: 6900 },
  { month: "Jun", classification: 9800, search: 15100, rag: 8200 }
];

export const confidenceData = [
  { bucket: "50-60", count: 80 },
  { bucket: "60-70", count: 170 },
  { bucket: "70-80", count: 420 },
  { bucket: "80-90", count: 980 },
  { bucket: "90-100", count: 1450 }
];

export const searchResults = [
  {
    title: "Q2 Supplier Concentration Risk Memo",
    score: 0.94,
    source: "Board Intelligence",
    category: "Supply Chain",
    preview: "Three component suppliers represent 61% of constrained inventory exposure across APAC lanes."
  },
  {
    title: "Cloud Security Incident Retrospective",
    score: 0.91,
    source: "Security Operations",
    category: "Cybersecurity",
    preview: "The anomaly originated from an over-permissive workload identity and was contained in 17 minutes."
  },
  {
    title: "Revenue Recognition Policy Update",
    score: 0.88,
    source: "Finance Controls",
    category: "Corporate Finance",
    preview: "New multi-year enterprise contracts require automated review before close to avoid deferred revenue drift."
  },
  {
    title: "European AI Act Readiness Assessment",
    score: 0.86,
    source: "Legal Research",
    category: "Regulatory Risk",
    preview: "High-risk model inventory coverage improved to 95%, with remaining gaps concentrated in vendor systems."
  }
];

export const monitoring = [
  { name: "00:00", latency: 128, rpm: 820, errors: 0.2 },
  { name: "04:00", latency: 119, rpm: 760, errors: 0.1 },
  { name: "08:00", latency: 142, rpm: 1240, errors: 0.4 },
  { name: "12:00", latency: 135, rpm: 1510, errors: 0.3 },
  { name: "16:00", latency: 148, rpm: 1680, errors: 0.5 },
  { name: "20:00", latency: 121, rpm: 980, errors: 0.2 }
];

export const datasetRows = [
  { name: "RCV1-v2", type: "Multi-label classification", records: "800,000+", status: "Benchmark Ready", coverage: 96 },
  { name: "MS MARCO", type: "Semantic retrieval", records: "Millions", status: "Indexed Sample", coverage: 92 },
  { name: "Enterprise KB", type: "Private knowledge", records: "42,180", status: "Live", coverage: 88 },
  { name: "Support Corpus", type: "Customer operations", records: "118,400", status: "Live", coverage: 91 }
];

