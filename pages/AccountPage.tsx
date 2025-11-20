import React, { useState, useMemo, ChangeEvent } from 'react';
import { useUser } from '../context/UserContext';
import { useImage } from '../context/ImageContext';
import ImageCard from '../components/ImageCard';

type Tab = 'Profile' | 'Liked' | 'Saved';

const AccountPage: React.FC = () => {
  const { currentUser, updateUserProfile, toggleLike, toggleSave, signOut } = useUser();
  const { images } = useImage();
  const [activeTab, setActiveTab] = useState<Tab>('Profile');
  const [userName, setUserName] = useState(currentUser?.name || '');
  const [userPhoto, setUserPhoto] = useState(currentUser?.photoUrl || '');

  const likedImages = useMemo(() => {
    if (!currentUser) return [];
    return images.filter(p => currentUser.likedImageIds.has(p.id));
  }, [currentUser, images]);

  const savedImages = useMemo(() => {
    if (!currentUser) return [];
    return images.filter(p => currentUser.savedImageIds.has(p.id));
  }, [currentUser, images]);

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile(userName, userPhoto);
  }

  if (!currentUser) {
    return (
        <div className="text-center py-20">
            <h1 className="text-3xl font-bold">Access Denied</h1>
            <p className="text-gray-400 mt-4">Please sign in to view your account details.</p>
        </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'Liked':
        return <ImageGrid images={likedImages} emptyMessage="You haven't liked any images yet." />;
      case 'Saved':
        return <ImageGrid images={savedImages} emptyMessage="You haven't saved any images yet." />;
      case 'Profile':
      default:
        return (
          <form onSubmit={handleProfileUpdate} className="space-y-6 max-w-lg mx-auto">
             <div className="flex items-center space-x-6">
                <div className="relative">
                    <img src={userPhoto} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-base-300" />
                    <label htmlFor="photo-upload" className="absolute bottom-0 right-0 bg-brand-primary p-1.5 rounded-full cursor-pointer hover:bg-brand-secondary">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L14.732 3.732z" /></svg>
                    </label>
                    <input id="photo-upload" type="file" className="sr-only" accept="image/*" onChange={handlePhotoUpload}/>
                </div>
                <div className="flex-grow">
                  <label htmlFor="username" className="block text-sm font-medium text-gray-400">Display Name</label>
                  <input 
                    type="text" 
                    id="username"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="mt-1 block w-full bg-base-300 border border-base-100 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-brand-primary focus:border-brand-primary"
                  />
                </div>
            </div>
            <div className="flex justify-between items-center pt-4">
                 <button type="submit" className="px-6 py-2 bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold rounded-lg shadow-lg hover:scale-105 transform transition-transform">
                    Save Changes
                </button>
                <button onClick={signOut} type="button" className="text-gray-400 hover:text-red-500 transition-colors text-sm">Sign Out</button>
            </div>
          </form>
        );
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold text-center my-8">My Account</h1>
      <div className="flex justify-center border-b border-base-300 mb-8">
        {(['Profile', 'Liked', 'Saved'] as Tab[]).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === tab 
                ? 'text-brand-secondary border-b-2 border-brand-secondary' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div>{renderContent()}</div>
    </div>
  );
};


const ImageGrid: React.FC<{images: any[], emptyMessage: string}> = ({ images, emptyMessage }) => {
    const { toggleLike, toggleSave } = useUser();

    if (images.length === 0) {
        return <p className="text-center text-gray-400 py-12">{emptyMessage}</p>;
    }
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {images.map(p => (
                <ImageCard 
                    key={p.id} 
                    imagePrompt={p} 
                    onGenerateClick={() => {}} // Not applicable here
                    onLike={toggleLike} 
                    onSave={toggleSave} 
                />
            ))}
        </div>
    );
};

export default AccountPage;