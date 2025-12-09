import React from 'react';
import { ExternalLink } from 'lucide-react';
import { LinkItem } from '../types';

interface LinkCardProps {
  item: LinkItem;
}

const LinkCard: React.FC<LinkCardProps> = ({ item }) => {
  return (
    <a 
      href={item.url}
      className="group relative block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-amber-100"
    >
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-amber-200 group-hover:bg-amber-500 transition-colors duration-300"></div>
      
      <div className="p-5 flex items-start space-x-4">
        {/* Placeholder Icon/Logo Area */}
        <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center text-lg font-bold group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
                {item.name.charAt(0)}
            </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-lg font-bold text-gray-900 truncate group-hover:text-amber-700 transition-colors">
              {item.name}
            </h3>
            {item.tag && (
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800">
                {item.tag}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 line-clamp-2 group-hover:text-gray-600">
            {item.description}
          </p>
        </div>

        <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-3 right-3 text-amber-400">
            <ExternalLink className="w-4 h-4" />
        </div>
      </div>
    </a>
  );
};

export default LinkCard;