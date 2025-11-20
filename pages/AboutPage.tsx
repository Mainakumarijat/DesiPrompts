
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-12">
      <h1 className="text-5xl font-extrabold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
        About Desiprompt.in
      </h1>
      <div className="prose prose-invert prose-lg text-gray-300 mx-auto text-left space-y-6 bg-base-200 p-8 rounded-lg">
        <p>
          <strong>Desiprompt.in</strong> was born from a passion for both cutting-edge technology and the rich, vibrant tapestry of global cultures, with a special focus on the Indian subcontinent. We noticed that while AI image generation was becoming incredibly powerful, there was a gap in high-quality, culturally nuanced prompts that could truly capture the essence of 'Desi' art, tradition, and modern life.
        </p>
        <p>
          Our mission is to empower creators, artists, and enthusiasts to generate stunning, authentic, and respectful visual content. We provide a curated library of prompts that are meticulously crafted to produce beautiful results.
        </p>
        <p>
          Whether you're a professional designer looking for inspiration, a hobbyist exploring the world of AI, or someone who simply wants to see their cultural stories come to life, Desiprompt.in is your creative partner.
        </p>
        <p>
          Join us on this exciting journey as we explore the limitless possibilities at the intersection of artificial intelligence and cultural heritage.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;