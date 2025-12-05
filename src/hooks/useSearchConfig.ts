import { useEffect, useState } from "react";
import type { Config } from "../types/Config";
import type { SearchEngine } from "../types/SearchEngine";

export function useSearchConfig() {
  const [searchEngine, setSearchEngine] = useState<string>("");
  const [openInNewTab, setOpenInNewTab] = useState<boolean>(false);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch("/config.json", { cache: "no-store" });

        if (!response.ok) {
          throw new Error("Could not load config.json");
        }

        const json: Config = await response.json();

        const config: SearchEngine = json.searchEngine;

        setSearchEngine(
          config.engines.find((e) => e.name === config.defaultEngine)!.url
        );
        setOpenInNewTab(config.openInNewTab);
      } catch (err: any) {
        console.error(err.message);
      }
    };

    load();
  }, []);

  return { searchEngine, openInNewTab };
}
