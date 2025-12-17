import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Target, Lightbulb, Heart } from 'lucide-react';

const AboutAndVision: React.FC = () => {
  return (
    <>
      {/* About Section */}
      <section id="about" className="py-24 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SectionWrapper>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <img 
                  src="https://picsum.photos/800/1000?random=4" 
                  alt="Interior Toko Buku" 
                  className="w-full h-[600px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
            </SectionWrapper>

            <SectionWrapper delay={200}>
              <h4 className="text-primary-900 font-bold uppercase tracking-widest text-sm mb-4">Tentang Kami</h4>
              <h2 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-8 leading-tight">
                Membangun Jembatan <br/>
                Antara Penulis dan <br/>
                Pembaca Indonesia.
              </h2>
              <div className="space-y-6 text-stone-600 text-lg leading-relaxed">
                <p>
                  Pustaka Prima dimulai dari sebuah mimpi sederhana: menyediakan akses ke literatur berkualitas dengan pengalaman yang setara dengan kenyamanan rumah sendiri.
                </p>
                <p>
                  Kami percaya bahwa setiap buku memiliki jiwa dan pembaca yang tepat. Kurasi kami tidak hanya berfokus pada buku terlaris, tetapi pada karya-karya yang mampu menyentuh hati dan membuka wawasan baru.
                </p>
              </div>
              
              <div className="mt-10 grid grid-cols-3 gap-8 border-t border-stone-200 pt-8">
                <div>
                  <h3 className="text-3xl font-bold text-primary-900">10k+</h3>
                  <p className="text-sm text-stone-500 mt-1">Judul Buku</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-primary-900">50k+</h3>
                  <p className="text-sm text-stone-500 mt-1">Pembaca Setia</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-primary-900">24/7</h3>
                  <p className="text-sm text-stone-500 mt-1">Layanan</p>
                </div>
              </div>
            </SectionWrapper>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionWrapper className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">Visi & Misi Kami</h2>
            <p className="text-stone-500 text-lg">
              Kami berdedikasi untuk meningkatkan literasi dan kecintaan membaca di seluruh nusantara melalui nilai-nilai luhur.
            </p>
          </SectionWrapper>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Target className="w-8 h-8 text-emerald-600" />, title: "Visi Utama", desc: "Menjadi destinasi literasi utama yang menginspirasi perubahan positif di Indonesia." },
              { icon: <Lightbulb className="w-8 h-8 text-emerald-600" />, title: "Inovasi", desc: "Terus beradaptasi dengan teknologi untuk memberikan pengalaman membaca digital dan fisik yang seamless." },
              { icon: <Heart className="w-8 h-8 text-emerald-600" />, title: "Komunitas", desc: "Membangun ruang aman bagi pecinta buku untuk berdiskusi, berbagi, dan bertumbuh bersama." }
            ].map((item, idx) => (
              <SectionWrapper key={idx} delay={idx * 150}>
                <div className="bg-secondary-50 p-10 rounded-2xl border border-stone-100 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-900/5 transition-all duration-300 hover:-translate-y-2 group cursor-default">
                  <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-secondary-900 mb-3">{item.title}</h3>
                  <p className="text-stone-500 leading-relaxed">{item.desc}</p>
                </div>
              </SectionWrapper>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutAndVision;