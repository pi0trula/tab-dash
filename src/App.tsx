import { ThemeProvider } from "./theme/ThemeProvider";
import SearchInput from "./components/search/search-input";
import SegmentsList from "./components/segment/segments-list";

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <div className="h-full flex flex-col justify-center">
        <SearchInput />
        <SegmentsList />
      </div>
    </ThemeProvider>
  );
}
