export interface SearchEngine {
  visible: boolean;
  openInNewTab: boolean;
  defaultEngine: string;
  engines: Engine[];
}

interface Engine {
  name: string;
  url: string;
}
