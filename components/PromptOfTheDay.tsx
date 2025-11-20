import React, { useState } from 'react';
import { ImagePrompt } from '../types';
import { ICONS } from '../constants';
import { useUser } from '../context/UserContext';
import { useToast } from '../context/ToastContext';
import { useImage } from '../context/ImageContext';

interface PromptOfTheDayProps {
  promptData: ImagePrompt;
  onGenerateClick: (prompt: ImagePrompt) => void;
}

const PromptOfTheDay: React.FC<PromptOfTheDayProps> = ({ promptData }) => {
  const { currentUser, toggleLike, toggleSave } = useUser();
  const { updateImageStat } = useImage();
  const { addToast } = useToast();
  
  const isLiked = currentUser?.likedImageIds.has(promptData.id) ?? false;
  const isSaved = currentUser?.savedImageIds.has(promptData.id) ?? false;

  const handleCopy = () => {
     navigator.clipboard.writeText(promptData.prompt)
      .then(() => addToast('Prompt copied to clipboard!', 'success'))
      .catch(() => addToast('Failed to copy prompt.', 'error'));
  };

  const handleLikeClick = () => {
    toggleLike(promptData.id);
    updateImageStat(promptData.id, 'likes', isLiked ? -1 : 1);
  };

  const handleSaveClick = () => {
    toggleSave(promptData.id);
    updateImageStat(promptData.id, 'saves', isSaved ? -1 : 1);
  };

  return (
    <div className="mb-16 transform transition-all hover:scale-[1.01] duration-300">
       <div className="relative bg-base-200 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row border border-base-300">
          <div className="absolute top-0 left-0 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-xs font-bold px-4 py-1 rounded-br-lg z-10">
              PROMPT OF THE DAY
          </div>
          
          <div className="md:w-2/5 h-64 md:h-auto relative">
              <img 
                src={promptData.url} 
                alt="Prompt of the day" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-base-200 md:bg-gradient-to-r md:from-transparent md:to-base-200/10 to-transparent"></div>
          </div>

          <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                 <span className="text-brand-secondary text-sm font-semibold tracking-wider uppercase">{promptData.categories.main}</span>
                 <span className="text-gray-500">•</span>
                 <span className="text-gray-400 text-sm">{promptData.categories.subCategory || promptData.categories.demographic}</span>
              </div>
              
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4 leading-tight">
                  "{promptData.prompt}"
              </h3>
              
              <div className="mt-auto flex items-center flex-wrap gap-4">
                  <button 
                    onClick={handleCopy}
                    className="flex-grow md:flex-grow-0 bg-gradient-to-r from-brand-primary to-brand-secondary text-white px-6 py-3 rounded-lg font-bold shadow-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
                  >
                      <ICONS.Copy className="w-5 h-5" />
                      <span>Copy Prompt</span>
                  </button>

                  <div className="flex items-center space-x-4">
                      <div className="flex flex-col items-center">
                          <button 
                            onClick={handleLikeClick} 
                            className={`p-3 rounded-lg border transition-colors ${isLiked ? 'border-red-500 text-red-500 bg-red-500/10' : 'border-gray-600 text-gray-400 hover:border-gray-400 hover:text-gray-200'}`}
                            title={isLiked ? "Unlike" : "Like"}
                          >
                              <ICONS.Like className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                          </button>
                          <span className="text-xs mt-1 text-gray-400">{promptData.stats.likes}</span>
                      </div>
                       <div className="flex flex-col items-center">
                          <button 
                            onClick={handleSaveClick} 
                            className={`p-3 rounded-lg border transition-colors ${isSaved ? 'border-blue-500 text-blue-500 bg-blue-500/10' : 'border-gray-600 text-gray-400 hover:border-gray-400 hover:text-gray-200'}`}
                            title={isSaved ? "Unsave" : "Save"}
                          >
                              <ICONS.Save className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                          </button>
                          <span className="text-xs mt-1 text-gray-400">{promptData.stats.saves}</span>
                       </div>
                  </div>
              </div>
          </div>
       </div>
    </div>
  );
};

export default PromptOfTheDay;