import { ThemeProvider } from "./theme/ThemeProvider";
import SearchInput from "./components/search/search-input";
import SegmentsList from "./components/segment/segments-list";

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <SearchInput />
      <SegmentsList />
    </ThemeProvider>
  );
}
