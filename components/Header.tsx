import React, { useState, useRef, useEffect } from 'react';
import { Page } from '../types';
import { NAV_LINKS, ICONS } from '../constants';
import { useUser } from '../context/UserContext';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const { currentUser, signOut, openAuthModal } = useUser();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSignOut = () => {
    signOut();
    setIsDropdownOpen(false);
    setCurrentPage(Page.Home);
  };

  const visibleNavLinks = NAV_LINKS.filter(link => {
    if (link.name === Page.Account) return !!currentUser;
    return true;
  });

  return (
    <header className="bg-base-200/80 backdrop-blur-sm sticky top-0 z-40 shadow-md">
      <nav className="container mx-auto px-6 py-3 flex justify-between items-center gap-4">
        <button onClick={() => setCurrentPage(Page.Home)} className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary flex-shrink-0">
          Desiprompt.in
        </button>
        
        <div className="hidden md:flex items-center gap-8 mx-auto">
            <ul className="flex items-center space-x-8">
              {visibleNavLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => setCurrentPage(link.name)}
                    className={`font-semibold transition-colors whitespace-nowrap ${
                      currentPage === link.name
                        ? 'text-brand-secondary'
                        : 'text-gray-300 hover:text-brand-secondary'
                    }`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
        </div>

        <div className="flex items-center space-x-4 flex-shrink-0">
            {currentUser ? (
              <div className="relative" ref={dropdownRef}>
                <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-primary hover:border-brand-secondary transition-colors">
                    <img src={currentUser.photoUrl} alt="User profile" className="w-full h-full object-cover" />
                </button>
                {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-base-300 rounded-md shadow-lg py-1 z-50 animate-fade-in-up">
                        <button onClick={() => { setCurrentPage(Page.Account); setIsDropdownOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-base-200">
                            My Account
                        </button>
                        <button onClick={handleSignOut} className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-base-200">
                            Sign Out
                        </button>
                    </div>
                )}
              </div>
            ) : (
                <button 
                  onClick={openAuthModal}
                  className="hidden md:flex items-center justify-center space-x-2 bg-white text-gray-800 font-semibold px-4 py-2 rounded-md hover:bg-gray-200 transition-colors"
                >
                    <ICONS.Google className="w-5 h-5" />
                    <span>Continue</span>
                </button>
            )}

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="p-2 rounded-md text-gray-300 hover:text-white hover:bg-base-300"
                    aria-label="Open main menu"
                    aria-expanded={isMobileMenuOpen}
                    aria-controls="mobile-menu"
                >
                    {isMobileMenuOpen ? <ICONS.Close className="w-6 h-6" /> : <ICONS.Menu className="w-6 h-6" />}
                </button>
            </div>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      <div 
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-screen border-t border-base-300' : 'max-h-0'}`}
      >
        <div className="p-4 flex flex-col space-y-2">
          {visibleNavLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => {
                setCurrentPage(link.name);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full text-left font-semibold p-3 rounded-md transition-colors ${
                currentPage === link.name
                  ? 'bg-brand-primary text-white'
                  : 'text-gray-300 hover:bg-base-300'
              }`}
            >
              {link.name}
            </button>
          ))}
           {!currentUser && (
             <button 
              onClick={() => {
                  openAuthModal();
                  setIsMobileMenuOpen(false);
              }}
              className="mt-2 w-full flex items-center justify-center space-x-2 bg-white text-gray-800 font-semibold px-4 py-2 rounded-md hover:bg-gray-200 transition-colors"
            >
                <ICONS.Google className="w-5 h-5" />
                <span>Continue with Google</span>
            </button>
           )}
        </div>
      </div>
    </header>
  );
};

export default Header;