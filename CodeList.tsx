import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Code, Jurisdiction } from '../types';
import { ArrowRight, Clock, FileText } from 'lucide-react';

interface CodeListProps {
  codes: Code[];
  jurisdiction?: Jurisdiction;
  onSelectCode: (code: Code) => void;
}

export function CodeList({ codes, jurisdiction, onSelectCode }: CodeListProps) {
  return (
    <div className="space-y-3">
      {jurisdiction && (
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800">{jurisdiction.name}</h2>
          <p className="text-slate-500 mt-1">
            {codes.length} code titles available
          </p>
        </div>
      )}
      {codes.map((code) => (
        <Card 
          key={code.id}
          className="hover:shadow-md transition-all duration-200 border-2 border-slate-100 hover:border-amber-200 bg-white cursor-pointer"
          onClick={() => onSelectCode(code)}
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-slate-800 hover:text-amber-600 transition-colors">
                  {code.title}
                </h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-2">
                  {code.description}
                </p>
                <div className="flex items-center gap-4 mt-3">
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <FileText className="w-3 h-3" />
                    {code.sections.toLocaleString()} sections
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="w-3 h-3" />
                    Updated {code.lastUpdated}
                  </span>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm"
                className="text-amber-600 hover:text-amber-700 hover:bg-amber-50 shrink-0"
              >
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}