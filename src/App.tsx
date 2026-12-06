import CommandPalette from "./components/command-palette/command-palette";
import SegmentsList from "./components/segment/segments-list";

export default function App() {
  return (
    <div className="min-h-dvh flex flex-col justify-center">
      <SegmentsList />
      <CommandPalette />
    </div>
  );
}
