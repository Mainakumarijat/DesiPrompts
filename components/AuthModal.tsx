import React from 'react';
import Modal from './Modal';
import { ICONS } from '../constants';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSignIn: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSignIn }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Join Desiprompt.ai">
      <div className="text-center">
        <p className="text-gray-300 mb-6">
          Sign up or log in to save your favorite prompts, like images, and unlock your creative potential.
        </p>
        <button 
          onClick={onSignIn}
          className="w-full flex items-center justify-center space-x-3 bg-white text-gray-800 font-bold py-3 rounded-lg shadow-lg hover:bg-gray-200 transition-colors"
        >
          <ICONS.Google className="w-6 h-6" />
          <span>Continue with Google</span>
        </button>
        <p className="text-xs text-gray-500 mt-4">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </Modal>
  );
};

export default AuthModal;
