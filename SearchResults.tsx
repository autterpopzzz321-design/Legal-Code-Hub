import { Code, Jurisdiction } from '../types';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';

interface SearchResultsProps {
  results: { code: Code; jurisdiction: Jurisdiction }[];
  onSelectResult: (code: Code, jurisdiction: Jurisdiction) => void;
  query: string;
}

export function SearchResults({ results, onSelectResult, query }: SearchResultsProps) {
  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">
          Search Results for "{query}"
        </h2>
        <p className="text-slate-500 mt-1">
          Found {results.length} matching codes
        </p>
      </div>

      {results.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
          <p className="text-slate-500">No results found. Try a different search term.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {results.map((result, index) => (
            <Card 
              key={`${result.code.id}-${index}`}
              className="hover:shadow-md transition-all duration-200 border-2 border-slate-100 hover:border-purple-200 bg-white cursor-pointer"
              onClick={() => onSelectResult(result.code, result.jurisdiction)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-white bg-purple-500 px-2 py-0.5 rounded">
                        {result.jurisdiction.abbreviation || result.jurisdiction.name}
                      </span>
                    </div>
                    <h3 className="font-semibold text-slate-800 hover:text-purple-600 transition-colors">
                      {result.code.title}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1 line-clamp-2">
                      {result.code.description}
                    </p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}