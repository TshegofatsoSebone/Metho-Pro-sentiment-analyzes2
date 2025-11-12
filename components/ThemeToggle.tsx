import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useThemeManager } from '../hooks/useThemeManager';

const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useThemeManager();

    return (
        <button
            onClick={toggleTheme}
            className="w-full p-3 rounded-lg flex items-center justify-center bg-bg-300 text-text-muted hover:bg-bg-400 hover:text-text-base transition-colors"
            aria-label="Toggle theme"
        >
            {theme === 'light' ? <Moon size={20} className="mr-2" /> : <Sun size={20} className="mr-2" />}
            <span className="text-sm font-medium">{theme === 'light' ? 'Night Mode' : 'Day Mode'}</span>
        </button>
    );
};

export default ThemeToggle;