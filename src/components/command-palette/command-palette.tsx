import { useConfig } from "@/context/ConfigProvider";
import { resolveIconSrc } from "@/lib/icon";
import { flattenCards, search } from "@/lib/search";
import { useEffect, useMemo, useRef, useState } from "react";

function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  return (
    !!el &&
    (el.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName))
  );
}

function Highlight({ text, matches }: { text: string; matches: number[] }) {
  if (!matches.length) return <>{text}</>;
  const set = new Set(matches);
  return (
    <>
      {[...text].map((ch, i) =>
        set.has(i) ? (
          <mark
            key={i}
            className="bg-transparent text-inherit font-bold underline"
          >
            {ch}
          </mark>
        ) : (
          ch
        ),
      )}
    </>
  );
}

export default function CommandPalette() {
  const { segments } = useConfig();
  const items = useMemo(() => flattenCards(segments), [segments]);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const results = useMemo(() => search(items, query), [items, query]);

  const show = () => {
    previousFocus.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActive(0);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    previousFocus.current?.focus?.();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isCtrlK = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k";
      const isSlash =
        e.key === "/" &&
        !isTyping(e.target) &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey;
      if (!isCtrlK && !isSlash) return;
      e.preventDefault();
      if (open) close();
      else show();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  const go = (index: number, newTab: boolean) => {
    const result = results[index];
    if (!result) return;
    if (newTab) window.open(result.card.url, "_blank", "noopener,noreferrer");
    else window.location.href = result.card.url;
  };

  const onInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown" || (e.ctrlKey && e.key === "n")) {
      e.preventDefault();
      if (results.length) setActive((a) => (a + 1) % results.length);
    } else if (e.key === "ArrowUp" || (e.ctrlKey && e.key === "p")) {
      e.preventDefault();
      if (results.length)
        setActive((a) => (a - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(active, e.shiftKey || e.ctrlKey || e.metaKey);
    } else if (e.key === "Tab") {
      e.preventDefault();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search links"
        className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-2xl"
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKeyDown}
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={
            results.length ? `palette-item-${active}` : undefined
          }
          placeholder="Search links…"
          spellCheck={false}
          autoComplete="off"
          className="w-full border-b border-border bg-transparent px-5 py-4 text-base outline-none placeholder:opacity-50"
        />

        <ul
          ref={listRef}
          id="palette-list"
          role="listbox"
          className="max-h-80 overflow-y-auto p-2"
        >
          {results.length === 0 && (
            <li className="px-4 py-8 text-center text-sm opacity-60">
              No results
            </li>
          )}
          {results.map((r, i) => {
            const iconSrc = resolveIconSrc(r.card.icon);
            return (
              <li
                key={`${r.segment}-${r.card.url}-${i}`}
                id={`palette-item-${i}`}
                data-index={i}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => i !== active && setActive(i)}
                onClick={(e) => go(i, e.shiftKey || e.ctrlKey || e.metaKey)}
                className={`flex cursor-pointer items-center gap-4 rounded-lg px-4 py-3 ${
                  i === active ? "bg-card-hover" : ""
                }`}
              >
                <div className="flex h-6 w-6 shrink-0 items-center justify-center">
                  {iconSrc && (
                    <img
                      className="h-full w-auto"
                      src={iconSrc}
                      alt=""
                      width={24}
                      height={24}
                    />
                  )}
                </div>
                <span className="flex-1 truncate text-sm">
                  <Highlight text={r.card.name} matches={r.matches} />
                </span>
                <span className="shrink-0 text-xs opacity-60">{r.segment}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
