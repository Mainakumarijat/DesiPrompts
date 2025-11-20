import React from 'react';
import { Page, ImagePrompt, BlogPost, Category, Testimonial, SocialLink } from './types';

/**
 * Navigation links for the main header.
 */
export const NAV_LINKS: { name: Page }[] = [
  { name: Page.Home },
  { name: Page.Free },
  { name: Page.Blog },
  { name: Page.About },
  { name: Page.Account },
];

/**
 * Main categories for filtering image prompts.
 */
export const CATEGORIES: Category[] = [
  {
    name: "Regional",
    subCategories: [
      { name: "Rajasthani" },
      { name: "Marathi" },
    ],
  },
  { 
    name: "Lord Portrait",
    subCategories: [
        { name: "Lord Shiva" },
        { name: "Lord Ganesha" },
        { name: "Lord Hanuman" },
        { name: "Lord Krishna" }
    ]
  },
];

/**
 * Demographic categories for filtering (Only for Regional).
 */
export const DEMOGRAPHIC_CATEGORIES: Category[] = [
    { name: "Man" },
    { name: "Women" },
    { name: "Child" },
];

// Cloudinary Base URL Placeholder
const CLOUDINARY_BASE = "https://res.cloudinary.com/demo/image/upload";

/**
 * Collection of image prompts using Cloudinary structure.
 */
