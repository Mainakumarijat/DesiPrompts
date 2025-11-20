import React from 'react';
import { BlogPost } from '../types';

interface BlogCardProps {
  post: BlogPost;
  onClick: (slug: string) => void;
}

const BlogCard: React.FC<BlogCardProps> = ({ post, onClick }) => {
  return (
    <div 
      onClick={() => onClick(post.slug)}
      className="bg-base-200 rounded-xl overflow-hidden shadow-lg transform hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 cursor-pointer group border border-base-300"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
            src={post.coverImage} 
            alt={post.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
            loading="lazy" 
            onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://picsum.photos/600/400?grayscale';
            }}
        />
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
            {post.tags.slice(0, 2).map(tag => (
                <span key={tag} className="bg-black/60 backdrop-blur-sm text-xs font-semibold text-white px-2 py-1 rounded-md">
                    {tag}
                </span>
            ))}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center text-xs text-gray-400 mb-3 space-x-2">
           <span>{post.publishedAt}</span>
           <span>•</span>
           <span>{post.readTime}</span>
        </div>
        <h3 className="text-xl font-bold mb-3 text-gray-100 group-hover:text-brand-secondary transition-colors line-clamp-2">{post.title}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
        
        <div className="flex items-center mt-4 border-t border-base-300 pt-4">
            <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full mr-3" />
            <div>
                <p className="text-sm font-medium text-gray-200">{post.author.name}</p>
                <p className="text-xs text-gray-500">{post.author.role}</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;