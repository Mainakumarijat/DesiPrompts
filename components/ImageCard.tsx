import React, { useState } from 'react';
import { ImagePrompt } from '../types';
import { ICONS } from '../constants';
import { useToast } from '../context/ToastContext';
import { useUser } from '../context/UserContext';
import { useImage } from '../context/ImageContext';

interface ImageCardProps {
  imagePrompt: ImagePrompt;
  onGenerateClick: (prompt: ImagePrompt) => void;
  onLike: (imageId: string) => void;
  onSave: (imageId: string) => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ imagePrompt, onLike, onSave }) => {
  const { addToast } = useToast();
  const { currentUser } = useUser();
  const { updateImageStat } = useImage();
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const isLiked = currentUser?.likedImageIds.has(imagePrompt.id) ?? false;
  const isSaved = currentUser?.savedImageIds.has(imagePrompt.id) ?? false;

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(imagePrompt.prompt)
      .then(() => {
        addToast('Prompt copied to clipboard!', 'success');
      })
      .catch(() => {
        addToast('Failed to copy prompt.', 'error');
      });
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}?prompt=${imagePrompt.id}`)
      .then(() => {
        addToast('Link copied to clipboard!', 'success');
        updateImageStat(imagePrompt.id, 'shares', 1);
      })
      .catch(() => addToast('Could not copy share link.', 'error'));
    setIsShareOpen(false);
  };

  const handleLikeClick = () => {
    onLike(imagePrompt.id);
    // Optimistic update for the UI is handled by parent re-rendering with new context data
    // But we trigger the stats update here
    updateImageStat(imagePrompt.id, 'likes', isLiked ? -1 : 1);
  };

  const handleSaveClick = () => {
    onSave(imagePrompt.id);
    updateImageStat(imagePrompt.id, 'saves', isSaved ? -1 : 1);
  };
  
  const handleShareClick = (platform: string, url: string) => {
      window.open(url, '_blank');
      updateImageStat(imagePrompt.id, 'shares', 1);
      setIsShareOpen(false);
  }

  const handleDownload = async () => {
    try {
      addToast('Starting download...', 'info');
      const response = await fetch(imagePrompt.url);
      if (!response.ok) throw new Error('Network response was not ok');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      const fileName = `desiprompt-${imagePrompt.id}.jpg`;
      link.download = fileName;
      
      document.body.appendChild(link);
      link.click();
      
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      addToast('Image downloaded successfully!', 'success');
    } catch (error) {
      console.error('Download error:', error);
      window.open(imagePrompt.url, '_blank');
      addToast('Opened image in new tab (Direct download failed).', 'info');
    }
  };

  const shareUrl = encodeURIComponent(`${window.location.origin}?prompt=${imagePrompt.id}`);
  const shareText = encodeURIComponent(`Check out this AI prompt: "${imagePrompt.prompt.substring(0, 30)}..."`);

  const socialLinks = [
      { name: 'WhatsApp', url: `https://wa.me/?text=${shareText}%20${shareUrl}`, icon: ICONS.WhatsApp },
      { name: 'Facebook', url: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, icon: ICONS.Facebook },
      { name: 'X', url: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`, icon: ICONS.X },
  ];

  return (
      <div className="group relative overflow-hidden rounded-lg shadow-lg bg-base-200 transform hover:-translate-y-2 transition-transform duration-300 h-80">
        
        {/* Loading Skeleton */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-base-300 animate-pulse flex items-center justify-center z-10">
             <svg className="w-12 h-12 text-gray-600 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
             </svg>
          </div>
        )}

        <img 
            src={imagePrompt.url} 
            alt={imagePrompt.prompt.substring(0, 30)} 
            className={`w-full h-full object-cover transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`} 
            loading="lazy" 
            onLoad={() => setIsLoaded(true)}
            onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://picsum.photos/500/500?grayscale';
                setIsLoaded(true);
            }}
        />
        
        <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <div className="flex justify-between items-center">
            <div className="flex space-x-2 items-center">
              <div className="flex flex-col items-center">
                  <button onClick={handleLikeClick} className={`p-2 rounded-full transition-colors ${isLiked ? 'text-red-500 bg-red-500/10' : 'text-gray-300 hover:bg-base-300'}`} aria-label={isLiked ? "Unlike" : "Like"}>
                    <ICONS.Like className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  </button>
                  <span className="text-xs text-white font-medium">{imagePrompt.stats.likes}</span>
              </div>
              <div className="flex flex-col items-center">
                  <button onClick={handleSaveClick} className={`p-2 rounded-full transition-colors ${isSaved ? 'text-blue-400 bg-blue-400/10' : 'text-gray-300 hover:bg-base-300'}`} aria-label={isSaved ? "Unsave" : "Save"}>
                    <ICONS.Save className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                  <span className="text-xs text-white font-medium">{imagePrompt.stats.saves}</span>
              </div>
              <div className="relative flex flex-col items-center">
                  <button 
                    onClick={() => setIsShareOpen(!isShareOpen)} 
                    className={`p-2 rounded-full transition-colors ${isShareOpen ? 'text-brand-secondary bg-brand-secondary/10' : 'text-gray-300 hover:bg-base-300'}`} 
                    aria-label="Share"
                  >
                    <ICONS.Share className="w-5 h-5" />
                  </button>
                  <span className="text-xs text-white font-medium">{imagePrompt.stats.shares}</span>
                  {isShareOpen && (
                      <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-base-300 border border-gray-700 p-2 rounded-lg shadow-xl flex gap-2 z-50 whitespace-nowrap">
                        {socialLinks.map(link => (
                            <button 
                                key={link.name} 
                                onClick={() => handleShareClick(link.name, link.url)}
                                className="p-2 hover:bg-base-200 rounded-full transition-colors text-white"
                                title={`Share on ${link.name}`}
                            >
                                <link.icon className="w-5 h-5" />
                            </button>
                        ))}
                        <button 
                            onClick={handleCopyLink} 
                            className="p-2 hover:bg-base-200 rounded-full transition-colors text-white"
                            title="Copy Link"
                        >
                            <ICONS.Link className="w-5 h-5" />
                        </button>
                      </div>
                  )}
              </div>
              <div className="flex flex-col items-center">
                  <button onClick={handleDownload} className="text-gray-300 p-2 rounded-full hover:bg-base-300 mb-[18px]" aria-label="Download">
                    <ICONS.Download className="w-5 h-5" />
                  </button>
              </div>
            </div>
            <button onClick={handleCopyPrompt} className="bg-gray-700 text-white px-4 py-2 rounded-md font-semibold text-sm hover:bg-gray-600 transition-colors flex items-center space-x-2 mb-4">
                <ICONS.Copy className="w-5 h-5" />
                <span>Copy</span>
            </button>
          </div>
        </div>
      </div>
  );
};

export default ImageCard;