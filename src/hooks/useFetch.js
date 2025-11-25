import { useState, useEffect, useCallback } from "react";


const PROXY = "https://api.allorigins.win/raw?url=";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    if (!url) return;

    try {
      setLoading(true);
      setError(null);

     
      const finalUrl = PROXY + encodeURIComponent(url);
      console.log("[useFetch] Fetching:", finalUrl);

      const res = await fetch(finalUrl);

      if (!res.ok) {
        const msg = `Error HTTP ${res.status} (${res.statusText})`;
        throw new Error(msg);
      }

      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error("[useFetch] Error:", err);
      setError(err.message || "Failed to fetch");
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
}
