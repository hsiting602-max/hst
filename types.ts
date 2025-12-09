import { ReactNode } from 'react';

export interface LinkItem {
  name: string;
  description: string;
  tag?: string;
  url: string;
  iconName?: string; // Using string to map to Lucide icons in component if needed, or pass node directly
}

export interface Category {
  id: string;
  title: string;
  icon: ReactNode;
  items: LinkItem[];
}
