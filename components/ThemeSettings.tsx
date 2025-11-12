import React from 'react';
import Modal from './Modal';
import { useThemeManager } from '../hooks/useThemeManager';
import { Check } from 'lucide-react';

interface ThemeSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

const ThemeSettings: React.FC<ThemeSettingsProps> = ({ isOpen, onClose }) => {
    const { schemes, colorScheme, setColorScheme } = useThemeManager();

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Customize Theme">
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-text-base">Color Scheme</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {schemes.map(scheme => (
                        <button
                            key={scheme.name}
                            onClick={() => setColorScheme(scheme.name)}
                            className={`relative w-full p-4 rounded-lg border-2 transition-all ${
                                colorScheme.name === scheme.name ? 'border-primary' : 'border-bg-300 hover:border-primary/50'
                            }`}
                        >
                            <div className="flex items-center space-x-3">
                                 <div className="flex -space-x-2">
                                    <div className="w-6 h-6 rounded-full border-2 border-bg-base" style={{ backgroundColor: `hsl(${scheme.light['--color-primary']})`}}></div>
                                    <div className="w-6 h-6 rounded-full border-2 border-bg-base" style={{ backgroundColor: `hsl(${scheme.light['--color-accent']})`}}></div>
                                </div>
                                <span className="font-medium text-text-base">{scheme.name}</span>
                            </div>
                            {colorScheme.name === scheme.name && (
                                <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                                    <Check size={16} className="text-text-inverted" />
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </Modal>
    );
};

export default ThemeSettings;
