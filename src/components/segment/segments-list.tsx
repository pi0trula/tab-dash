import { useSegmentsConfig } from "../../hooks/useSegmentsConfig";
import SegmentView from "./segment-view";

export default function SegmentsList() {
  const { segments } = useSegmentsConfig();

  return (
    <div className="pb-4">
      {segments.map((segment, key) => (
        <SegmentView key={key} segment={segment} />
      ))}
    </div>
  );
}
