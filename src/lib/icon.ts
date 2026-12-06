const BASE_PATH = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function resolveIconSrc(icon: string | undefined) {
  if (!icon) return;

  if (/^(https?:)?\/\//.test(icon) || icon.startsWith("/")) {
    return icon;
  }

  return `${BASE_PATH}icons/${icon}`;
}
