import type { Profile } from "./Profile";
import type { Segment } from "./Segment";

export interface Config {
  title: string;
  theme: string;
  segments: Segment[];
  profiles?: Profile[];
}
