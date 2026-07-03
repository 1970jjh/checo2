import { motion } from 'framer-motion';
import SafetyChecklist from '../components/SafetyChecklist';
import bgImage from '../assets/images/project_nuclear_bg_1782932825892.jpg';
import InteractiveRadiation from '../components/InteractiveRadiation';

export default function Project() {
  const timelineEvents = [
    { year: '2022.03', title: '체코 신규원전사업 입찰 개시', description: '체코전력공사(CEZ)에서 두코바니 5호기 건설을 위한 입찰 안내서 발급' },
    { year: '2022.11', title: '최초 입찰서 제출', description: '팀 코리아, 한수원을 주축으로 기술력과 경제성을 강조한 입찰서 제출' },
    { year: '2023.10', title: '최종 입찰서 제출', description: '체코 측의 추가 요구사항을 반영한 최종 입찰서 제출 완료' },
    { year: '2024.04', title: '수정 입찰서 제출 (최대 4기)', description: '체코 정부의 다수 호기 건설 계획 변경에 따른 수정 입찰서 제출' },
    { year: '2024.07', title: '우선협상대상자 선정', description: '한수원이 이끄는 팀 코리아, 체코 신규원전사업 우선협상대상자로 최종 선정' },
    { year: '2025 (예정)', title: '최종 계약 체결', description: '상업적, 기술적 세부 협상 완료 후 본 계약 체결 예정' },
  ];

  const partners = [
    { name: '한국수력원자력', role: '주계약자 및 사업 총괄', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2070' },
    { name: '한전기술', role: '원자력발전소 종합 설계', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=2070' },
    { name: '두산에너빌리티', role: '주기기 설계 및 제작', image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=2070' },
    { name: '대우건설', role: '주설비 공사 및 시공', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=2071' },
    { name: '한전원자력연료', role: '핵연료 설계 및 제조', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=2094' },
    { name: '한전KPS', role: '발전설비 정비 및 시운전', image: 'https://images.unsplash.com/photo-1581092921461-7d3126f9d65a?auto=format&fit=crop&q=80&w=2070' },
  ];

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
      <div className="border-b-2 border-khnp-ink py-16 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-4 text-khnp-ink tracking-tighter leading-none">체코원전사업 안내</h1>
          <p className="font-sans text-xl text-khnp-ink/80 font-medium">세계가 인정하는 팀 코리아의 기술력</p>
        </div>
      </div>

      {/* 사업 개요 */}
      <section className="py-20 border-b-2 border-khnp-ink">
        <div className="max-w-7xl mx-auto px-4 md:px-16">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="lg:w-1/2">
              <h2 className="font-display text-4xl font-bold text-khnp-ink mb-8 tracking-tight">사업 개요</h2>
              <div className="space-y-6 text-khnp-ink/80 text-lg font-sans font-medium leading-relaxed">
                <p>
                  체코 신규원전사업은 두코바니(Dukovany) 및 테멜린(Temelín) 지역에 최대 4기의 
                  원자력 발전소를 건설하는 대규모 국책 사업입니다.
                </p>
                <p>
                  한국수력원자력은 최신 안전 기준을 충족하는 한국형 원전인 <strong className="font-bold text-khnp-ink bg-khnp-ink/5 px-1">APR1000</strong> 노형을 제안하여,
                  우수한 안전성과 경제성, 그리고 정해진 예산과 공기를 준수하는 탁월한 사업 관리 능력을
                  인정받아 우선협상대상자로 선정되었습니다.
                </p>
                <ul className="mt-8 space-y-4 border-2 border-khnp-ink p-8 bg-khnp-bg text-sm">
                  <li className="flex items-start gap-4">
                    <span className="font-mono font-bold text-khnp-accent min-w-[80px] uppercase tracking-widest">위치</span>
                    <span className="text-khnp-ink font-bold">체코 두코바니 및 테멜린 지역</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="font-mono font-bold text-khnp-accent min-w-[80px] uppercase tracking-widest">노형</span>
                    <span className="text-khnp-ink font-bold">APR1000 (1,000MW급 가압경수로)</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="font-mono font-bold text-khnp-accent min-w-[80px] uppercase tracking-widest">규모</span>
                    <span className="text-khnp-ink font-bold">최대 4기 건설 예정</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="lg:w-1/2 w-full">
              <img 
                src="https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=2070" 
                alt="APR1000 원전 조감도" 
                className="w-full border-2 border-khnp-ink grayscale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 추진 경과 (타임라인) */}
      <section className="py-20 border-b-2 border-khnp-ink bg-khnp-bg">
        <div className="max-w-7xl mx-auto px-4 md:px-16">
          <div className="mb-16">
            <h2 className="text-xs font-mono font-bold text-khnp-accent uppercase tracking-widest mb-4">Project Timeline</h2>
            <h2 className="font-display text-4xl font-bold text-khnp-ink mb-4 tracking-tight">주요 추진 경과</h2>
            <p className="font-sans text-khnp-ink/80 font-medium">성공적인 수주를 향한 발자취</p>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            {/* Center Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-khnp-ink"></div>
            
            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <div key={index} className={`flex items-center w-full ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                  <div className="w-5/12"></div>
                  <div className="w-2/12 flex justify-center relative">
                    <div className="w-3 h-3 bg-khnp-accent border-2 border-khnp-ink rounded-none z-10 rotate-45 ring-4 ring-khnp-bg"></div>
                  </div>
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`w-5/12 border-2 border-khnp-ink p-6 bg-khnp-bg hover:bg-khnp-ink/5 transition-colors ${index % 2 === 0 ? 'text-right' : 'text-left'}`}
                  >
                    <span className="text-khnp-ink/60 font-mono text-xs uppercase tracking-widest">{event.year}</span>
                    <h3 className="font-display text-xl font-bold text-khnp-ink mt-2 mb-2">{event.title}</h3>
                    <p className="font-sans text-khnp-ink/80 font-medium text-sm leading-relaxed">{event.description}</p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 팀 코리아 */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-16">
          <div className="mb-16">
            <h2 className="text-xs font-mono font-bold text-khnp-ink/60 uppercase tracking-widest mb-4">Team Korea Partners</h2>
            <h2 className="font-display text-4xl font-bold text-khnp-ink mb-4 tracking-tight">팀 코리아 (Team Korea)</h2>
            <p className="font-sans text-khnp-ink/80 font-medium">대한민국 최고 원전 기업들의 완벽한 시너지</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {partners.map((partner, index) => (
              <a href="#" key={index} className="group block overflow-hidden border-2 border-khnp-ink bg-khnp-bg hover:bg-khnp-ink hover:text-khnp-bg transition-colors flex flex-col">
                <div className="h-48 overflow-hidden relative border-b-2 border-khnp-ink">
                  <img 
                    src={partner.image} 
                    alt={partner.name} 
                    className="w-full h-full object-cover grayscale transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 text-left flex flex-col justify-between flex-grow">
                  <h3 className="font-display text-xl font-bold mb-2">{partner.name}</h3>
                  <p className="font-mono opacity-60 text-xs tracking-widest uppercase mt-auto">{partner.role}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 환경안전 체크리스트 */}
      <section className="border-t-2 border-khnp-ink">
        <SafetyChecklist />
      </section>
    </div>
    </div>
  );
}
