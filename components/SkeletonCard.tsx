import React from 'react';

const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-base-200 rounded-lg shadow-lg animate-pulse">
      <div className="w-full h-80 bg-base-300 rounded-lg"></div>
    </div>
  );
};

export default SkeletonCard;
