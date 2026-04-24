import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';
import { Jurisdiction } from '../types';

interface JurisdictionCardProps {
  jurisdiction: Jurisdiction;
  onClick: () => void;
}

export function JurisdictionCard({ jurisdiction, onClick }: JurisdictionCardProps) {
  const totalSections = jurisdiction.codes.reduce((sum, code) => sum + code.sections, 0);

  return (
    <Card 
      className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-2 border-slate-100 hover:border-emerald-200 bg-white"
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-slate-800 group-hover:text-emerald-600 transition-colors">
            {jurisdiction.name}
          </CardTitle>
          {jurisdiction.abbreviation && (
            <span className="text-xs font-bold text-white bg-emerald-500 px-2 py-1 rounded-md">
              {jurisdiction.abbreviation}
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-slate-500">
              {jurisdiction.codes.length} code titles
            </span>
            <span className="text-xs text-slate-400">
              {totalSections.toLocaleString()} total sections
            </span>
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
          >
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}