import React from 'react';
import SectionWrapper from './SectionWrapper';
import { ArrowRight, Book, Feather, Smile, Brain } from 'lucide-react';
import { Book as BookType } from '../types';

const books: BookType[] = [
  { id: 1, title: "Laut Bercerita", author: "Leila S. Chudori", category: "Fiksi Sejarah", price: "Rp 115.000", coverUrl: "https://picsum.photos/300/450?random=10" },
  { id: 2, title: "Atomic Habits", author: "James Clear", category: "Pengembangan Diri", price: "Rp 128.000", coverUrl: "https://picsum.photos/300/450?random=11" },
  { id: 3, title: "Filosofi Teras", author: "Henry Manampiring", category: "Filsafat", price: "Rp 98.000", coverUrl: "https://picsum.photos/300/450?random=12" },
  { id: 4, title: "Pulang", author: "Tere Liye", category: "Novel", price: "Rp 105.000", coverUrl: "https://picsum.photos/300/450?random=13" },
];

const categories = [
  { id: 'fiction', title: 'Fiksi & Sastra', count: 1200, icon: <Feather /> },
  { id: 'non-fiction', title: 'Non-Fiksi', count: 850, icon: <Book /> },
  { id: 'children', title: 'Buku Anak', count: 450, icon: <Smile /> },
  { id: 'self-dev', title: 'Pengembangan Diri', count: 600, icon: <Brain /> },
];

const BookSection: React.FC = () => {
  return (
    <>
      {/* Categories */}
      <section id="categories" className="py-24 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionWrapper>
             <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-secondary-900">Kategori Pilihan</h2>
                <p className="mt-2 text-stone-500">Temukan genre favorit Anda dengan mudah.</p>
              </div>
            </div>
          </SectionWrapper>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <SectionWrapper key={cat.id} delay={idx * 100}>
                <button className="w-full text-left bg-white p-6 rounded-2xl border border-stone-200 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-900/5 transition-all duration-300 group">
                  <div className="text-emerald-700 mb-4 transform group-hover:scale-110 transition-transform origin-left">
                    {cat.icon}
                  </div>
                  <h3 className="font-bold text-lg text-secondary-900 mb-1">{cat.title}</h3>
                  <p className="text-sm text-stone-400">{cat.count} Judul</p>
                </button>
              </SectionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books Grid */}
      <section id="collection" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionWrapper className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold text-secondary-900 mb-4">Kurasi Minggu Ini</h2>
              <p className="text-stone-500 text-lg">
                Buku-buku pilihan editor kami yang sedang hangat diperbincangkan dan wajib masuk dalam daftar bacaan Anda.
              </p>
            </div>
            <a href="#" className="whitespace-nowrap flex items-center gap-2 font-semibold text-emerald-700 hover:text-emerald-800 transition-colors">
              Lihat Semua Koleksi <ArrowRight size={18} />
            </a>
          </SectionWrapper>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {books.map((book, idx) => (
              <SectionWrapper key={book.id} delay={idx * 150}>
                <div className="group bg-white rounded-2xl overflow-hidden cursor-pointer">
                  <div className="relative aspect-[2/3] overflow-hidden rounded-2xl mb-4 bg-stone-100">
                    <img 
                      src={book.coverUrl} 
                      alt={book.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-full text-primary-900 shadow-lg translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary-900 hover:text-white">
                        <ArrowRight size={20} />
                    </button>
                  </div>
                  <div className="space-y-1 px-1">
                    <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">{book.category}</p>
                    <h3 className="font-bold text-xl text-secondary-900 group-hover:text-emerald-800 transition-colors line-clamp-1">{book.title}</h3>
                    <p className="text-stone-500 text-sm">{book.author}</p>
                    <p className="text-lg font-semibold text-primary-900 mt-2">{book.price}</p>
                  </div>
                </div>
              </SectionWrapper>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default BookSection;