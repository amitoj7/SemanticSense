import { categories, searchResults } from "@/lib/mock-data";

export type ClassificationResult = {
  label: string;
  confidence: number;
  reasoning: string;
};

export type RagMessage = {
  answer: string;
  citations: Array<{ title: string; source: string; quote: string; score: number }>;
  followUps: string[];
};

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

export async function classifyDocument(text: string): Promise<{
  latencyMs: number;
  labels: ClassificationResult[];
  probabilities: Array<{ subject: string; value: number }>;
}> {
  await delay();
  const signal = text.toLowerCase();
  const ranked = categories.map((category, index) => {
    const boost =
      signal.includes(category.split(" ")[0].toLowerCase()) ||
      signal.includes("risk") && category.includes("Risk") ||
      signal.includes("revenue") && category.includes("Finance") ||
      signal.includes("security") && category.includes("Cybersecurity")
        ? 0.18
        : 0;
    return {
      label: category,
      confidence: Math.min(0.97, 0.61 + boost + (categories.length - index) * 0.035),
      reasoning: `Detected enterprise language aligned with ${category.toLowerCase()} controls and decision workflows.`
    };
  });

  const labels = ranked.sort((a, b) => b.confidence - a.confidence).slice(0, 4);
  return {
    latencyMs: 117,
    labels,
    probabilities: ranked.slice(0, 6).map((item) => ({ subject: item.label, value: Math.round(item.confidence * 100) }))
  };
}

export async function semanticSearch(query: string) {
  await delay(260);
  const normalized = query.toLowerCase();
  return searchResults
    .map((item, index) => ({
      ...item,
      score: Math.min(0.98, item.score + (normalized.includes(item.category.split(" ")[0].toLowerCase()) ? 0.03 : 0) - index * 0.006)
    }))
    .sort((a, b) => b.score - a.score);
}

export async function ragAnswer(question: string): Promise<RagMessage> {
  await delay(520);
  return {
    answer: `The strongest evidence suggests a cross-functional risk pattern: supplier concentration, security identity controls, and regulatory readiness are connected through operational dependency. For "${question}", SemanticSense would prioritize the supplier exposure memo, the cloud security retrospective, and the AI Act assessment before generating an executive recommendation.`,
    citations: searchResults.slice(0, 3).map((item) => ({
      title: item.title,
      source: item.source,
      quote: item.preview,
      score: item.score
    })),
    followUps: [
      "Which business units are most exposed?",
      "Show the highest confidence evidence only",
      "Convert this into an executive summary"
    ]
  };
}

