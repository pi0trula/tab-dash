import type { SearchEngine } from "./SearchEngine";
import type { Segment } from "./Segment";

export interface Config {
  searchEngine: SearchEngine;
  segments: Segment[];
}
