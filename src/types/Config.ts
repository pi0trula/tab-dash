import type { SearchEngine } from "./SearchEngine";
import type { Segment } from "./Segment";

export interface Config {
  title: string;
  theme: "dark" | "light" | "system";
  searchEngine: SearchEngine;
  segments: Segment[];
}
