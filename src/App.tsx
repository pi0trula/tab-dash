import SearchInput from "./components/search/search-input";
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
