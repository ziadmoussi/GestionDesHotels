import { useState, useEffect } from "react";
import { parseString } from "xml2js";

export function useXML(path) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!path) return;

    let isMounted = true;
    setLoading(true);

    fetch(path)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((xmlText) => {
        parseString(xmlText, { explicitArray: false }, (err, result) => {
          if (isMounted) {
            if (err) {
              setError(err);
              console.error("Erreur lors du parsing XML:", err);
            } else {
              setData(result.gestionHotels);
              setError(null);
            }
            setLoading(false);
          }
        });
      })
      .catch((err) => {
        if (isMounted) {
          setError(err);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [path]);

  return { data, loading, error };
}
