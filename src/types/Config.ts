import type { SearchEngine } from "./SearchEngine";
import type { Segment } from "./Segment";

export interface Config {
  title: string;
  searchEngine: SearchEngine;
  segments: Segment[];
}
