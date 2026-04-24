import { Card, CardContent } from './ui/card';
import { Shield, Users, Calendar, Heart, Home, Star, Clock } from 'lucide-react';
import { Category } from '../types';

const iconMap: Record<string, typeof Shield> = {
  Shield,
  Users,
  Calendar,
  Heart,
  Home,
  Star,
  Clock,
};

interface CategoryCardProps {
  category: Category;
  onClick: () => void;
}

export function CategoryCard({ category, onClick }: CategoryCardProps) {
  const IconComponent = iconMap[category.icon] || Shield;

  return (
    <Card 
      className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-2 border-slate-100 hover:border-indigo-200 bg-white overflow-hidden"
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
            <IconComponent className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-slate-800 text-lg group-hover:text-indigo-600 transition-colors">
              {category.name}
            </h3>
            <p className="text-sm text-slate-500 mt-1 line-clamp-2">
              {category.description}
            </p>
            <div className="flex items-center gap-2 mt-3">
              <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
                {category.codeCount} codes
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}