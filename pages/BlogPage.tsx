import React, { useState, useEffect, useMemo } from 'react';
import { BLOG_POSTS, ICONS } from '../constants';
import BlogCard from '../components/BlogCard';
import SkeletonCard from '../components/SkeletonCard';

interface BlogPageProps {
    onPostClick: (slug: string) => void;
}

const BlogPage: React.FC<BlogPageProps> = ({ onPostClick }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [filterTag, setFilterTag] = useState<string | null>(null);

  useEffect(() => {
    // Simulate network request to backend
    const timer = setTimeout(() => {
        setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const allTags = useMemo(() => {
      const tags = new Set<string>();
      BLOG_POSTS.forEach(post => post.tags.forEach(tag => tags.add(tag)));
      return Array.from(tags);
  }, []);

  const filteredPosts = useMemo(() => {
      if (!filterTag) return BLOG_POSTS;
      return BLOG_POSTS.filter(post => post.tags.includes(filterTag));
  }, [filterTag]);

  return (
    <div className="container mx-auto px-4">
        <div className="text-center py-12">
            <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary mb-4">
                Desi Insights
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
                Tutorials, cultural deep-dives, and latest trends in AI art generation.
            </p>
            
            {/* Filter Tags */}
            <div className="flex flex-wrap justify-center gap-2 mb-12">
                <button 
                    onClick={() => setFilterTag(null)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${!filterTag ? 'bg-white text-black' : 'bg-base-300 text-gray-400 hover:bg-base-200'}`}
                >
                    All
                </button>
                {allTags.map(tag => (
                    <button 
                        key={tag}
                        onClick={() => setFilterTag(tag === filterTag ? null : tag)}
                        className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${filterTag === tag ? 'bg-brand-primary text-white' : 'bg-base-300 text-gray-400 hover:bg-base-200'}`}
                    >
                        {tag}
                    </button>
                ))}
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" aria-busy={isLoading}>
            {isLoading
              ? Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
              : filteredPosts.map(post => (
                  <BlogCard key={post.id} post={post} onClick={onPostClick} />
              ))
            }
        </div>
        
        {!isLoading && filteredPosts.length === 0 && (
            <div className="text-center py-20">
                <p className="text-gray-500">No articles found for this category.</p>
            </div>
        )}
    </div>
  );
};

export default BlogPage;