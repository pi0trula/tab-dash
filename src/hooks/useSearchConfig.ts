import { useEffect, useState } from "react";

export interface Config {
  searchEngine: object;
}

interface SearchEngine {
  name: string;
  url: string;
}

export function useSearchConfig() {
  const [searchEngine, setSearchEngine] = useState<string>("");
  const [openInNewTab, setOpenInNewTab] = useState<boolean>(false);

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch("/config.json", { cache: "no-store" });

        if (!response.ok) {
          throw new Error("Could not load config.json");
        }

        const json = await response.json();

        const config = json.searchEngine;
        setSearchEngine(
          config.engines.find(
            (e: SearchEngine) => e.name === config.defaultEngine
          ).url
        );
        setOpenInNewTab(config.openInNewTab);
      } catch (err: any) {
        console.error(err.message);
      }
    }

    load();
  }, []);

  return { searchEngine, openInNewTab };
}
