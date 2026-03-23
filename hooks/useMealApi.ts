import { useState, useCallback } from "react";

export interface ApiState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

export function useMealApi<T>() {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    isLoading: false,
    error: null,
  });

  const fetchData = useCallback(async (url: string) => {
    setState({ data: null, isLoading: true, error: null });
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const json: T = await response.json();
      setState({ data: json, isLoading: false, error: null });
    } catch (e) {
      const error = e as Error;
      setState({ data: null, isLoading: false, error: error.message || "Unknown error" });
    }
  }, []);

  return { ...state, fetchData };
}
