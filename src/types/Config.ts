import type { Segment } from "./Segment";

export interface Config {
  title: string;
  theme: "dark" | "light" | "system";
  segments: Segment[];
}
