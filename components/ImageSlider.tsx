import React, { useRef } from 'react';
import { ImagePrompt } from '../types';
import ImageCard from './ImageCard';
import SkeletonCard from './SkeletonCard';
import { ICONS } from '../constants';

interface ImageSliderProps {
    title: string;
    prompts: ImagePrompt[];
    isLoading: boolean;
    onGenerateClick: (prompt: ImagePrompt) => void;
    onLike: (imageId: string) => void;
    onSave: (imageId: string) => void;
    onMoreClick?: () => void;
}

const ImageSlider: React.FC<ImageSliderProps> = ({ title, prompts, isLoading, onGenerateClick, onLike, onSave, onMoreClick }) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
            scrollContainerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section className="relative">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold">{title}</h2>
                <div className="flex items-center space-x-2">
                    {onMoreClick && (
                        <button onClick={onMoreClick} className="text-brand-secondary font-semibold hover:text-brand-primary transition-colors">
                            More &rarr;
                        </button>
                    )}
                    <button onClick={() => scroll('left')} className="p-2 rounded-full bg-base-200 hover:bg-base-300 transition-colors" aria-label={`Scroll left in ${title}`}>
                        <ICONS.ChevronLeft className="w-5 h-5"/>
                    </button>
                     <button onClick={() => scroll('right')} className="p-2 rounded-full bg-base-200 hover:bg-base-300 transition-colors" aria-label={`Scroll right in ${title}`}>
                        <ICONS.ChevronRight className="w-5 h-5"/>
                    </button>
                </div>
            </div>
            <div 
                ref={scrollContainerRef} 
                className="flex space-x-6 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide"
                aria-busy={isLoading}
                role="region"
                aria-label={`${title} prompts carousel`}
            >
                {isLoading 
                    ? Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 snap-start">
                            <SkeletonCard />
                        </div>
                      ))
                    : prompts.map(p => (
                        <div key={p.id} className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 snap-start">
                            <ImageCard imagePrompt={p} onGenerateClick={onGenerateClick} onLike={onLike} onSave={onSave} />
                        </div>
                      ))
                }
            </div>
        </section>
    );
};

export default ImageSlider;
