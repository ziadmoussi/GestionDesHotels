import { useMemo } from "react";

export function useJSON(jsonData) {
  const data = useMemo(() => {
    if (!jsonData) return null;
    // Vite importe le JSON directement comme un objet
    return jsonData.gestionHotels || jsonData;
  }, [jsonData]);

  return { 
    data, 
    loading: false, 
    error: null 
  };
}

