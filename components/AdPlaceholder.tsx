import React from 'react';

const AdPlaceholder: React.FC = () => {
  return (
    <div className="group relative overflow-hidden rounded-lg shadow-lg bg-base-300 transform hover:-translate-y-2 transition-transform duration-300 aspect-[1/1] flex items-center justify-center">
        <div className="text-center p-4">
            <span className="text-sm font-semibold text-gray-500">Advertisement</span>
            <img 
                src="https://picsum.photos/seed/ad/500" 
                alt="Advertisement" 
                className="w-full h-full object-cover absolute inset-0 opacity-20"
                loading="lazy"
            />
            <p className="mt-2 text-lg font-bold text-gray-300">Your Ad Here</p>
        </div>
    </div>
  );
};

export default AdPlaceholder;
