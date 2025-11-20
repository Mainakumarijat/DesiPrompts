import React, { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';
import { User } from '../types';
import { useToast } from './ToastContext';

interface UserContextType {
  currentUser: User | null;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  signIn: () => void;
  signOut: () => void;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  toggleLike: (imageId: string) => void;
  toggleSave: (imageId: string) => void;
  updateUserProfile: (name: string, photoUrl: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

// Mock user for demonstration
const MOCK_USER: User = {
    id: '12345',
    name: 'Aisha Creative',
    photoUrl: 'https://i.pravatar.cc/150?u=aisha',
    likedImageIds: new Set(['free02', 'prem03']),
    savedImageIds: new Set(['free01', 'prem04']),
};

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);
  const { addToast } = useToast();

  // Simulate checking for an existing session on app load
  useEffect(() => {
    setIsLoading(true);
    // In a real app, you'd check localStorage/cookies for a token
    setTimeout(() => {
        // To test logged-out state, set the initial user to null
        // setCurrentUser(MOCK_USER);
        setIsLoading(false);
    }, 500);
  }, []);

  const openAuthModal = useCallback(() => setIsAuthModalOpen(true), []);
  const closeAuthModal = useCallback(() => setIsAuthModalOpen(false), []);

  const signIn = useCallback(() => {
    // This is where a real Google OAuth flow would happen
    setCurrentUser(MOCK_USER);
    closeAuthModal();
    addToast(`Welcome back, ${MOCK_USER.name}!`, 'success');
    if (pendingAction) {
      pendingAction();
      setPendingAction(null);
    }
  }, [addToast, closeAuthModal, pendingAction]);

  const signOut = useCallback(() => {
    setCurrentUser(null);
    addToast('You have been signed out.', 'info');
  }, [addToast]);
  
  const updateUserProfile = (name: string, photoUrl: string) => {
    setCurrentUser(prev => prev ? { ...prev, name, photoUrl } : null);
    addToast('Profile updated successfully!', 'success');
  }

  const createProtectedAction = (action: (user: User) => User, successMessage: string) => {
    return () => {
        if (!currentUser) {
            setPendingAction(() => () => {
                setCurrentUser(prevUser => {
                    if (!prevUser) return null;
                    const updatedUser = action(prevUser);
                    addToast(successMessage, 'success');
                    return updatedUser;
                });
            });
            openAuthModal();
        } else {
            setCurrentUser(action(currentUser));
            addToast(successMessage, 'success');
        }
    };
  };

  const toggleLike = (imageId: string) => {
      const action = (user: User) => {
          const newLikedIds = new Set(user.likedImageIds);
          if (newLikedIds.has(imageId)) {
              newLikedIds.delete(imageId);
          } else {
              newLikedIds.add(imageId);
          }
          return { ...user, likedImageIds: newLikedIds };
      };
      const message = currentUser?.likedImageIds.has(imageId) ? 'Unliked prompt' : 'Liked prompt';
      createProtectedAction(action, message)();
  };
  
  const toggleSave = (imageId: string) => {
      const action = (user: User) => {
          const newSavedIds = new Set(user.savedImageIds);
          if (newSavedIds.has(imageId)) {
              newSavedIds.delete(imageId);
          } else {
              newSavedIds.add(imageId);
          }
          return { ...user, savedImageIds: newSavedIds };
      };
      const message = currentUser?.savedImageIds.has(imageId) ? 'Removed from saved' : 'Saved prompt';
      createProtectedAction(action, message)();
  };

  const value = {
    currentUser,
    isLoading,
    isAuthModalOpen,
    signIn,
    signOut,
    openAuthModal,
    closeAuthModal,
    toggleLike,
    toggleSave,
    updateUserProfile,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};