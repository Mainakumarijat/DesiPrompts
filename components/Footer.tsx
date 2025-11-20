import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-base-200 mt-12 border-t border-base-300">
      <div className="container mx-auto px-6 py-8 text-center text-gray-400">
        <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-200 mb-4">Stay Connected</h3>
            <div className="flex justify-center space-x-6">
                {SOCIAL_LINKS.map(link => (
                    <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={`Follow us on ${link.name}`} className="text-gray-400 hover:text-brand-secondary transition-colors duration-300">
                        <link.icon className="w-8 h-8" />
                    </a>
                ))}
            </div>
        </div>
        <p>&copy; {new Date().getFullYear()} Desiprompt.in. All rights reserved.</p>
        <p className="text-sm mt-2">Discover and create with the power of AI.</p>
      </div>
    </footer>
  );
};

export default Footer;