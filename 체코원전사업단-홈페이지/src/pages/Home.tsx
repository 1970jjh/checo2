import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, Building2, Users, X } from 'lucide-react';

export default function Home() {
  const [isGameOpen, setIsGameOpen] = useState(false);

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-[#FDFBF7] relative overflow-hidden">
      
      {/* Line Art Background Element */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0 flex items-end justify-between px-4 pb-20 md:px-10 overflow-hidden">
        <svg width="100%" height="400" viewBox="0 0 1200 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 text-khnp-blue min-w-[1200px]" preserveAspectRatio="xMidYMax slice">
          {/* Cooling Towers representation */}
          <path d="M50 400 L120 200 L180 200 L250 400" stroke="currentColor" strokeWidth="4" fill="white" />
          <path d="M220 400 L270 250 L310 250 L360 400" stroke="currentColor" strokeWidth="4" fill="white" />
          
          <circle cx="150" cy="300" r="30" stroke="currentColor" strokeWidth="4" fill="#F8F7F4" />
          <circle cx="150" cy="300" r="10" stroke="currentColor" strokeWidth="4" fill="#F8F7F4" />
          <path d="M150 270 L150 330 M120 300 L180 300" stroke="currentColor" strokeWidth="4" />
          <path d="M128 278 L172 322 M128 322 L172 278" stroke="currentColor" strokeWidth="4" />

          <circle cx="290" cy="320" r="20" stroke="currentColor" strokeWidth="4" fill="#F8F7F4" />
          <circle cx="290" cy="320" r="8" stroke="currentColor" strokeWidth="4" fill="#F8F7F4" />
          <path d="M290 300 L290 340 M270 320 L310 320" stroke="currentColor" strokeWidth="4" />
          <path d="M275 305 L305 335 M275 335 L305 305" stroke="currentColor" strokeWidth="4" />

          {/* Bridge / City representation */}
          <path d="M350 340 Q 400 290 450 340 T 550 340 T 650 340 T 750 340 T 850 340 T 950 340 T 1050 340 T 1150 340 L1150 400 L350 400 Z" stroke="currentColor" strokeWidth="4" fill="white" />
          <path d="M350 340 L1150 340" stroke="currentColor" strokeWidth="4" />
          
          {/* Bridge pillars */}
          <rect x="440" y="340" width="20" height="60" stroke="currentColor" strokeWidth="4" fill="white" />
          <rect x="540" y="340" width="20" height="60" stroke="currentColor" strokeWidth="4" fill="white" />
          <rect x="640" y="340" width="20" height="60" stroke="currentColor" strokeWidth="4" fill="white" />
          <rect x="740" y="340" width="20" height="60" stroke="currentColor" strokeWidth="4" fill="white" />
          <rect x="840" y="340" width="20" height="60" stroke="currentColor" strokeWidth="4" fill="white" />
          <rect x="940" y="340" width="20" height="60" stroke="currentColor" strokeWidth="4" fill="white" />
          <rect x="1040" y="340" width="20" height="60" stroke="currentColor" strokeWidth="4" fill="white" />

          {/* Buildings */}
          <rect x="900" y="240" width="60" height="100" stroke="currentColor" strokeWidth="4" fill="white" />
          <path d="M890 240 L930 180 L970 240 Z" stroke="currentColor" strokeWidth="4" fill="white" />
          
          <rect x="980" y="160" width="80" height="180" stroke="currentColor" strokeWidth="4" fill="white" />
          <path d="M970 160 L1020 80 L1070 160 Z" stroke="currentColor" strokeWidth="4" fill="#152238" />
          <path d="M990 160 L1020 100 L1050 160 Z" stroke="currentColor" strokeWidth="2" fill="white" />
          <rect x="1005" y="200" width="30" height="40" stroke="currentColor" strokeWidth="4" fill="white" rx="15" />
          <rect x="1005" y="260" width="30" height="40" stroke="currentColor" strokeWidth="4" fill="white" rx="15" />

          <rect x="1080" y="200" width="50" height="140" stroke="currentColor" strokeWidth="4" fill="white" />
          <path d="M1070 200 L1105 140 L1140 200 Z" stroke="currentColor" strokeWidth="4" fill="white" />
          
          <path d="M490 250 L510 200 L530 250 Z" stroke="currentColor" strokeWidth="4" fill="white" />
          <path d="M590 250 L610 200 L630 250 Z" stroke="currentColor" strokeWidth="4" fill="white" />
          
          {/* Accent colored elements */}
          <path d="M1070 200 L1105 140 L1140 200 Z" stroke="none" fill="#F2855E" opacity="0.3" />
          <path d="M890 240 L930 180 L970 240 Z" stroke="none" fill="#F2855E" opacity="0.3" />
        </svg>
      </div>

      <div className="relative z-10 flex-1 flex flex-col pt-12 px-4 md:px-16">
        {/* Hero Banner */}
        <section className="relative w-full max-w-6xl mx-auto flex flex-col items-center text-center">
          <div className="w-full bg-gradient-to-b from-[#152238] via-[#1F3155] to-[#F2855E] rounded-[2rem] p-12 md:p-24 shadow-2xl relative overflow-hidden">
            <div className="relative z-10 text-white flex flex-col items-center">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight leading-[1.2]">
                <span className="text-[#F2855E]">Team KOREA</span>의 저력으로<br />
                한국수력원자력의 <span className="text-[#F2855E]">새 역사</span>를 씁니다
              </h1>
              <p className="font-sans text-sm md:text-base lg:text-lg mb-10 text-white/90 font-medium leading-relaxed max-w-xl mx-auto">
                Building a new history for Korea Hydro & Nuclear Power<br />
                with the power of Team KOREA.
              </p>
              <button 
                onClick={() => setIsGameOpen(true)}
                className="inline-flex items-center gap-2 bg-[#F2855E] hover:bg-[#d9724d] text-white px-8 py-3.5 font-sans font-bold rounded-full transition-transform hover:-translate-y-1 shadow-lg text-sm md:text-base tracking-wide border-2 border-transparent hover:border-white"
              >
                체코원전사업 알아보기 <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Game Modal */}
        {isGameOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-khnp-ink/80 backdrop-blur-sm">
            <div className="relative w-full max-w-[500px] h-[850px] max-h-[90vh] bg-[#0b0b16] rounded-3xl overflow-hidden border-4 border-[#F2855E] shadow-2xl flex flex-col">
              <div className="flex justify-between items-center p-4 bg-[#12121e] text-[#F2855E] border-b-2 border-[#3a3a5e]">
                <span className="font-display text-sm font-bold tracking-widest">ARCADE EMULATOR</span>
                <button 
                  onClick={() => setIsGameOpen(false)}
                  className="hover:text-white transition-colors bg-white/10 rounded-full p-1"
                  aria-label="Close game"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 w-full bg-black">
                <iframe 
                  src="/galaga.html" 
                  className="w-full h-full border-none"
                  title="Galaga Retro"
                  sandbox="allow-scripts allow-same-origin"
                ></iframe>
              </div>
            </div>
          </div>
        )}

        {/* Quick Links / Highlights */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16 text-center">
              <h2 className="font-display text-3xl md:text-4xl font-black text-khnp-ink tracking-tight">핵심 미션</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <Link to="/about" className="group bg-white rounded-[2rem] shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all flex flex-col h-full relative overflow-hidden text-center p-10 border border-gray-100">
                <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-[#eaf2ff] to-transparent"></div>
                <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-8 text-khnp-ink relative z-10 bg-white shadow-sm border border-gray-100">
                  <Building2 className="w-10 h-10 text-[#F2855E]" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-2xl font-black mb-4 tracking-tight text-khnp-ink relative z-10">사업처 소개</h3>
                <p className="font-sans text-gray-600 mb-10 text-sm md:text-base font-semibold flex-grow relative z-10 leading-relaxed">
                  투명하고 성공적인 사업 추진을 위한<br/>체코원전사업처의 비전과<br/>미션을 소개합니다.
                </p>
                <div className="relative z-10 flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 bg-khnp-blue text-white px-8 py-3 rounded-full font-bold text-sm tracking-wide group-hover:bg-[#1f3355] transition-colors">
                    자세히 보기 <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>

              <Link to="/project" className="group bg-white rounded-[2rem] shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all flex flex-col h-full relative overflow-hidden text-center p-10 border border-gray-100">
                <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-[#fff3e0] to-transparent"></div>
                <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-8 text-khnp-ink relative z-10 bg-white shadow-sm border border-gray-100">
                  <Users className="w-10 h-10 text-[#F2855E]" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-2xl font-black mb-4 tracking-tight text-khnp-ink relative z-10">팀 코리아</h3>
                <p className="font-sans text-gray-600 mb-10 text-sm md:text-base font-semibold flex-grow relative z-10 leading-relaxed">
                  최고의 전문성을 갖춘 파트너사들과 함께<br/>세계 최고 수준의 원전을 건설합니다.
                </p>
                <div className="relative z-10 flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 bg-khnp-blue text-white px-8 py-3 rounded-full font-bold text-sm tracking-wide group-hover:bg-[#1f3355] transition-colors">
                    자세히 보기 <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>

              <Link to="/csr" className="group bg-white rounded-[2rem] shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all flex flex-col h-full relative overflow-hidden text-center p-10 border border-gray-100">
                <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-[#e6f7ff] to-transparent"></div>
                <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-8 text-khnp-ink relative z-10 bg-white shadow-sm border border-gray-100">
                  <Globe2 className="w-10 h-10 text-[#F2855E]" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-2xl font-black mb-4 tracking-tight text-khnp-ink relative z-10">지속가능성 & 현지화</h3>
                <p className="font-sans text-gray-600 mb-10 text-sm md:text-base font-semibold flex-grow relative z-10 leading-relaxed">
                  체코 현지와의 긴밀한 소통, 공급망 구축 및<br/>CSR 활동을 통한 상생의 가치.
                </p>
                <div className="relative z-10 flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 bg-khnp-blue text-white px-8 py-3 rounded-full font-bold text-sm tracking-wide group-hover:bg-[#1f3355] transition-colors">
                    자세히 보기 <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
