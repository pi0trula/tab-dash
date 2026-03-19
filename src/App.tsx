import { useEffect } from "react";
import SearchInput from "./components/search/search-input";
import SegmentsList from "./components/segment/segments-list";
import { useConfig } from "./context/ConfigProvider";
import { useTheme } from "./context/ThemeProvider";

export default function App() {
  const { theme } = useConfig();
  const { setTheme } = useTheme();

  useEffect(() => {
    if (!theme) return;

    setTheme(theme);
  }, [theme]);

  return (
    <div className="min-h-dvh flex flex-col justify-center">
      <SearchInput />
      <SegmentsList />
    </div>
  );
}