export const IMAGE_PROMPTS: ImagePrompt[] = [
    {
        id: 'reg01',
        url: `${CLOUDINARY_BASE}/v1/desiprompt/rajasthani-man-desert`,
        prompt: "A Rajasthani man with a majestic mustache and a vibrant turban, smiling warmly, detailed portrait, traditional attire, desert background, golden hour lighting, 8k, photorealistic.",
        isPremium: false,
        categories: { main: 'Regional', subCategory: 'Rajasthani', demographic: 'Man' },
        tags: ['mustache', 'turban', 'portrait', 'culture', 'india', 'traditional', 'desert'],
        stats: { likes: 1240, saves: 340, shares: 150 }
    },
    {
        id: 'reg02',
        url: `${CLOUDINARY_BASE}/v1/desiprompt/marathi-woman-saree`,
        prompt: "A Marathi woman in a traditional Paithani saree with a nose ring (nath), smiling gently, temple background, soft natural lighting, cinematic portrait.",
        isPremium: false,
        categories: { main: 'Regional', subCategory: 'Marathi', demographic: 'Women' },
        tags: ['saree', 'nath', 'marathi', 'maharashtra', 'traditional', 'portrait', 'jewelry'],
        stats: { likes: 2100, saves: 560, shares: 320 }
    },
    {
        id: 'lord01',
        url: `${CLOUDINARY_BASE}/v1/desiprompt/ganesha-cosmic`,
        prompt: "Lord Ganesha portrait, hyper-detailed, ornate, gold and jewel tones, cosmic background, divine aura, digital painting, 4k, spiritual art.",
        isPremium: false,
        categories: { main: 'Lord Portrait', subCategory: 'Lord Ganesha' },
        tags: ['god', 'divine', 'mythology', 'spiritual', 'cosmic', 'hinduism', 'ganpati'],
        stats: { likes: 3500, saves: 980, shares: 600 }
    },
    {
        id: 'reg03',
        url: `${CLOUDINARY_BASE}/v1/desiprompt/rajasthani-child-play`,
        prompt: "A joyful Rajasthani child playing in the sand dunes, wearing colorful traditional clothes, candid moment, sharp focus, blurred desert background.",
        isPremium: false,
        categories: { main: 'Regional', subCategory: 'Rajasthani', demographic: 'Child' },
        tags: ['child', 'playful', 'desert', 'rajasthan', 'colorful', 'candid', 'happy'],
        stats: { likes: 1560, saves: 420, shares: 180 }
    },
    {
        id: 'lord02',
        url: `${CLOUDINARY_BASE}/v1/desiprompt/shiva-meditation`,
        prompt: "Hyperrealistic portrait of Lord Shiva meditating on Mount Kailash, galaxy in the background, third eye glowing, serene and powerful, digital masterpiece, 8k resolution.",
        isPremium: true,
        categories: { main: 'Lord Portrait', subCategory: 'Lord Shiva' },
        tags: ['god', 'meditation', 'mountain', 'spiritual', 'hinduism', 'divine', 'shiva'],
        stats: { likes: 4200, saves: 1500, shares: 1200 }
    },
    {
        id: 'reg04',
        url: `${CLOUDINARY_BASE}/v1/desiprompt/marathi-warrior-king`,
        prompt: "An epic cinematic shot of a Marathi warrior king on a horse, overlooking a valley from a fort, dramatic sky, armor glinting in the sun, style of a historical epic movie.",
        isPremium: true,
        categories: { main: 'Regional', subCategory: 'Marathi', demographic: 'Man' },
        tags: ['historical', 'soldier', 'horse', 'fort', 'epic', 'maharashtra', 'warrior'],
        stats: { likes: 2800, saves: 890, shares: 450 }
    },
    {
        id: 'reg05',
        url: `${CLOUDINARY_BASE}/v1/desiprompt/rajasthani-woman-palace`,
        prompt: "A Rajasthani woman in a beautiful lehenga, standing in a majestic palace courtyard with intricate architecture, Vogue magazine cover style, high fashion photography, dramatic lighting.",
        isPremium: true,
        categories: { main: 'Regional', subCategory: 'Rajasthani', demographic: 'Women' },
        tags: ['luxury', 'palace', 'vogue', 'editorial', 'style', 'rajasthan', 'fashion'],
        stats: { likes: 1340, saves: 480, shares: 210 }
    },
    {
        id: 'lord03',
        url: `${CLOUDINARY_BASE}/v1/desiprompt/hanuman-strength`,
        prompt: "Lord Hanuman showing immense strength, holding a mace (gada), muscular build, glowing orange aura, stormy sky background, intense expression, hyper-realistic 3D render.",
        isPremium: false,
        categories: { main: 'Lord Portrait', subCategory: 'Lord Hanuman' },
        tags: ['god', 'hanuman', 'strength', 'bajrangbali', 'devotion', 'power', 'mythology'],
        stats: { likes: 3100, saves: 800, shares: 550 }
    },
    {
        id: 'lord04',
        url: `${CLOUDINARY_BASE}/v1/desiprompt/krishna-flute`,
        prompt: "Lord Krishna playing the flute, surrounded by peacocks in a lush forest (Vrindavan), magical lighting, soft focus, divine blue skin, enchanting smile, digital art.",
        isPremium: false,
        categories: { main: 'Lord Portrait', subCategory: 'Lord Krishna' },
        tags: ['god', 'krishna', 'flute', 'love', 'peace', 'vrindavan', 'divine'],
        stats: { likes: 3800, saves: 1100, shares: 900 }
    },
    {
        id: 'reg06',
        url: `${CLOUDINARY_BASE}/v1/desiprompt/marathi-child-festive`,
        prompt: "A cute Marathi child dressed as Bal Krishna for Janmashtami, eating butter, messy face, joyful expression, indoor setting with festive decorations.",
        isPremium: false,
        categories: { main: 'Regional', subCategory: 'Marathi', demographic: 'Child' },
        tags: ['child', 'festival', 'janmashtami', 'costume', 'cute', 'marathi', 'krishna'],
        stats: { likes: 1900, saves: 450, shares: 200 }
    }
];

