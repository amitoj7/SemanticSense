"use client";

import { useState } from "react";
import { Filter, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSemanticSearch } from "@/hooks/use-semantic-api";

export default function SearchPage() {
  const [query, setQuery] = useState("What documents explain supplier concentration risk and security controls?");
  const { data = [], isFetching } = useSemanticSearch(query);

  return (
    <div className="space-y-6">
      <Card className="bg-slate-950 text-white">
        <CardContent className="p-5">
          <div className="flex flex-col gap-3 md:flex-row">
            <Input value={query} onChange={(event) => setQuery(event.target.value)} className="border-white/10 bg-white/10 text-white placeholder:text-slate-400" />
            <Button variant="outline" className="border-white/15 bg-white/10 text-white hover:bg-white/15">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
            <Button variant="outline" className="border-white/15 bg-white/10 text-white hover:bg-white/15">
              <SlidersHorizontal className="h-4 w-4" />
              Sort
            </Button>
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="space-y-4">
          {isFetching ? <p className="text-sm text-slate-500">Searching vector index...</p> : null}
          {data.map((item) => (
            <Card key={item.title} className="transition hover:-translate-y-0.5 hover:shadow-glow">
              <CardContent className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-950">{item.title}</h2>
                    <p className="mt-1 text-sm text-slate-500">{item.source} · {item.category}</p>
                  </div>
                  <span className="rounded-md bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-700">Score {item.score.toFixed(2)}</span>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">{item.preview}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <Card className="h-max">
          <CardHeader>
            <CardTitle>Facets</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {["Source: Board Intelligence", "Category: Supply Chain", "Time: Last 90 days", "Confidence: > 85%", "Access: Executive"].map((facet) => (
              <label key={facet} className="flex items-center gap-3 rounded-md border border-slate-200 p-3">
                <input type="checkbox" className="h-4 w-4 accent-teal-500" defaultChecked={facet.includes("Confidence")} />
                {facet}
              </label>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

