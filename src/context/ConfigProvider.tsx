import ConfigLoader from "@/components/config-loader/config-loader";
import { applyTheme } from "@/lib/theme";
import type { Config } from "@/types/Config";
import { createContext, useContext, useEffect, useState } from "react";

const ConfigContext = createContext<Config>({} as Config);

export function ConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<Config | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch("/config.json");

        if (!response.ok) {
          throw new Error("Could not load config.json");
        }

        const json: Config = await response.json();

        applyTheme(json.theme ?? "system");
        document.title = json.title;

        setConfig(json);
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.error(message);
        setErrorMessage(message);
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
  return useContext(ConfigContext);
}
