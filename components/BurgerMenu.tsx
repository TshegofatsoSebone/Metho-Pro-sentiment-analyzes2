import React, { useState, useEffect } from 'react';
import { Menu, X, LucideIcon } from 'lucide-react';
import { AppView } from '../types';

interface NavItem {
    view: AppView;
    label: string;
    icon: LucideIcon;
}
interface BurgerMenuProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  navItems: NavItem[];
}

const BurgerMenu: React.FC<BurgerMenuProps> = ({ activeView, onNavigate, navItems }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);

    // Prevent scrolling when the menu is open
    document.body.style.overflow = isOpen ? 'hidden' : 'auto';

    return () => {
      window.removeEventListener('keydown', handleEsc);
      // Restore scrolling when component unmounts
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const handleNavigation = (view: AppView) => {
    onNavigate(view);
    setIsOpen(false);
  }

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="p-2 text-gray-300 hover:text-white" aria-label="Open menu">
        <Menu size={28} />
      </button>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-30 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      ></div>

      {/* Menu Panel */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-blue-900 border-r border-blue-700 shadow-2xl z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="menu-title"
      >
        <div className="flex items-center justify-between p-4 border-b border-blue-700">
           <h2 id="menu-title" className="text-lg font-semibold text-white">Menu</h2>
          <button onClick={() => setIsOpen(false)} className="p-2 text-gray-400 hover:text-white" aria-label="Close menu">
            <X size={28} />
          </button>
        </div>
        <nav className="flex flex-col p-4 space-y-2">
          {navItems.map(item => (
            <button
              key={item.view}
              onClick={() => handleNavigation(item.view)}
              className={`flex items-center px-4 py-3 rounded-lg text-base font-medium transition-colors duration-200 w-full text-left ${
                activeView === item.view
                  ? 'bg-cyan-500/20 text-cyan-300'
                  : 'text-gray-200 hover:bg-blue-800'
              }`}
            >
                <item.icon size={20} className="mr-3" />
                {item.label}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
};

export default BurgerMenu;