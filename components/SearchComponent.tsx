import React, { useState } from 'react';
import { ICONS } from '../constants';

interface SearchComponentProps {
  onSearch: (query: string) => void;
}

const SearchComponent: React.FC<SearchComponentProps> = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    return (
        <div className="relative max-w-2xl mx-auto mb-8">
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for prompts..."
                    className="w-full bg-base-200 border-2 border-base-300 rounded-lg py-3 pl-12 pr-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent shadow-lg"
                    aria-label="Search prompts"
                />
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <ICONS.Search className="w-5 h-5 text-gray-400" />
                </div>
            </form>
        </div>
    );
};

export default SearchComponent;