import { useEffect, useState } from "react";
import type { Config } from "../types/Config";
import type { Segment } from "../types/Segment";

export function useSegmentsConfig() {
  const [segments, setSegments] = useState<Segment[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch("/config.json", { cache: "no-store" });

        if (!response.ok) {
          throw new Error("Could not load config.json");
        }

        const json: Config = await response.json();

        setSegments(json.segments);
      } catch (err: any) {
        console.error(err.message);
      }
    };

    load();
  }, []);

  return { segments };
}