/**
 * Blog posts with rich metadata.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog01',
    slug: 'mastering-ai-prompts-desi-art',
    title: "Mastering AI Prompts: From Simple Ideas to Stunning Desi Art",
    excerpt: "Unlock the full potential of AI image generation. This comprehensive guide walks you through crafting the perfect prompts to capture the true essence of Indian culture.",
    content: `
      <p class="mb-4">Artificial Intelligence has revolutionized the way we create art, but generating culturally accurate images remains a challenge for many. When it comes to Indian themes—whether it's the intricate patterns of a Kanjivaram saree or the chaotic beauty of a Mumbai street market—the devil is in the details.</p>
      
      <h3 class="text-2xl font-bold text-white mt-6 mb-3">Understanding Context</h3>
      <p class="mb-4">The first step to a great prompt is context. Simply saying "Indian woman" often results in generic stereotypes. Instead, specify the region, the attire, and the setting. For example, "A Kerala woman in a Kasavu saree lighting a lamp in a temple courtyard" gives the AI specific visual markers to work with.</p>

      <h3 class="text-2xl font-bold text-white mt-6 mb-3">Lighting and Mood</h3>
      <p class="mb-4">Lighting can dramatically change the emotion of your image. Terms like "golden hour," "diya lighting," "monsoon overcast," or "cinematic teal and orange" work wonders. For festival scenes, try "warm candlelight" or "vibrant firework glow."</p>
      
      <p>By combining specific cultural references with technical photography terms, you can bridge the gap between digital generation and authentic representation.</p>
    `,
    coverImage: `${CLOUDINARY_BASE}/v1/desiprompt/blog-ai-mastery`,
    author: {
        name: 'Arjun Reddy',
        avatar: 'https://i.pravatar.cc/150?u=arjun',
        role: 'Prompt Engineer'
    },
    publishedAt: 'October 26, 2023',
    readTime: '5 min read',
    tags: ['Tutorial', 'AI Art', 'Culture']
  },
  {
    id: 'blog02',
    slug: 'rise-of-regional-ai',
    title: "The Rise of Regional AI: Celebrating India's Diversity",
    excerpt: "Discover how AI is being used to create art that celebrates the rich tapestry of India's regions, moving beyond the mainstream to the specific.",
    content: `
      <p class="mb-4">India is a land of many nations. The visual identity of a Naga warrior is vastly different from a Gujarati merchant. For a long time, AI models struggled with this diversity, often homogenizing Indian faces and clothing. However, with better prompting strategies and fine-tuned models, we are seeing a renaissance of regional digital art.</p>
      
      <h3 class="text-2xl font-bold text-white mt-6 mb-3">Specifics Matter</h3>
      <p class="mb-4">When generating regional art, focus on unique accessories. Mentioning a "Nath" (nose ring) for a Maharashtrian portrait, or a "Kalgi" on a turban for a Punjabi groom, adds layers of authenticity that generic prompts miss.</p>
      
      <p>This movement isn't just about pretty pictures; it's about digital preservation. By creating high-quality representations of our diverse cultures, we ensure they have a place in the digital future.</p>
    `,
    coverImage: `${CLOUDINARY_BASE}/v1/desiprompt/blog-regional-diversity`,
    author: {
        name: 'Priya Singh',
        avatar: 'https://i.pravatar.cc/150?u=priya',
        role: 'Art Historian'
    },
    publishedAt: 'October 22, 2023',
    readTime: '4 min read',
    tags: ['Diversity', 'Regional', 'Opinion']
  },
  {
      id: 'blog03',
      slug: 'future-of-generative-video',
      title: "Beyond Images: The Future of Generative Video in India",
      excerpt: "As we master static images, the next frontier is video. How will text-to-video technologies transform Bollywood and independent Indian storytelling?",
      content: "<p>Content regarding video generation...</p>",
      coverImage: `${CLOUDINARY_BASE}/v1/desiprompt/blog-video-future`,
      author: {
          name: 'Vikram Malhotra',
          avatar: 'https://i.pravatar.cc/150?u=vikram',
          role: 'Tech Journalist'
      },
      publishedAt: 'November 01, 2023',
      readTime: '6 min read',
      tags: ['Video', 'Future Tech', 'Bollywood']
  }
];

/**
 * User testimonials.
 */
