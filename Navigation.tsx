import { Button } from './ui/button';
import { Home, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export function Navigation({ currentView, onNavigate }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'federal', label: 'Federal Codes', icon: null },
    { id: 'states', label: 'State Codes', icon: null },
    { id: 'categories', label: 'Categories', icon: null },
  ];

  return (
    <nav className="bg-white border-b-2 border-slate-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-md">
              <Search className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-800">LegalCode Hub</h1>
              <p className="text-xs text-slate-400 hidden sm:block">US Codes & Statutes Research</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={currentView === item.id ? 'default' : 'ghost'}
                onClick={() => onNavigate(item.id)}
                className={currentView === item.id 
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                  : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
                }
              >
                {item.icon && <item.icon className="w-4 h-4 mr-2" />}
                {item.label}
              </Button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 py-4 px-4 space-y-2">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant={currentView === item.id ? 'default' : 'ghost'}
              onClick={() => {
                onNavigate(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full justify-start ${
                currentView === item.id 
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                  : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
              }`}
            >
              {item.icon && <item.icon className="w-4 h-4 mr-2" />}
              {item.label}
            </Button>
          ))}
        </div>
      )}
    </nav>
  );
}