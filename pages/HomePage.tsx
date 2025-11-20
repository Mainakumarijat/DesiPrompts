import React, { useState, useEffect, useMemo } from 'react';
import { Page, ImagePrompt, Testimonial } from '../types';
import { BLOG_POSTS, TESTIMONIALS, ICONS } from '../constants';
import ImageCard from '../components/ImageCard';
import BlogCard from '../components/BlogCard';
import SkeletonCard from '../components/SkeletonCard';
import { useUser } from '../context/UserContext';
import { useImage } from '../context/ImageContext';
import ImageSlider from '../components/ImageSlider';
import AdPlaceholder from '../components/AdPlaceholder';
import PromptOfTheDay from '../components/PromptOfTheDay';

interface HomePageProps {
  setCurrentPage: (page: Page) => void;
  onGenerateClick: (prompt: ImagePrompt) => void;
  onBlogClick: (slug: string) => void;
}

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
        <div className="flex text-yellow-400">
            {[...Array(fullStars)].map((_, i) => <span key={`full_${i}`}><ICONS.StarFull className="w-5 h-5" /></span>)}
            {hasHalfStar && <span key="half"><ICONS.StarHalf className="w-5 h-5" /></span>}
            {[...Array(emptyStars)].map((_, i) => <span key={`empty_${i}`}><ICONS.StarFull className="w-5 h-5 text-gray-600" /></span>)}
        </div>
    );
};


const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="bg-base-200 p-6 rounded-lg shadow-lg flex flex-col h-full">
        <div className="flex-grow">
            <StarRating rating={testimonial.rating} />
            <p className="text-gray-300 italic my-4">"{testimonial.quote}"</p>
        </div>
        <div>
            <p className="font-bold text-white">{testimonial.name}</p>
            <p className="text-sm text-brand-secondary">{testimonial.role}, {testimonial.city}</p>
        </div>
    </div>
);


const HomePage: React.FC<HomePageProps> = ({ setCurrentPage, onGenerateClick, onBlogClick }) => {
  const [isLoading, setIsLoading] = useState(true);
  const { toggleLike, toggleSave } = useUser();
  const { images } = useImage();
  
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const featuredPrompts = useMemo(() => images.slice(0, 8), [images]);
  const trendingPrompts = useMemo(() => [...images].sort((a, b) => b.stats.likes - a.stats.likes).slice(0, 8), [images]);
  const mixedFeed = useMemo(() => images.slice(0, 6), [images]);
  const latestBlogs = BLOG_POSTS.slice(0, 2);

  // Deterministically pick a prompt based on the day
  const promptOfTheDay = useMemo(() => {
      const today = new Date();
      const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
      const index = seed % images.length;
      return images[index];
  }, [images]);

  return (
    <div className="space-y-24">
      <section className="text-center pt-16 pb-8">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
          Crafting Visual Wonders
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Explore a universe of AI-generated art with prompts tailored for rich, cultural storytelling. Your creative journey starts here.
        </p>
        <button onClick={() => setCurrentPage(Page.Free)} className="mt-8 px-8 py-3 bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold rounded-lg shadow-lg hover:scale-105 transform transition-transform">
          Explore All Prompts
        </button>
      </section>

      <PromptOfTheDay promptData={promptOfTheDay} onGenerateClick={onGenerateClick} />

      <ImageSlider title="Featured Prompts" prompts={featuredPrompts} onGenerateClick={onGenerateClick} onLike={toggleLike} onSave={toggleSave} isLoading={isLoading} onMoreClick={() => setCurrentPage(Page.Free)} />
      <ImageSlider title="Trending Now" prompts={trendingPrompts} onGenerateClick={onGenerateClick} onLike={toggleLike} onSave={toggleSave} isLoading={isLoading} onMoreClick={() => setCurrentPage(Page.Free)} />

      <section>
        <h2 className="text-3xl font-bold text-center mb-8">Discover More</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : mixedFeed.map((p, index) => (
                <React.Fragment key={p.id}>
                    <ImageCard imagePrompt={p} onGenerateClick={onGenerateClick} onLike={toggleLike} onSave={toggleSave} />
                    {(index + 1) % 1 === 0 && <AdPlaceholder />}
                </React.Fragment>
              ))
          }
        </div>
      </section>
      
      <section>
        <h2 className="text-3xl font-bold text-center mb-8">Loved by Indian Creators</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map(t => <TestimonialCard key={t.id} testimonial={t}/>)}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-center mb-8">From Our Blog</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto" aria-busy={isLoading}>
          {isLoading
            ? Array.from({ length: 2 }).map((_, i) => <SkeletonCard key={i} />)
            : latestBlogs.map(post => <BlogCard key={post.id} post={post} onClick={onBlogClick} />)
          }
        </div>
      </section>
    </div>
  );
};

export default HomePage;