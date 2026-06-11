"use client";

import { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useRag } from "@/hooks/use-semantic-api";

export default function RagPage() {
  const [question, setQuestion] = useState("Summarize the strongest evidence about operational risk this quarter.");
  const rag = useRag();

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <Card className="min-h-[680px]">
        <CardHeader>
          <CardTitle>RAG Chat</CardTitle>
        </CardHeader>
        <CardContent className="flex min-h-[570px] flex-col">
          <div className="flex-1 space-y-4">
            <div className="max-w-[82%] rounded-lg bg-slate-100 p-4 text-sm leading-6 text-slate-700">
              Ask a grounded question across the indexed enterprise corpus. Responses include source citations and follow-up prompts.
            </div>
            {rag.data ? (
              <div className="ml-auto max-w-[92%] rounded-lg bg-slate-950 p-5 text-white">
                <div className="mb-3 flex items-center gap-2 text-teal-200">
                  <Sparkles className="h-4 w-4" />
                  Grounded response
                </div>
                <p className="leading-7 text-slate-100">{rag.data.answer}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {rag.data.followUps.map((item) => (
                    <span key={item} className="rounded-md border border-white/10 bg-white/10 px-3 py-1.5 text-xs text-slate-200">{item}</span>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          <div className="mt-6 flex gap-3">
            <Input value={question} onChange={(event) => setQuestion(event.target.value)} />
            <Button onClick={() => rag.mutate(question)} disabled={rag.isPending}>
              <Send className="h-4 w-4" />
              {rag.isPending ? "Generating" : "Ask"}
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card className="h-max">
        <CardHeader>
          <CardTitle>Sources and Context</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {(rag.data?.citations ?? []).map((source) => (
            <div key={source.title} className="rounded-md border border-slate-200 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold text-slate-950">{source.title}</p>
                <span className="text-xs font-semibold text-teal-600">{Math.round(source.score * 100)}%</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{source.source}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{source.quote}</p>
            </div>
          ))}
          {!rag.data ? <p className="text-sm text-slate-500">Generate an answer to inspect retrieved evidence and citation scores.</p> : null}
        </CardContent>
      </Card>
    </div>
  );
}

