"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { classifyDocument, ragAnswer, semanticSearch } from "@/lib/api";

export function useClassification() {
  return useMutation({
    mutationFn: classifyDocument
  });
}

export function useSemanticSearch(query: string) {
  return useQuery({
    queryKey: ["semantic-search", query],
    queryFn: () => semanticSearch(query),
    enabled: query.length > 1,
    staleTime: 60_000
  });
}

export function useRag() {
  return useMutation({
    mutationFn: ragAnswer
  });
}

