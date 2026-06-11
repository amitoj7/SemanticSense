"use client";

import { useState } from "react";
import { UploadCloud, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { RadarConfidenceChart } from "@/components/platform/charts";
import { useClassification } from "@/hooks/use-semantic-api";

const sample = "Revenue recognition controls flagged new supplier concentration risk after a security review found over-permissive workload identities in the European data platform.";

export default function ClassificationPage() {
  const [text, setText] = useState(sample);
  const classification = useClassification();
  const result = classification.data;

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <Card>
        <CardHeader>
          <CardTitle>Multi-Label Classification</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea value={text} onChange={(event) => setText(event.target.value)} placeholder="Paste enterprise text, board memos, policy updates, research notes, or incident summaries..." />
          <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
            <UploadCloud className="mx-auto h-8 w-8 text-slate-500" />
            <p className="mt-3 text-sm font-medium text-slate-700">Drag and drop batch documents</p>
            <p className="mt-1 text-xs text-slate-500">PDF, TXT, DOCX, CSV samples supported in the production pipeline</p>
          </div>
          <Button onClick={() => classification.mutate(text)} disabled={classification.isPending || text.length < 8}>
            <Zap className="h-4 w-4" />
            {classification.isPending ? "Classifying..." : "Run Classification"}
          </Button>
        </CardContent>
      </Card>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Predicted Categories</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {(result?.labels ?? []).map((item) => (
              <div key={item.label} className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                  <span className="text-sm font-medium text-teal-600">{Math.round(item.confidence * 100)}%</span>
                </div>
                <Progress value={item.confidence * 100} />
                <p className="text-xs text-slate-500">{item.reasoning}</p>
              </div>
            ))}
            {!result ? <p className="text-sm text-slate-500">Run classification to see probabilities, confidence scores, and latency.</p> : null}
            {result ? <p className="rounded-md bg-slate-50 p-3 text-sm font-medium text-slate-700">Processing latency: {result.latencyMs}ms</p> : null}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Probability Radar</CardTitle>
          </CardHeader>
          <CardContent>
            <RadarConfidenceChart data={result?.probabilities ?? [{ subject: "Finance", value: 84 }, { subject: "Risk", value: 78 }, { subject: "Cyber", value: 70 }, { subject: "Supply", value: 66 }]} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

