import React from 'react';
import { Category } from '../types';
import { CATEGORIES, DEMOGRAPHIC_CATEGORIES } from '../constants';

interface CategoryFilterProps {
    selectedMain: string | null;
    setSelectedMain: (category: string | null) => void;
    selectedSubCategory: string | null;
    setSelectedSubCategory: (category: string | null) => void;
    selectedDemographic: string | null;
    setSelectedDemographic: (category: string | null) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
    selectedMain, setSelectedMain,
    selectedSubCategory, setSelectedSubCategory,
    selectedDemographic, setSelectedDemographic
}) => {

    const mainCategories = CATEGORIES;
    const subCategories = mainCategories.find(c => c.name === selectedMain)?.subCategories || [];
    
    // Demographic filter is only shown for Regional category
    const showDemographics = selectedMain === 'Regional';

    const handleMainClick = (name: string) => {
        const newSelection = selectedMain === name ? null : name;
        setSelectedMain(newSelection);
        setSelectedSubCategory(null);
        setSelectedDemographic(null);
    };
    
    const renderFilterGroup = (title: string, items: Category[], selected: string | null, handler: (name: string) => void) => (
        <div className="mb-4 animate-fade-in-up">
            <h4 className="font-semibold text-gray-400 mb-2">{title}</h4>
            <div className="flex flex-wrap gap-2">
                {items.map(item => (
                    <button
                        key={item.name}
                        onClick={() => handler(item.name)}
                        className={`px-3 py-1 text-sm rounded-full transition-all duration-200 ${selected === item.name ? 'bg-gradient-to-r from-brand-primary to-brand-secondary text-white shadow-lg' : 'bg-base-300 text-gray-300 hover:bg-base-100'}`}
                    >
                        {item.name}
                    </button>
                ))}
            </div>
        </div>
    );

    return (
        <div className="bg-base-200 p-4 rounded-lg mb-8">
            {renderFilterGroup("Category", mainCategories, selectedMain, handleMainClick)}
            
            {selectedMain && subCategories.length > 0 && (
                renderFilterGroup("Sub Categories", subCategories, selectedSubCategory, (name) => setSelectedSubCategory(selectedSubCategory === name ? null : name))
            )}
            
            {showDemographics && (
                renderFilterGroup("Demographics", DEMOGRAPHIC_CATEGORIES, selectedDemographic, (name) => setSelectedDemographic(selectedDemographic === name ? null : name))
            )}
        </div>
    );
};

export default CategoryFilter;