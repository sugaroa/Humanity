
export interface Figure {
  id: number;
  name: string;
  wikipediaTitle: string;
  isFailure?: boolean;
  isCustom?: boolean;
  manualExtract?: string;
  manualImage?: string;
  nameAr?: string;
  manualExtractAr?: string;
  isGlitchy?: boolean;
}

export interface WikiData {
  title?: string;
  extract?: string;
  thumbnail?: {
    source: string;
    width: number;
    height: number;
  };
  originalimage?: {
    source: string;
    width: number;
    height: number;
  };
}
