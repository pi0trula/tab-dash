import SearchInput from "./components/search/SearchInput";
import Segment from "./components/segment/segment";
import { ThemeProvider } from "./theme/ThemeProvider";

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <SearchInput />
      <Segment />
    </ThemeProvider>
  );
}
