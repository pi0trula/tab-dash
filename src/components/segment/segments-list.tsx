import { useConfig } from "@/context/ConfigProvider";
import SegmentView from "./segment-view";

export default function SegmentsList() {
  const { segments } = useConfig();

  return (
    <div className="pb-4">
      {segments.map((segment, key) => (
        <SegmentView key={key} segment={segment} />
      ))}
    </div>
  );
}
