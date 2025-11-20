import React, { useState, useMemo, useEffect } from 'react';
import { ImagePrompt } from '../types';
import { useImage } from '../context/ImageContext';
import ImageCard from '../components/ImageCard';
import CategoryFilter from '../components/CategoryFilter';
import SkeletonCard from '../components/SkeletonCard';
import { useUser } from '../context/UserContext';

const FreeImagesPage: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [selectedMain, setSelectedMain] = useState<string | null>(null);
    const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
    const [selectedDemographic, setSelectedDemographic] = useState<string | null>(null);
    const { toggleLike, toggleSave } = useUser();
    const { images } = useImage();

    useEffect(() => {
        // Simulate network request
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const freeImages = useMemo(() => images.filter(p => !p.isPremium), [images]);
    
    const filteredImages = useMemo(() => {
        return freeImages.filter(image => {
            const mainMatch = !selectedMain || image.categories.main === selectedMain;
            const subCategoryMatch = !selectedSubCategory || image.categories.subCategory === selectedSubCategory;
            
            // Only filter by demographic if Main category is Regional, otherwise ignore demographic filter
            const demographicMatch = selectedMain !== 'Regional' || !selectedDemographic || image.categories.demographic === selectedDemographic;
            
            return mainMatch && subCategoryMatch && demographicMatch;
        });
    }, [freeImages, selectedMain, selectedSubCategory, selectedDemographic]);

    return (
        <div>
            <h1 className="text-4xl font-bold text-center my-8">Free Image Prompts</h1>
            <CategoryFilter 
                selectedMain={selectedMain}
                setSelectedMain={setSelectedMain}
                selectedSubCategory={selectedSubCategory}
                setSelectedSubCategory={setSelectedSubCategory}
                selectedDemographic={selectedDemographic}
                setSelectedDemographic={setSelectedDemographic}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" aria-busy={isLoading}>
                {isLoading 
                    ? Array.from({ length: 8 }).map((_, index) => <SkeletonCard key={index} />)
                    : filteredImages.length > 0 ? filteredImages.map(p => <ImageCard key={p.id} imagePrompt={p} onGenerateClick={() => {}} onLike={toggleLike} onSave={toggleSave} />)
                    : <div className="col-span-full text-center text-gray-400 py-10">No images found for selected filters.</div>
                }
            </div>
        </div>
    );
};

export default FreeImagesPage;