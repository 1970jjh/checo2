import { MapPin, Phone, Mail } from 'lucide-react';

import PDFViewer from '../components/PDFViewer';
import bgImage from '../assets/images/about_nuclear_bg_1782932813310.jpg';
import InteractiveRadiation from '../components/InteractiveRadiation';

export default function About() {
  return (
    <div 
      className="flex-1 flex flex-col min-h-screen bg-cover bg-center animate-[pan-bg_60s_linear_infinite] relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <InteractiveRadiation />
      
      {/* Light overlay for readability */}
      <div className="absolute inset-0 bg-khnp-bg/70 pointer-events-none"></div>

      <div className="relative z-10 flex-1 flex flex-col">
      {/* Page Header */}
      <div className="border-b-2 border-khnp-ink py-16 px-4 md:px-16 bg-khnp-bg">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-4 text-khnp-ink tracking-tighter leading-none">사업처 소개</h1>
          <p className="font-sans text-xl text-khnp-ink/80 font-medium">성공적인 체코 원전 수출을 향한 한수원의 다짐</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-16 py-16 space-y-24">
        {/* 처장 인사말 */}
        <section>
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="md:w-1/3">
              <img 
                src="/JJH.png" 
                alt="처장" 
                className="w-full aspect-[4/5] object-cover border-2 border-khnp-ink"
              />
            </div>
            <div className="md:w-2/3">
              <h2 className="font-display text-4xl font-bold text-khnp-ink mb-8 tracking-tight">처장 인사말</h2>
              <div className="space-y-6 text-khnp-ink/80 text-lg leading-relaxed font-sans font-medium">
                <p>
                  안녕하십니까. 한국수력원자력 체코원전사업처장입니다.
                </p>
                <p>
                  우리 체코원전사업처는 대한민국 원전 수출의 새로운 지평을 여는 선봉장으로서, 
                  체코 신규원전사업의 성공적인 수주와 완벽한 이행을 위해 설립되었습니다.
                </p>
                <p>
                  우리는 지난 수십 년간 축적해 온 최고 수준의 원전 건설 및 운영 노하우를 바탕으로,
                  '안전하고 경제적인 에너지 공급'이라는 본연의 임무를 넘어, 체코와의 
                  굳건한 파트너십을 구축하고자 합니다.
                </p>
                <p>
                  팀 코리아의 모든 구성원들과 함께 원팀(One Team)이 되어, 투명하고 공정한 사업 관리, 
                  철저한 현지화 전략, 그리고 진정성 있는 현지 소통을 통해 글로벌 원자력 시장의 
                  새로운 모범 사례를 만들어 나가겠습니다.
                </p>
                <p className="font-bold text-khnp-ink pt-4 font-display">
                  감사합니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 비전 및 미션 */}
        <section className="border-2 border-khnp-ink p-8 md:p-16 text-center bg-khnp-bg relative">
          <div className="absolute top-0 left-0 w-4 h-4 border-b-2 border-r-2 border-khnp-ink"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-b-2 border-l-2 border-khnp-ink"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-t-2 border-r-2 border-khnp-ink"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-t-2 border-l-2 border-khnp-ink"></div>
          
          <h2 className="font-display text-4xl font-bold text-khnp-ink mb-12 tracking-tight">비전 및 미션</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 border-2 border-khnp-ink bg-khnp-bg hover:bg-khnp-ink hover:text-khnp-bg transition-colors group">
              <h3 className="font-mono text-xl font-bold text-khnp-accent mb-4 tracking-widest uppercase">Vision</h3>
              <p className="font-display text-2xl font-bold mb-4 leading-snug">
                글로벌 Top-tier<br />원전 수출 전문 조직
              </p>
              <p className="font-sans opacity-80 font-medium">
                안전과 기술력을 바탕으로 세계 시장을 선도합니다.
              </p>
            </div>
            <div className="p-8 border-2 border-khnp-ink bg-khnp-bg hover:bg-khnp-ink hover:text-khnp-bg transition-colors group">
              <h3 className="font-mono text-xl font-bold text-khnp-accent mb-4 tracking-widest uppercase">Mission</h3>
              <p className="font-display text-2xl font-bold mb-4 leading-snug">
                체코 신규원전사업<br />성공적 완수 및 파트너십 구축
              </p>
              <p className="font-sans opacity-80 font-medium">
                최상의 품질과 공기 준수로 신뢰받는 파트너가 됩니다.
              </p>
            </div>
          </div>
        </section>

        {/* 조직도 */}
        <section>
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-khnp-ink mb-4 tracking-tight">조직도 및 업무 소개</h2>
            <p className="font-sans text-khnp-ink/80 font-medium">전문성과 유연성을 갖춘 사업 조직 체계</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {/* Top Level */}
            <div className="flex justify-center mb-8 relative z-10">
              <div className="border-2 border-khnp-ink bg-khnp-bg px-12 py-4 font-display font-bold text-xl uppercase tracking-widest text-khnp-ink">
                체코원전사업처장
              </div>
            </div>
            
            {/* Connector Line */}
            <div className="w-0.5 h-8 bg-khnp-ink mx-auto -mt-8 mb-0 relative z-0"></div>
            <div className="h-0.5 w-[80%] bg-khnp-ink mx-auto"></div>
            
            {/* Departments */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {/* Dept 1 */}
              <div className="border-2 border-khnp-ink bg-khnp-bg p-6 relative">
                <div className="absolute -top-8 left-1/2 w-0.5 h-8 bg-khnp-ink hidden md:block"></div>
                <h3 className="font-display text-lg font-bold text-center text-khnp-ink mb-4 pb-4 border-b-2 border-khnp-ink">사업총괄부</h3>
                <ul className="text-sm text-khnp-ink/80 space-y-2 text-center font-sans font-medium">
                  <li>사업 종합 기획 및 관리</li>
                  <li>계약 관리 및 대관 업무</li>
                  <li>예산 및 공정 관리</li>
                </ul>
              </div>
              
              {/* Dept 2 */}
              <div className="border-2 border-khnp-ink bg-khnp-bg p-6 relative">
                <div className="absolute -top-8 left-1/2 w-0.5 h-8 bg-khnp-ink hidden md:block"></div>
                <h3 className="font-display text-lg font-bold text-center text-khnp-ink mb-4 pb-4 border-b-2 border-khnp-ink">엔지니어링부</h3>
                <ul className="text-sm text-khnp-ink/80 space-y-2 text-center font-sans font-medium">
                  <li>APR1000 기술 설계 관리</li>
                  <li>인허가 지원 및 규제 대응</li>
                  <li>현지 맞춤형 설계 최적화</li>
                </ul>
              </div>
              
              {/* Dept 3 */}
              <div className="border-2 border-khnp-ink bg-khnp-bg p-6 relative">
                <div className="absolute -top-8 left-1/2 w-0.5 h-8 bg-khnp-ink hidden md:block"></div>
                <h3 className="font-display text-lg font-bold text-center text-khnp-ink mb-4 pb-4 border-b-2 border-khnp-ink">조달 및 현지화부</h3>
                <ul className="text-sm text-khnp-ink/80 space-y-2 text-center font-sans font-medium">
                  <li>기자재 조달 및 품질 관리</li>
                  <li>체코 현지 공급망 구축</li>
                  <li>팀 코리아 협력사 관리</li>
                </ul>
              </div>
            </div>
            
            {/* 홍보 영상 */}
            <div className="mt-16 w-full aspect-video border-2 border-khnp-ink bg-khnp-bg relative overflow-hidden">
              <iframe
                src="https://www.youtube.com/embed/WTOSOrortBs"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full"
              ></iframe>
            </div>
          </div>
        </section>

        {/* 홍보 자료 (PDF Slider) */}
        <section>
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-khnp-ink mb-4 tracking-tight">홍보 자료</h2>
            <p className="font-sans text-khnp-ink/80 font-medium">체코원전사업처 사업 소개서</p>
          </div>
          <PDFViewer file="/bizintro.pdf" />
        </section>

        {/* 찾아오시는 길 */}
        <section>
          <h2 className="font-display text-4xl font-bold text-khnp-ink mb-12 tracking-tight">찾아오시는 길</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 overflow-hidden h-[400px] border-2 border-khnp-ink bg-khnp-bg grayscale">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3229.47963462991!2d129.28825851526462!3d35.756778430154034!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x356654877715b497%3A0xb35a3962d3a339a7!2z7ZWc6rWt7IiY66Cl7JuQ7J6Q66Cl!5e0!3m2!1sko!2skr!4v1684305411782!5m2!1sko!2skr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="한수원 본사 지도"
              ></iframe>
            </div>
            <div className="border-2 border-khnp-ink p-8 flex flex-col justify-center bg-khnp-bg">
              <h3 className="font-display text-2xl font-bold text-khnp-ink mb-8">한수원 본사</h3>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-khnp-ink flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-mono text-khnp-ink/60 uppercase tracking-widest text-xs mb-1">주소</p>
                    <p className="text-khnp-ink text-sm font-sans font-bold">경상북도 경주시 양북면 불국로 1655</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-khnp-ink flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-mono text-khnp-ink/60 uppercase tracking-widest text-xs mb-1">대표전화</p>
                    <p className="text-khnp-ink font-mono text-sm font-bold">054-704-2114</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-khnp-ink flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-mono text-khnp-ink/60 uppercase tracking-widest text-xs mb-1">이메일</p>
                    <p className="text-khnp-ink font-mono text-sm font-bold uppercase">czech-info@khnp.co.kr</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
    </div>
  );
}
