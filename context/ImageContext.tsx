import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ImagePrompt, ImageStats } from '../types';
import { IMAGE_PROMPTS as INITIAL_DATA } from '../constants';

interface ImageContextType {
  images: ImagePrompt[];
  updateImageStat: (id: string, stat: keyof ImageStats, delta: number) => void;
}

const ImageContext = createContext<ImageContextType | undefined>(undefined);

export const useImage = (): ImageContextType => {
  const context = useContext(ImageContext);
  if (!context) {
    throw new Error('useImage must be used within an ImageProvider');
  }
  return context;
};

export const ImageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [images, setImages] = useState<ImagePrompt[]>(INITIAL_DATA);

  const updateImageStat = (id: string, stat: keyof ImageStats, delta: number) => {
    setImages(prevImages => 
      prevImages.map(img => {
        if (img.id === id) {
          const currentVal = img.stats[stat];
          const newValue = Math.max(0, currentVal + delta);
          return {
            ...img,
            stats: {
              ...img.stats,
              [stat]: newValue
            }
          };
        }
        return img;
      })
    );
  };

  return (
    <ImageContext.Provider value={{ images, updateImageStat }}>
      {children}
    </ImageContext.Provider>
  );
};