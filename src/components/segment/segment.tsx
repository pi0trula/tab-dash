import SimpleCard from "../simple-card/simple-card";

export default function Segment() {
  return (
    <div className="pl-4 pr-4 mt-4 flex flex-col items-center">
      <div>
        <h1 className="text-xl mb-2">Segment name</h1>
        <div className="flex gap-4">
          <SimpleCard />
          <SimpleCard />
          <SimpleCard />
          <SimpleCard />
          <SimpleCard />
        </div>
      </div>
    </div>
  );
}
