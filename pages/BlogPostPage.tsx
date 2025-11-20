import React, { useEffect, useState } from 'react';
import { BlogPost } from '../types';
import { BLOG_POSTS, ICONS } from '../constants';

interface BlogPostPageProps {
    slug: string;
    onBack: () => void;
}

const BlogPostPage: React.FC<BlogPostPageProps> = ({ slug, onBack }) => {
    const [post, setPost] = useState<BlogPost | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate fetching a single post from backend
        setIsLoading(true);
        const timer = setTimeout(() => {
            const foundPost = BLOG_POSTS.find(p => p.slug === slug);
            setPost(foundPost || null);
            setIsLoading(false);
        }, 600);
        return () => clearTimeout(timer);
    }, [slug]);

    if (isLoading) {
        return (
            <div className="max-w-4xl mx-auto py-12 animate-pulse">
                <div className="h-8 bg-base-300 rounded w-1/4 mb-8"></div>
                <div className="h-64 bg-base-300 rounded-xl mb-8"></div>
                <div className="h-10 bg-base-300 rounded w-3/4 mb-6"></div>
                <div className="space-y-4">
                    <div className="h-4 bg-base-300 rounded w-full"></div>
                    <div className="h-4 bg-base-300 rounded w-full"></div>
                    <div className="h-4 bg-base-300 rounded w-5/6"></div>
                </div>
            </div>
        );
    }

    if (!post) {
        return (
            <div className="text-center py-20">
                <h1 className="text-3xl font-bold mb-4">Post Not Found</h1>
                <button onClick={onBack} className="text-brand-secondary hover:underline">Back to Blog</button>
            </div>
        );
    }

    return (
        <article className="max-w-4xl mx-auto py-8 px-4">
            <button 
                onClick={onBack} 
                className="flex items-center space-x-2 text-gray-400 hover:text-white mb-8 transition-colors group"
            >
                <ICONS.ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span>Back to Articles</span>
            </button>

            <header className="mb-10">
                <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map(tag => (
                        <span key={tag} className="bg-brand-primary/20 text-brand-secondary text-sm px-3 py-1 rounded-full">
                            {tag}
                        </span>
                    ))}
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">{post.title}</h1>
                
                <div className="flex items-center justify-between border-y border-base-300 py-6">
                    <div className="flex items-center space-x-4">
                        <img src={post.author.avatar} alt={post.author.name} className="w-12 h-12 rounded-full" />
                        <div>
                            <p className="font-bold text-white">{post.author.name}</p>
                            <p className="text-sm text-gray-400">{post.author.role}</p>
                        </div>
                    </div>
                    <div className="text-right text-sm text-gray-400">
                        <p>{post.publishedAt}</p>
                        <p>{post.readTime}</p>
                    </div>
                </div>
            </header>

            <div className="mb-10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                    src={post.coverImage} 
                    alt={post.title} 
                    className="w-full object-cover"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://picsum.photos/1200/600?grayscale';
                    }}
                />
            </div>

            <div 
                className="prose prose-lg prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: post.content }}
            >
                {/* Dynamic HTML content */}
            </div>
            
            {/* Share Section */}
            <div className="mt-16 pt-8 border-t border-base-300 flex justify-between items-center">
                <span className="font-semibold text-gray-300">Share this article</span>
                <div className="flex space-x-4">
                    <button className="p-2 bg-base-200 rounded-full hover:bg-base-300 text-gray-300 hover:text-white transition-colors">
                        <ICONS.X className="w-5 h-5" />
                    </button>
                    <button className="p-2 bg-base-200 rounded-full hover:bg-base-300 text-gray-300 hover:text-white transition-colors">
                        <ICONS.Facebook className="w-5 h-5" />
                    </button>
                    <button className="p-2 bg-base-200 rounded-full hover:bg-base-300 text-gray-300 hover:text-white transition-colors">
                        <ICONS.Copy className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </article>
    );
};

export default BlogPostPage;