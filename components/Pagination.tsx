import React from 'react';
import { ICONS } from '../constants';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex justify-center items-center space-x-4 mt-12">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center space-x-2 px-4 py-2 bg-base-200 rounded-md text-gray-300 hover:bg-base-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label="Go to previous page"
      >
        <ICONS.ChevronLeft className="w-5 h-5" />
        <span>Previous</span>
      </button>
      
      <span className="font-semibold text-gray-400">
        Page {currentPage} of {totalPages}
      </span>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center space-x-2 px-4 py-2 bg-base-200 rounded-md text-gray-300 hover:bg-base-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label="Go to next page"
      >
        <span>Next</span>
        <ICONS.ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Pagination;