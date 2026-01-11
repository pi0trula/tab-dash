import type { Card } from "../../types/Card";

export default function SimpleCard({ card }: { card: Card }) {
  const handleGoToUrl = () => {
    window.location.href = card.url;
  };

  return (
    <div
      className="p-2 w-25 h-25 rounded-xl flex flex-col justify-center items-center gap-2 bg-neutral-200 dark:bg-neutral-800 hover:scale-110 hover:bg-neutral-300 dark:hover:bg-neutral-700 cursor-pointer transition-all duration-150"
      onClick={handleGoToUrl}
    >
      <div className="w-12 h-12 flex items-center justify-center">
        <img className="h-full" src={card.icon} />
      </div>
      <div className="text-center text-xs">{card.name}</div>
    </div>
  );
}
