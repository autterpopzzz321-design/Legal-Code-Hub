import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Code, Jurisdiction } from '../types';
import { ArrowLeft, Clock, FileText, Download, Star } from 'lucide-react';

interface CodeDetailProps {
  code: Code;
  jurisdiction: Jurisdiction;
  onBack: () => void;
}

export function CodeDetail({ code, jurisdiction, onBack }: CodeDetailProps) {
  const sections = Array.from({ length: Math.min(20, code.sections) }, (_, i) => ({
    number: i + 1,
    title: `Section ${code.id.split('-').pop() || ''} §${(i + 1).toString().padStart(3, '0')}`,
    summary: 'This section contains provisions related to the subject matter of this code title.',
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="text-slate-600 hover:text-slate-800 hover:bg-slate-100"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
      </div>

      <Card className="border-2 border-slate-200 bg-white">
        <CardHeader className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold text-white bg-indigo-500 px-2 py-1 rounded">
                  {jurisdiction.abbreviation || jurisdiction.name}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  {code.category}
                </span>
              </div>
              <CardTitle className="text-2xl font-bold text-slate-800">
                {code.title}
              </CardTitle>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="text-slate-600 border-slate-200">
                <Star className="w-4 h-4 mr-1" />
                Save
              </Button>
              <Button variant="outline" size="sm" className="text-slate-600 border-slate-200">
                <Download className="w-4 h-4 mr-1" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <p className="text-slate-600 mb-6">{code.description}</p>
          
          <div className="flex items-center gap-6 mb-6 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-500" />
              <div>
                <p className="text-sm font-medium text-slate-800">{code.sections.toLocaleString()}</p>
                <p className="text-xs text-slate-400">Total Sections</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-emerald-500" />
              <div>
                <p className="text-sm font-medium text-slate-800">{code.lastUpdated}</p>
                <p className="text-xs text-slate-400">Last Updated</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-800">Sections Preview</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
              {sections.map((section) => (
                <div 
                  key={section.number}
                  className="p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer border border-slate-100"
                >
                  <h4 className="font-medium text-slate-800 text-sm">{section.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{section.summary}</p>
                </div>
              ))}
            </div>
            {code.sections > 20 && (
              <p className="text-sm text-slate-400 text-center py-2">
                Showing 20 of {code.sections.toLocaleString()} sections
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}