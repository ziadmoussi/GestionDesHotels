import { useState, useEffect } from "react";
import { parseString } from "xml2js";

export function useXML(path) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(path)
      .then((res) => res.text())
      .then((xmlText) => {
        parseString(xmlText, { explicitArray: false }, (err, result) => {
          if (err) {
            console.error("Erreur lors du parsing XML:", err);
          } else {
            setData(result.gestionHotels);
          }
        });
      });
  }, [path]);

  return data;
}
