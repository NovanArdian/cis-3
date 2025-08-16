'use client';
import Head from 'next/head';
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "Invizone Class",
    "url": "https://invizon.web.app",
    "logo": "https://invizon.web.app/invizone.webp",
    "description": "Official website of Invizone Class at SMKS TI Muhammadiyah 1 Cikampek",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Cikampek",
      "addressRegion": "West Java",
      "addressCountry": "ID"
    }
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Head>
        <title>Cisarua 3 - SMK WIKRAMA BOGOR</title>
        <meta name="description" content="Official website of cisarua 3" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Add custom CSS for advanced animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(-5px) rotate(-1deg); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        
        @keyframes slideInUp {
          from {
            transform: translateY(50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes slideInLeft {
          from {
            transform: translateX(-50px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes slideInRight {
          from {
            transform: translateX(50px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes scaleIn {
          from {
            transform: scale(0.8);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        
        .animate-slide-up {
          animation: slideInUp 0.8s ease-out;
        }
        
        .animate-slide-left {
          animation: slideInLeft 0.8s ease-out;
        }
        
        .animate-slide-right {
          animation: slideInRight 0.8s ease-out;
        }
        
        .animate-scale-in {
          animation: scaleIn 0.6s ease-out;
        }
        
        .glass-effect {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .text-shadow {
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
        }
      `}</style>

      <Hero/>

      {/* Enhanced Identity Section with Staggered Animations */}
      <section className="py-16 px-4 bg-gradient-to-br from-white via-blue-50 to-purple-50 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-blue-200 rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-purple-200 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 left-1/3 w-20 h-20 bg-indigo-200 rounded-full opacity-20 animate-float" style={{animationDelay: '4s'}}></div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-12 animate-slide-up">
            <h2 className="text-3xl md:text-5xl font-bold text-[#234362] mb-4 text-shadow">
              Cisarua 3 Identity
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#234362] to-blue-500 mx-auto rounded-full"></div>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-2 rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Vision Card */}
            <div className="glass-effect p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-left group">
              <div className="w-16 h-16 bg-gradient-to-br from-[#234362] to-blue-600 rounded-full flex items-center justify-center mb-4 mx-auto shadow-lg group-hover:rotate-12 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-center mb-3 text-[#234362] group-hover:text-blue-600 transition-colors">Vision</h3>
              <p className="text-gray-700 text-center leading-relaxed">"Menjadi kelas yang berprestasi, berakhlak mulia, dan senantiasa menjadikan nilai-nilai keimanan sebagai dasar dalam setiap tindakan."</p>
              <div className="mt-4 h-1 w-0 bg-gradient-to-r from-[#234362] to-blue-500 mx-auto group-hover:w-full transition-all duration-500 rounded-full"></div>
            </div>
            
            {/* Mission Card */}
            <div className="glass-effect p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-scale-in group" style={{animationDelay: '0.2s'}}>
              <div className="w-16 h-16 bg-gradient-to-br from-[#234362] to-purple-600 rounded-full flex items-center justify-center mb-4 mx-auto shadow-lg group-hover:rotate-12 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-center mb-3 text-[#234362] group-hover:text-purple-600 transition-colors">Mission</h3>
              <p className="text-gray-700 text-center leading-relaxed">Meningkatkan semangat belajar dengan disiplin dan konsistensi.</p>
              <div className="mt-4 h-1 w-0 bg-gradient-to-r from-[#234362] to-purple-500 mx-auto group-hover:w-full transition-all duration-500 rounded-full"></div>
            </div>
            
            {/* Values Card */}
            <div className="glass-effect p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-right group" style={{animationDelay: '0.4s'}}>
              <div className="w-16 h-16 bg-gradient-to-br from-[#234362] to-indigo-600 rounded-full flex items-center justify-center mb-4 mx-auto shadow-lg group-hover:rotate-12 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-center mb-3 text-[#234362] group-hover:text-indigo-600 transition-colors">Values</h3>
              <p className="text-gray-700 text-center leading-relaxed">Jujur dalam perkataan dan perbuatan, bertanggung jawab atas diri sendiri.</p>
              <div className="mt-4 h-1 w-0 bg-gradient-to-r from-[#234362] to-indigo-500 mx-auto group-hover:w-full transition-all duration-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      <Gallery/>

      {/* Enhanced Student Voices Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#e9f1ff] to-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-br from-blue-300 to-purple-300 rounded-full animate-pulse-slow"></div>
          <div className="absolute bottom-20 left-10 w-48 h-48 bg-gradient-to-br from-indigo-300 to-blue-300 rounded-full animate-pulse-slow" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] text-shadow">Student Voices</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#1e3a5f] to-blue-500 mx-auto mt-3 rounded-full"></div>
            <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-2 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Enhanced Card 1 */}
            <div className="relative glass-effect border border-white/30 p-8 rounded-3xl shadow-2xl hover:scale-105 hover:-translate-y-4 transition-all duration-500 animate-slide-left group">
              <div className="absolute -top-8 left-6 text-6xl text-[#1e3a5f]/10 font-serif animate-pulse-slow">"</div>
              
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full opacity-20 group-hover:scale-150 transition-transform duration-300"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 bg-gradient-to-br from-indigo-400 to-blue-400 rounded-full opacity-20 group-hover:scale-150 transition-transform duration-300"></div>
              
              <div className="flex items-center mb-6 z-10 relative">
                <div className="relative">
                  <img
                    src="novi.png"
                    alt="novi"
                    className="w-16 h-16 rounded-full object-cover border-3 border-white shadow-xl mr-4 transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#1e3a5f] group-hover:text-blue-600 transition-colors">Novi Safitri</h4>
                  <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors">Bendahara Rayon</p>
                </div>
              </div>
              <p className="text-gray-700 italic leading-relaxed z-10 relative group-hover:text-gray-800 transition-colors">
                "Uang mungkin bukan segalanya, tapi tanggung jawab mengelolanya dengan amanah adalah segalanya bagi seorang bendahara."
              </p>
              <div className="mt-4 h-1 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-700 rounded-full"></div>
            </div>

            {/* Enhanced Card 2 */}
            <div className="relative glass-effect border border-white/30 p-8 rounded-3xl shadow-2xl hover:scale-105 hover:-translate-y-4 transition-all duration-500 animate-slide-right group" style={{animationDelay: '0.3s'}}>
              <div className="absolute -top-8 left-6 text-6xl text-[#1e3a5f]/10 font-serif animate-pulse-slow" style={{animationDelay: '1s'}}>"</div>
              
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-8 h-8 bg-gradient-to-br from-purple-400 to-indigo-400 rounded-full opacity-20 group-hover:scale-150 transition-transform duration-300"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full opacity-20 group-hover:scale-150 transition-transform duration-300"></div>
              
              <div className="flex items-center mb-6 z-10 relative">
                <div className="relative">
                  <img
                    src="/raja.png"
                    alt="raja"
                    className="w-16 h-16 rounded-full object-cover border-3 border-white shadow-xl mr-4 transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-400 rounded-full border-2 border-white animate-pulse" style={{animationDelay: '0.5s'}}></div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#1e3a5f] group-hover:text-purple-600 transition-colors">Raja Besar Putra</h4>
                  <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors">Ketua Rayon</p>
                </div>
              </div>
              <p className="text-gray-700 italic leading-relaxed z-10 relative group-hover:text-gray-800 transition-colors">
                "Menjadi ketua kelas bukan hanya soal memimpin, tapi juga tentang mendengarkan, melayani, dan memberi contoh yang baik bagi teman-teman serayon."
              </p>
              <div className="mt-4 h-1 w-0 bg-gradient-to-r from-purple-500 to-indigo-500 group-hover:w-full transition-all duration-700 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="flex flex-col md:flex-row bg-white shadow-2xl overflow-hidden rounded-2xl mx-4 my-8 animate-scale-in">
        {/* Enhanced Text Content Section */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-[#1a365d] via-[#234362] to-[#2d5a87] p-8 md:p-12 text-white flex items-center relative order-2 md:order-1 overflow-hidden">
          {/* Enhanced decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute top-10 right-10 md:top-20 md:right-20 w-20 h-20 md:w-32 md:h-32 rounded-full bg-blue-300 mix-blend-overlay animate-float"></div>
            <div className="absolute bottom-5 left-5 md:bottom-10 md:left-10 w-24 h-24 md:w-40 md:h-40 rounded-full bg-blue-200 mix-blend-overlay animate-float" style={{animationDelay: '2s'}}></div>
            <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full bg-purple-300 mix-blend-overlay animate-float" style={{animationDelay: '4s'}}></div>
          </div>
          
          {/* Gradient overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-600/10 to-purple-600/10"></div>
          
          <div className="relative z-10 w-full">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight text-shadow">
              Let's go join
              <span className="text-blue-200 block mt-1 md:mt-2 bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">
                jadi bagian cisarua 3?
              </span>
            </h2>
            <p className="text-lg md:text-xl mb-6 md:mb-8 opacity-90 leading-relaxed">
              Join Wikrama vibrant community of innovators and creators shaping the future together.
            </p>
            <div className="flex flex-col space-y-3 md:space-y-4 max-w-xs mx-auto md:mx-0">
              <button className="bg-gradient-to-r from-white to-gray-100 text-[#234362] font-bold py-2 md:py-3 px-6 md:px-8 rounded-full hover:from-gray-100 hover:to-white transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl text-sm md:text-base">
                Ayo daftar ke smk wikrama dibawah ini
              </button>
              <Link 
                href="https://ppdb.smkwikrama.sch.id/" 
                className="flex items-center justify-center gap-2 text-white border-2 border-white py-2 md:py-3 px-6 md:px-8 rounded-full hover:bg-white hover:text-[#234362] transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-sm md:text-base shadow-md hover:shadow-lg group"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Info Lebih Lanjut
              </Link>
            </div>
          </div>
        </div>

        {/* Enhanced Image Section */}
        <div className="w-full md:w-1/2 bg-gray-50 relative min-h-[300px] md:min-h-[400px] order-1 md:order-2 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 z-20"></div>
          
          <img 
            src="/gedung.jpg" 
            alt="wikrama Team Collaboration"
            className="w-full h-full object-cover object-center transform hover:scale-110 transition-transform duration-700"
            loading="lazy"
          />
          
          {/* Enhanced floating elements */}
          <div className="absolute top-6 right-6 w-12 h-12 bg-white/20 rounded-full backdrop-blur-sm animate-float z-30"></div>
          <div className="absolute bottom-20 right-10 w-8 h-8 bg-blue-400/30 rounded-full backdrop-blur-sm animate-float z-30" style={{animationDelay: '1s'}}></div>
          
          {/* Enhanced caption */}
          <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-white z-30">
            <p className="text-xs md:text-sm font-medium glass-effect px-3 py-2 md:px-4 md:py-2 rounded-full inline-flex items-center shadow-lg">
              <svg className="w-3 h-3 md:w-4 md:h-4 mr-2 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path>
              </svg>
              SMK Wikrama Bogor
            </p>
          </div>
        </div>
      </section>

      <Footer/>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  )
}