import React, { useState } from 'react';
import { Page } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import FreeImagesPage from './pages/FreeImagesPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import AboutPage from './pages/AboutPage';
import AccountPage from './pages/AccountPage';
import SearchPage from './pages/SearchPage';
import AuthModal from './components/AuthModal';
import SearchComponent from './components/SearchComponent';
import { useUser } from './context/UserContext';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | null>(null);
  const { isAuthModalOpen, closeAuthModal, signIn } = useUser();

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(Page.Search);
  };

  const handleBlogPostClick = (slug: string) => {
      setActiveBlogSlug(slug);
      setCurrentPage(Page.BlogPost);
      window.scrollTo(0, 0);
  };

  const handleBackToBlog = () => {
      setActiveBlogSlug(null);
      setCurrentPage(Page.Blog);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <HomePage setCurrentPage={setCurrentPage} onGenerateClick={() => {}} onBlogClick={handleBlogPostClick} />;
      case Page.Free:
        return <FreeImagesPage />;
      case Page.Blog:
        return <BlogPage onPostClick={handleBlogPostClick} />;
      case Page.BlogPost:
        return activeBlogSlug ? <BlogPostPage slug={activeBlogSlug} onBack={handleBackToBlog} /> : <BlogPage onPostClick={handleBlogPostClick} />;
      case Page.About:
        return <AboutPage />;
      case Page.Account:
        return <AccountPage />;
      case Page.Search:
        return <SearchPage query={searchQuery} />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} onGenerateClick={() => {}} onBlogClick={handleBlogPostClick} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-base-100 text-gray-200">
      <Header currentPage={currentPage === Page.BlogPost ? Page.Blog : currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow container mx-auto px-6 py-8">
        {currentPage !== Page.BlogPost && (
             <SearchComponent onSearch={handleSearch} />
        )}
        {renderPage()}
      </main>
      <Footer />
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={closeAuthModal} 
        onSignIn={signIn}
      />
    </div>
  );
};

export default App;