import React, { useCallback } from "react";
import { ParsedQs } from "qs";
import { useLocation, useSearch } from "wouter";
import { qsParse, qsStringify } from "../../types/api/utils";

export type SetSearch<T> = (action: React.SetStateAction<Partial<T>>, replace?: boolean) => void;

export default function useQsParse<T extends ParsedQs>(): [Partial<T>, SetSearch<T>] {
  const [, navigate] = useLocation();
  const search = useSearch();
  const parsed = qsParse<T>(search);
  
  const setSearch = useCallback<SetSearch<T>>((action, replace) => {
    const newParsed = typeof action === "function" ? action(parsed) : { ...parsed, ...action };
    
    navigate(qsStringify(newParsed) || "?", { replace });
  }, [navigate, parsed]);
  
  return [parsed, setSearch];
}
