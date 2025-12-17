import React from 'react';
import SectionWrapper from './SectionWrapper';
import { CheckCircle2, ArrowRight, Calendar } from 'lucide-react';
import { Article } from '../types';

const articles: Article[] = [
  {
    id: 1,
    title: "5 Manfaat Membaca Fiksi untuk Kesehatan Mental",
    excerpt: "Studi menunjukkan bahwa tenggelam dalam cerita fiksi dapat meningkatkan empati dan mengurangi stres secara signifikan.",
    date: "12 Okt 2023",
    imageUrl: "https://picsum.photos/600/400?random=20"
  },
  {
    id: 2,
    title: "Mengapa Buku Fisik Tidak Akan Pernah Mati",
    excerpt: "Di era digital, sensasi membalik halaman kertas dan aroma buku baru tetap memiliki tempat spesial di hati pembaca.",
    date: "08 Okt 2023",
    imageUrl: "https://picsum.photos/600/400?random=21"
  },
  {
    id: 3,
    title: "Rekomendasi Buku untuk Self-Healing",
    excerpt: "Kumpulan buku yang dapat menemani proses penyembuhan diri dan membantu Anda menemukan ketenangan batin.",
    date: "01 Okt 2023",
    imageUrl: "https://picsum.photos/600/400?random=22"
  }
];

const InsightSection: React.FC = () => {
  return (
    <>
      {/* Key Advantages */}
      <section id="advantages" className="py-24 bg-primary-900 text-white relative overflow-hidden">
         {/* Abstract shapes */}
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-800/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
         <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-600/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <SectionWrapper>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Kenapa Memilih <br/> Pustaka Prima?</h2>
                <p className="text-emerald-100 text-lg mb-8 leading-relaxed">
                  Kami bukan sekadar toko buku. Kami adalah kurator pengalaman literasi yang mengutamakan kualitas, kenyamanan, dan keaslian setiap karya yang kami tawarkan.
                </p>
                <div className="space-y-4">
                  {[
                    "Koleksi 100% Original & Terkurasi",
                    "Pengiriman Cepat & Kemasan Aman (Bubble Wrap Tebal)",
                    "Garansi Uang Kembali Jika Buku Rusak",
                    "Akses ke Komunitas & Bedah Buku Eksklusif"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="text-emerald-400 w-6 h-6 flex-shrink-0" />
                      <span className="text-lg">{item}</span>
                    </div>
                  ))}
                </div>
                <button className="mt-10 bg-white text-primary-900 px-8 py-4 rounded-full font-bold hover:bg-stone-100 transition-all hover:scale-105 active:scale-95">
                  Pelajari Lebih Lanjut
                </button>
             </SectionWrapper>
             
             <SectionWrapper delay={200} className="hidden lg:block">
               <div className="grid grid-cols-2 gap-4">
                 <img src="https://picsum.photos/400/500?random=30" alt="Library" className="rounded-2xl translate-y-8 shadow-xl" />
                 <img src="https://picsum.photos/400/500?random=31" alt="Reading" className="rounded-2xl -translate-y-8 shadow-xl" />
               </div>
             </SectionWrapper>
          </div>
        </div>
      </section>

      {/* Articles / Insights */}
      <section id="articles" className="py-24 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <SectionWrapper className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-secondary-900">Wawasan & Artikel</h2>
                <p className="mt-2 text-stone-500">Tulisan terbaru seputar dunia literasi dan kepenulisan.</p>
              </div>
              <button className="hidden md:flex items-center gap-2 text-emerald-700 font-semibold hover:text-emerald-800">
                Lihat Semua Artikel <ArrowRight size={18} />
              </button>
           </SectionWrapper>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {articles.map((article, idx) => (
               <SectionWrapper key={article.id} delay={idx * 150}>
                 <div className="bg-white rounded-2xl overflow-hidden border border-stone-100 hover:border-emerald-200 shadow-sm hover:shadow-xl hover:shadow-emerald-900/10 transition-all duration-300 group h-full flex flex-col">
                   <div className="overflow-hidden h-48">
                     <img 
                       src={article.imageUrl} 
                       alt={article.title} 
                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                     />
                   </div>
                   <div className="p-6 flex flex-col flex-grow">
                     <div className="flex items-center gap-2 text-xs text-stone-400 mb-3">
                       <Calendar size={14} />
                       <span>{article.date}</span>
                     </div>
                     <h3 className="text-xl font-bold text-secondary-900 mb-3 group-hover:text-emerald-700 transition-colors line-clamp-2">{article.title}</h3>
                     <p className="text-stone-500 mb-6 line-clamp-3 text-sm flex-grow">{article.excerpt}</p>
                     <button className="w-full py-3 rounded-xl border border-stone-200 text-stone-600 font-semibold hover:bg-primary-900 hover:text-white hover:border-primary-900 transition-colors mt-auto">
                       Baca Selengkapnya
                     </button>
                   </div>
                 </div>
               </SectionWrapper>
             ))}
           </div>
           
           <div className="mt-8 text-center md:hidden">
              <button className="inline-flex items-center gap-2 text-emerald-700 font-semibold hover:text-emerald-800">
                Lihat Semua Artikel <ArrowRight size={18} />
              </button>
           </div>
        </div>
      </section>
    </>
  );
};

export default InsightSection;