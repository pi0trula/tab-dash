import type { Card } from "../../types/Card";

const BASE_PATH = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

function resolveIconSrc(icon: string | undefined) {
  if (!icon) return;

  if (/^(https?:)?\/\//.test(icon) || icon.startsWith("/")) {
    return icon;
  }

  return `${BASE_PATH}icons/${icon}`;
}

export default function SimpleCard({ card }: { card: Card }) {
  const iconSrc = resolveIconSrc(card.icon);

  return (
    <a
      href={card.url}
      className="p-2 w-25 h-25 rounded-xl border flex flex-col justify-center items-center gap-2 bg-card hover:scale-110 hover:bg-card-hover focus-visible:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring transition-[scale,background-color,border-color] duration-150"
    >
      <div className="w-12 h-12 flex items-center justify-center">
        {iconSrc && (
          <img
            className="h-full w-auto"
            src={iconSrc}
            alt=""
            width={48}
            height={48}
            decoding="async"
          />
        )}
      </div>
      <div className="text-center text-xs">{card.name}</div>
    </a>
  );
}
