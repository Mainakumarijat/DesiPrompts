import React, { useState, useMemo, useEffect } from 'react';
import { ImagePrompt } from '../types';
import { useImage } from '../context/ImageContext';
import ImageCard from '../components/ImageCard';
import Pagination from '../components/Pagination';
import CategoryFilter from '../components/CategoryFilter';
import { useUser } from '../context/UserContext';
import { useToast } from '../context/ToastContext';

interface SearchPageProps {
  query: string;
}

const ITEMS_PER_PAGE = 12;

const SearchPage: React.FC<SearchPageProps> = ({ query }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMain, setSelectedMain] = useState<string | null>(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [selectedDemographic, setSelectedDemographic] = useState<string | null>(null);
  
  const { toggleLike, toggleSave } = useUser();
  const { addToast } = useToast();
  const { images } = useImage();

  const searchResults = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    // Split by spaces to handle multi-word queries in any order
    const searchTerms = normalizedQuery.split(/\s+/).filter(t => t.length > 0);
    
    return images.filter(p => {
        // Search Logic
        let isMatch = true;
        if (searchTerms.length > 0) {
             const searchableText = [
                p.prompt,
                p.categories.main,
                p.categories.subCategory || '',
                p.categories.demographic || '',
                ...(p.tags || [])
            ].join(' ').toLowerCase();

            // AND search: all terms must be present in the searchable text
            isMatch = searchTerms.every(term => searchableText.includes(term));
        }
        
        // Filter Logic
        const matchesMain = !selectedMain || p.categories.main === selectedMain;
        const matchesSubCategory = !selectedSubCategory || p.categories.subCategory === selectedSubCategory;
        
        // Only apply demographic filter if category is Regional
        const matchesDemographic = selectedMain !== 'Regional' || !selectedDemographic || p.categories.demographic === selectedDemographic;

        return isMatch && matchesMain && matchesSubCategory && matchesDemographic;
    });
  }, [query, selectedMain, selectedSubCategory, selectedDemographic, images]);

  const totalPages = Math.ceil(searchResults.length / ITEMS_PER_PAGE);

  const paginatedResults = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return searchResults.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [currentPage, searchResults]);

  // Reset to page 1 when query or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [query, selectedMain, selectedSubCategory, selectedDemographic]);
  
  return (
    <div>
      <h1 className="text-4xl font-bold text-center my-8">
        {query ? (
          <>Search Results for <span className="text-brand-secondary">"{query}"</span></>
        ) : 'Search Prompts'}
      </h1>

      <CategoryFilter 
        selectedMain={selectedMain}
        setSelectedMain={setSelectedMain}
        selectedSubCategory={selectedSubCategory}
        setSelectedSubCategory={setSelectedSubCategory}
        selectedDemographic={selectedDemographic}
        setSelectedDemographic={setSelectedDemographic}
      />

      {searchResults.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginatedResults.map(p => (
              <ImageCard 
                key={p.id} 
                imagePrompt={p} 
                onGenerateClick={() => {}} 
                onLike={toggleLike} 
                onSave={toggleSave}
              />
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      ) : (
        <div className="text-center py-20">
          <p className="text-2xl font-semibold text-gray-300">No Results Found</p>
          <p className="text-gray-500 mt-4">
            We couldn't find any prompts matching your search or filter combination.
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchPage;