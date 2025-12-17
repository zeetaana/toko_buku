import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutAndVision from './components/AboutAndVision';
import BookSection from './components/BookSection';
import InsightSection from './components/InsightSection';
import TestimonialContact from './components/TestimonialContact';

const App: React.FC = () => {
  return (
    <main className="min-h-screen font-sans bg-secondary-50 text-secondary-900 overflow-x-hidden">
      <Navbar />
      <Hero />
      <AboutAndVision />
      <BookSection />
      <InsightSection />
      <TestimonialContact />
    </main>
  );
};

export default App;