import { createContext, useContext, useEffect, useState } from "react";
import type { Config } from "@/types/Config";
import ConfigLoader from "@/components/config-loader/config-loader";
import { useSearchParams } from "react-router";
import type { Segment } from "@/types/Segment";

const ConfigContext = createContext<Config>({} as Config);

export function ConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<Config | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch("/config.json", { cache: "no-store" });

        if (!response.ok) {
          throw new Error("Could not load config.json");
        }

        const json: Config = await response.json();

        setConfig(json);

        document.title = json.title;
      } catch (err: any) {
        console.error(err.message);
        setErrorMessage(err.message);
      }
    };

    load();
  }, []);

  if (!config) {
    return <ConfigLoader errorMessage={errorMessage} />;
  }

  return (
    <ConfigContext.Provider value={config}>{children}</ConfigContext.Provider>
  );
}

export function useConfig() {
  const context = useContext(ConfigContext);
  const [searchParams] = useSearchParams();

  let filteredSegments: Array<Segment> = [];

  const include: Array<string> = searchParams.get("include")?.split(",") || [];
  const exclude: Array<string> = searchParams.get("exclude")?.split(",") || [];

  if (include.length > 0 && exclude.length > 0)
    throw new Error(
      "Include and exclude parameters cannot be used at the same time",
    );

  if (include.length > 0)
    filteredSegments = context.segments.filter((segment) =>
      include.includes(segment.title.toLocaleLowerCase()),
    );

  if (exclude.length > 0)
    filteredSegments = context.segments.filter(
      (segment) => !exclude.includes(segment.title.toLocaleLowerCase()),
    );

  return {
    theme: context.theme,
    searchVisible: context.searchEngine.visible,
    searchEngine: context.searchEngine.engines.find(
      (e) => e.name === context.searchEngine.defaultEngine,
    )!.url,
    openInNewTab: context.searchEngine.openInNewTab,
    segments: filteredSegments.length > 0 ? filteredSegments : context.segments,
  };
}
