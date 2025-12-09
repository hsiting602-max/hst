import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import Footer from './components/Footer';
import AdminModal from './components/AdminModal';
import { TRAVEL_CATEGORIES } from './constants';

const App: React.FC = () => {
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  return (
    <div className="min-h-screen bg-yellow-50 selection:bg-amber-200 selection:text-amber-900 flex flex-col">
      {/* Navigation */}
      <Header onAdminClick={() => setIsAdminOpen(true)} />

      {/* Hero Section */}
      <Hero />

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-20 relative z-20 pb-12">
        {/* Background visual anchor for grid start */}
        <div className="bg-white/50 backdrop-blur-xl rounded-3xl p-6 md:p-10 shadow-xl border border-white/60">
          <div className="space-y-4">
            {TRAVEL_CATEGORIES.map((category) => (
              <CategorySection key={category.id} category={category} />
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <AdminModal isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
    </div>
  );
};

export default App;