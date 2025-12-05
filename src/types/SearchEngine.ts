export interface SearchEngine {
  openInNewTab: boolean;
  defaultEngine: string;
  engines: Engine[];
}

interface Engine {
  name: string;
  url: string;
}