export const TESTIMONIALS: Testimonial[] = [
    { id: 't1', name: 'Rohan Sharma', role: 'Wedding Photographer', city: 'Jaipur', quote: 'Desiprompt gives me culturally accurate prompts that save hours of brainstorming. The results are stunning and my clients love them!', rating: 5 },
    { id: 't2', name: 'Priya Mehta', role: 'Content Creator', city: 'Mumbai', quote: 'Getting 100% similar images was always a challenge. With Desiprompt, I can finally maintain a consistent aesthetic for my brand. It\'s a game-changer.', rating: 5 },
    { id: 't3', name: 'Anjali Verma', role: 'Digital Agency Owner', city: 'Delhi', quote: 'The quality of the prompts is unmatched. We\'ve improved our content quality and cut down on stock photo expenses significantly.', rating: 4.5 },
    { id: 't4', name: 'Vikram Singh', role: 'Graphic Designer', city: 'Bengaluru', quote: 'The variety of regional and cinematic prompts is incredible. It pushes my creativity and helps me deliver unique designs.', rating: 5 },
];

export const ICONS = {
    Like: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>,
    Share: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.186 2.25 2.25 0 00-3.933 2.186z" /></svg>,
    Copy: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" /></svg>,
    Generate: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.502L16.5 21.75l-.398-1.248a3.375 3.375 0 00-2.456-2.456L12.75 18l1.248-.398a3.375 3.375 0 002.456-2.456L16.5 14.25l.398 1.248a3.375 3.375 0 002.456 2.456L20.25 18l-1.248.398a3.375 3.375 0 00-2.456 2.456z" /></svg>,
    Download: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>,
    Close: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>,
    Upload: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>,
    Lock: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 00-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>,
    Save: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.5 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" /></svg>,
    StarFull: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.007z" clipRule="evenodd" /></svg>,
    StarHalf: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12 18.354l-4.627 2.826c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.007c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354zM12 5.463V16.35l3.22 1.96-1.02-3.81 3.21-2.75-4.08-.34L12 5.463z" clipRule="evenodd" /></svg>,
    YouTube: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.0003 4.999c5.523 0 10 4.477 10 10s-4.477 10-10 10-10-4.477-10-10 4.477-10 10-10zm0 2c-4.418 0-8 3.582-8 8s3.582 8 8 8 8-3.582 8-8-3.582-8-8-8zm-3.2 5.4v3.2l2.8-1.6-2.8-1.6z"/></svg>,
    Instagram: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.148-3.227 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163m0-2.163C8.74 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.74 0 12s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.74 24 12 24s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98C23.986 15.667 24 15.26 24 12s-.014-3.667-.072-4.947c-.2-4.357-2.625-6.78-6.98-6.98C15.667.014 15.26 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/></svg>,
    Facebook: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M22.675 0h-21.35C.59 0 0 .59 0 1.325v21.35C0 23.41.59 24 1.325 24H12.82v-9.29h-3.128V11.16h3.128V8.62c0-3.1 1.893-4.788 4.658-4.788 1.325 0 2.463.099 2.795.143v3.124h-1.853c-1.503 0-1.795.715-1.795 1.763v2.313h3.46l-.449 3.55h-3.01V24h5.713c.735 0 1.325-.59 1.325-1.325V1.325C24 .59 23.41 0 22.675 0z"/></svg>,
    X: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
    Google: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path><path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"></path><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.222 0-9.641-3.657-11.28-8.581l-6.522 5.025C9.505 39.556 16.227 44 24 44z"></path><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.012 35.254 44 30.028 44 24c0-1.341-.138-2.65-.389-3.917z"></path></svg>,
    ChevronRight: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>,
    ChevronLeft: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>,
    Menu: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>,
    Search: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>,
    ArrowLeft: ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>,
    WhatsApp: ({ className }: { className?: string }) => <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>,
    Link: ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" /></svg>,
};

/**
 * Social media links.
 */
export const SOCIAL_LINKS: SocialLink[] = [
    { name: 'YouTube', url: '#', icon: ICONS.YouTube },
    { name: 'Instagram', url: '#', icon: ICONS.Instagram },
    { name: 'Facebook', url: '#', icon: ICONS.Facebook },
    { name: 'X', url: '#', icon: ICONS.X },
];