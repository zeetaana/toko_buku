import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Star, Mail, Instagram, Twitter, Phone } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Wijaya",
    role: "Penulis Lepas",
    comment: "Pustaka Prima bukan sekadar toko buku, tapi surga bagi pencinta literasi. Kurasi bukunya luar biasa dan pengirimannya sangat aman.",
    rating: 5,
    avatarUrl: "https://picsum.photos/100/100?random=50"
  },
  {
    id: 2,
    name: "Budi Santoso",
    role: "Mahasiswa Sastra",
    comment: "Sangat terbantu dengan koleksi fiksi klasik di sini. Susah cari di tempat lain, tapi di Pustaka Prima selalu tersedia. Mantap!",
    rating: 5,
    avatarUrl: "https://picsum.photos/100/100?random=51"
  },
  {
    id: 3,
    name: "Anita Larasati",
    role: "Guru SD",
    comment: "Buku anak-anaknya sangat edukatif dan berkualitas. Anak-anak didik saya sangat suka dengan buku cerita bergambar dari sini.",
    rating: 4,
    avatarUrl: "https://picsum.photos/100/100?random=52"
  }
];

const TestimonialContact: React.FC = () => {
  return (
    <>
      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionWrapper className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">Apa Kata Mereka?</h2>
            <p className="text-stone-500">
              Ribuan pembaca telah menemukan buku favorit mereka bersama kami. Berikut adalah pengalaman mereka.
            </p>
          </SectionWrapper>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((item, idx) => (
              <SectionWrapper key={item.id} delay={idx * 150}>
                <div className="bg-secondary-50 p-8 rounded-2xl border border-stone-100 h-full flex flex-col">
                  <div className="flex gap-1 text-yellow-400 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} fill={i < item.rating ? "currentColor" : "none"} className={i < item.rating ? "" : "text-stone-300"} />
                    ))}
                  </div>
                  <p className="text-stone-600 italic mb-8 flex-grow">"{item.comment}"</p>
                  <div className="flex items-center gap-4 mt-auto">
                    <img src={item.avatarUrl} alt={item.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <h4 className="font-bold text-secondary-900">{item.name}</h4>
                      <p className="text-xs text-stone-500 uppercase tracking-wide">{item.role}</p>
                    </div>
                  </div>
                </div>
              </SectionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Promotion */}
      <section id="promo" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionWrapper>
            <div className="relative bg-emerald-900 rounded-3xl overflow-hidden p-8 md:p-16 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-emerald-900/20">
              {/* Pattern Overlay */}
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
              
              <div className="relative z-10 max-w-xl">
                <span className="bg-emerald-800 text-emerald-100 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-4 inline-block">Promo Terbatas</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Diskon 20% Untuk Pembelian Pertama</h2>
                <p className="text-emerald-100 text-lg">Gunakan kode <span className="font-mono font-bold text-white bg-white/20 px-2 rounded">BACA2024</span> saat checkout. Berlaku untuk semua kategori tanpa minimum pembelian.</p>
              </div>
              <div className="relative z-10">
                <button className="bg-white text-emerald-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-50 transition-transform hover:scale-105 active:scale-95 shadow-lg">
                  Klaim Diskon
                </button>
              </div>
            </div>
          </SectionWrapper>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionWrapper className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">Hubungi Kami</h2>
            <p className="text-stone-500">Punya pertanyaan atau butuh rekomendasi buku? Tim kami siap membantu Anda.</p>
          </SectionWrapper>

          <SectionWrapper delay={200}>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="#" className="flex items-center gap-3 bg-white px-6 py-4 rounded-xl border border-stone-200 hover:border-emerald-500 hover:text-emerald-700 transition-all hover:-translate-y-1 shadow-sm">
                <div className="bg-green-100 p-2 rounded-full text-green-600">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs text-stone-400 font-semibold uppercase">WhatsApp</p>
                  <p className="font-bold text-lg">+62 812-3456-7890</p>
                </div>
              </a>
              <a href="#" className="flex items-center gap-3 bg-white px-6 py-4 rounded-xl border border-stone-200 hover:border-emerald-500 hover:text-emerald-700 transition-all hover:-translate-y-1 shadow-sm">
                <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs text-stone-400 font-semibold uppercase">Email</p>
                  <p className="font-bold text-lg">halo@pustakaprima.id</p>
                </div>
              </a>
            </div>
            
            <div className="flex justify-center gap-6 mt-12">
               <a href="#" className="p-3 bg-stone-200 rounded-full text-stone-600 hover:bg-emerald-600 hover:text-white transition-colors">
                 <Instagram size={24} />
               </a>
               <a href="#" className="p-3 bg-stone-200 rounded-full text-stone-600 hover:bg-emerald-600 hover:text-white transition-colors">
                 <Twitter size={24} />
               </a>
            </div>
          </SectionWrapper>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary-900 text-stone-400 py-16 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <h3 className="text-2xl font-bold text-white mb-4">Pustaka Prima</h3>
              <p className="text-sm leading-relaxed mb-6">
                Menghidupkan kembali budaya literasi di Indonesia dengan sentuhan modern dan aksesibilitas tanpa batas.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Navigasi</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#home" className="hover:text-emerald-400 transition-colors">Beranda</a></li>
                <li><a href="#about" className="hover:text-emerald-400 transition-colors">Tentang Kami</a></li>
                <li><a href="#collection" className="hover:text-emerald-400 transition-colors">Koleksi</a></li>
                <li><a href="#contact" className="hover:text-emerald-400 transition-colors">Kontak</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Kategori</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Fiksi</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Non-Fiksi</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Anak-anak</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Edukasi</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Bantuan</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Cara Pemesanan</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Pengiriman</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Syarat & Ketentuan</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
            <p>&copy; {new Date().getFullYear()} Pustaka Prima. Hak Cipta Dilindungi.</p>
            <p>Didesain dengan cinta untuk literasi Indonesia.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default TestimonialContact;