import type { Card } from "../../types/Card";

export default function SimpleCard({ card }: { card: Card }) {
  const iconSrc = (() => {
    if (!card.icon) return;

    if (/^(https?:)?\/\//.test(card.icon) || card.icon.startsWith("/")) {
      return card.icon;
    }

    const basePath = import.meta.env.BASE_URL.endsWith("/")
      ? import.meta.env.BASE_URL
      : `${import.meta.env.BASE_URL}/`;

    return `${basePath}icons/${card.icon}`;
  })();

  return (
    <a
      href={card.url}
      className="p-2 w-25 h-25 rounded-xl flex flex-col justify-center items-center gap-2 bg-neutral-200 dark:bg-neutral-800 hover:scale-110 hover:bg-neutral-300 dark:hover:bg-neutral-700 focus-visible:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 transition-all duration-150"
    >
      <div className="w-12 h-12 flex items-center justify-center">
        {iconSrc && <img className="h-full" src={iconSrc} alt="" />}
      </div>
      <div className="text-center text-xs">{card.name}</div>
    </a>
  );
}
