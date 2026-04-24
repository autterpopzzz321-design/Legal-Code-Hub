export interface Code {
  id: string;
  title: string;
  description: string;
  sections: number;
  lastUpdated: string;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  codeCount: number;
}

export interface Jurisdiction {
  id: string;
  name: string;
  type: 'federal' | 'state';
  codes: Code[];
  abbreviation?: string;
}

export interface SearchResult {
  code: Code;
  jurisdiction: Jurisdiction;
  relevance: number;
}