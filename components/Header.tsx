import React from 'react';
import { Bot, BarChart2, FileText, BrainCircuit, FileInput, LucideIcon, Settings } from 'lucide-react';
import { AppView } from '../types';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
    activeView: AppView;
    onNavigate: (view: AppView) => void;
    onOpenSettings: () => void;
}

const navItems: { view: AppView; label: string; icon: LucideIcon; }[] = [
    { view: 'analysis', label: 'Input & Analysis', icon: FileInput },
    { view: 'visualizations', label: 'Visualizations', icon: BarChart2 },
    { view: 'reports', label: 'Export & Reports', icon: FileText },
    { view: 'model', label: 'Model Info', icon: BrainCircuit },
];

const Header: React.FC<HeaderProps> = ({ activeView, onNavigate, onOpenSettings }) => {
  return (
    <aside className="w-64 bg-bg-200 h-screen sticky top-0 flex-shrink-0 flex flex-col border-r border-bg-300">
      <div className="flex items-center space-x-3 p-4 border-b border-bg-300">
        <Bot size={32} className="text-primary" />
        <h1 className="text-lg font-bold text-text-base tracking-tight">
          MethoPro Sentiment
        </h1>
      </div>
      <nav className="flex flex-col p-4 space-y-2 flex-grow">
        {navItems.map(item => (
          <button
            key={item.view}
            onClick={() => onNavigate(item.view)}
            className={`flex items-center px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 w-full text-left transform hover:scale-105 ${
              activeView === item.view
                ? 'bg-primary text-text-inverted shadow-md'
                : 'text-text-muted hover:bg-bg-300 hover:text-text-base'
            }`}
          >
              <item.icon size={20} className="mr-3" />
              {item.label}
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-bg-300">
        <button
          onClick={onOpenSettings}
          className="w-full mb-2 p-3 rounded-lg flex items-center justify-center bg-bg-300 text-text-muted hover:bg-bg-400 hover:text-text-base transition-colors"
        >
          <Settings size={20} className="mr-2"/>
          <span className="text-sm font-medium">Customize</span>
        </button>
        <ThemeToggle />
      </div>
    </aside>
  );
};

export default Header;