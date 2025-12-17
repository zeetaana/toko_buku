import React, { useState, useEffect } from 'react';
import SectionWrapper from './SectionWrapper';
import { ArrowRight } from 'lucide-react';

const heroImages = [
  "https://picsum.photos/1920/1080?random=1",
  "https://picsum.photos/1920/1080?random=2",
  "https://picsum.photos/1920/1080?random=3",
];

const Hero: React.FC = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-primary-900">
      {/* Background Slider */}
      {heroImages.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentImage ? 'opacity-40' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      ))}
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-900 via-primary-900/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <SectionWrapper className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            Membaca Bukan <br/>
            Sekadar Hobi, <br/>
            <span className="text-emerald-300">Tapi Gaya Hidup.</span>
          </h1>
          <p className="text-xl text-stone-200 mb-10 max-w-xl leading-relaxed">
            Temukan koleksi buku terkurasi yang akan mengubah perspektif Anda. Dari fiksi klasik hingga pengembangan diri modern, semua ada di Pustaka Prima.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#collection" className="group flex items-center justify-center gap-3 bg-white text-primary-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-stone-100 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary-900/20">
              Jelajahi Buku
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#about" className="flex items-center justify-center gap-3 bg-transparent border border-stone-300 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all hover:scale-105 active:scale-95">
              Tentang Kami
            </a>
          </div>
        </SectionWrapper>
        
        {/* Slider Indicators */}
        <div className="absolute bottom-12 right-4 lg:right-8 flex gap-3">
            {heroImages.map((_, idx) => (
                <button 
                    key={idx}
                    onClick={() => setCurrentImage(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${currentImage === idx ? 'w-8 bg-white' : 'w-2 bg-white/40'}`}
                    aria-label={`Slide ${idx + 1}`}
                />
            ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;