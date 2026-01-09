import SearchInput from "./components/search/search-input";
import SegmentsList from "./components/segment/segments-list";

export default function App() {
  return (
    <div className="h-full flex flex-col justify-center">
      <SearchInput />
      <SegmentsList />
    </div>
  );
}
