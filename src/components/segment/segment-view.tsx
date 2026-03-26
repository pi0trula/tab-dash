import SimpleCard from "../simple-card/simple-card";
import type { Segment } from "./../../types/Segment";

export default function SegmentView({ segment }: { segment: Segment }) {
  return (
    <div className="pl-4 pr-4 pt-4 flex flex-col items-center">
      <div>
        <h1 className="text-xl mb-2">{segment.title}</h1>
        <div className="flex flex-wrap gap-4 justify-center">
          {segment.cards.map((card, key) => (
            <SimpleCard key={key} card={card} />
          ))}
        </div>
      </div>
    </div>
  );
}
