import SearchInput from "./components/search/SearchInput";
import { ThemeProvider } from "./theme/ThemeProvider";

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <SearchInput />
    </ThemeProvider>
  );
}
