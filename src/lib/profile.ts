import type { Config } from "@/types/Config";

const normalize = (value: string) => value.trim().toLowerCase();

export function getProfileParam(): string | null {
  const value = new URLSearchParams(window.location.search).get("profile");
  return value && value.trim() ? value : null;
}

export function applyProfile(
  config: Config,
  profileName: string | null,
): Config {
  if (!profileName) return config;

  const profiles = config.profiles ?? [];
  const profile = profiles.find(
    (p) => normalize(p.name) === normalize(profileName),
  );

  if (!profile) {
    const available = profiles.map((p) => p.name).join(", ") || "none";
    throw new Error(
      `Profile '${profileName}' not found. Available: ${available}`,
    );
  }

  const segments = profile.segments.flatMap((name) => {
    const segment = config.segments.find(
      (s) => normalize(s.title) === normalize(name),
    );
    if (!segment) {
      console.warn(`Profile '${profile.name}': segment '${name}' not found`);
      return [];
    }
    return [segment];
  });

  return { ...config, segments };
}
