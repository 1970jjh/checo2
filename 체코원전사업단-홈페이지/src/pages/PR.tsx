import { useState } from 'react';
import { ChevronDown, ChevronUp, FileText, PlayCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import LpPlayer from '../components/LpPlayer';
import bgImage from '../assets/images/pr_nuclear_bg_1782932849635.jpg';
import InteractiveRadiation from '../components/InteractiveRadiation';

export default function PR() {
  const [activeTab, setActiveTab] = useState('news');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const newsData = [
    { id: 1, title: '팀 코리아, 체코 신규원전사업 우선협상대상자 선정 쾌거', date: '2024.07.18', views: 1250, isNotice: true },
    { id: 2, title: '한수원, 체코 원자력계와 미래 세대 양성을 위한 MOU 체결', date: '2024.06.05', views: 856, isNotice: false },
    { id: 3, title: '체코 두코바니 지역 대표단, 새울원자력본부 방문 및 시설 투어', date: '2024.04.12', views: 642, isNotice: false },
    { id: 4, title: '한수원 글로벌 봉사단, 체코 트레비치 지역 환경개선 봉사활동 실시', date: '2023.11.20', views: 920, isNotice: false },
    { id: 5, title: '[보도자료] 팀 코리아, 체코 신규원전사업 최종 입찰서 제출 완료', date: '2023.10.31', views: 1105, isNotice: true },
  ];

  const faqs = [
    {
      id: 1,
      question: '체코 신규원전사업의 대상 노형인 APR1000은 어떤 원전인가요?',
      answer: 'APR1000은 한국이 독자 개발한 1,000MW급 가압경수로(PWR)입니다. 성공적으로 운영 중인 OPR1000과 UAE에 수출한 APR1400의 최신 설계와 안전 기술을 반영하여, 유럽사업자요건(EUR) 인증을 획득하는 등 세계 최고 수준의 안전성과 경제성을 입증받은 노형입니다.'
    },
    {
      id: 2,
      question: '팀 코리아(Team Korea)는 어떻게 구성되어 있나요?',
      answer: '팀 코리아는 한국수력원자력(주계약자)을 중심으로 한전기술(설계), 두산에너빌리티(주기기 제작), 대우건설(시공), 한전원자력연료(핵연료), 한전KPS(정비/시운전) 등 대한민국을 대표하는 원자력 전문 기업들로 구성되어 완벽한 공급망을 갖추고 있습니다.'
    },
    {
      id: 3,
      question: '체코 현지 기업들의 참여율(현지화)은 어느 정도로 예상되나요?',
      answer: '한수원은 체코 현지 기업들의 참여율을 최대 60% 수준으로 목표하고 있습니다. 이를 위해 200여 개의 체코 기업들과 협력 MOU를 체결하였으며, 기자재 조달부터 시공까지 전 분야에 걸쳐 체코 산업계와 긴밀히 협력할 계획입니다.'
    },
    {
      id: 4,
      question: '최종 계약은 언제 체결되나요?',
      answer: '우선협상대상자 선정 이후, 현재 체코전력공사(CEZ)와 상업적, 기술적 세부 협상을 진행 중이며, 2025년 3월경에 최종 본 계약을 체결할 예정입니다.'
    }
  ];

  const multimediaData = [
    { id: 1, title: 'APR1000 홍보 영상 (영문)', thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2070', duration: '03:45' },
    { id: 2, title: '팀 코리아 체코 진출 다큐멘터리', thumbnail: 'https://images.unsplash.com/photo-1541888069557-07851e5088eb?auto=format&fit=crop&q=80&w=2070', duration: '12:20' },
    { id: 3, title: '체코 두코바니 현지 주민 인터뷰', thumbnail: 'https://images.unsplash.com/photo-1577415124269-fc1140a69e91?auto=format&fit=crop&q=80&w=2070', duration: '05:15' },
  ];

  return (
    <div 
      className="flex-1 flex flex-col min-h-screen pb-24 bg-cover bg-center animate-[pan-bg_60s_linear_infinite] relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <InteractiveRadiation />
      
      {/* Light overlay for readability */}
      <div className="absolute inset-0 bg-khnp-bg/70 pointer-events-none"></div>

      <div className="relative z-10 flex-1 flex flex-col">
      {/* Page Header */}
      <div className="border-b-2 border-khnp-ink py-16 px-4 md:px-16 mb-12">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-4 text-khnp-ink tracking-tighter leading-none">홍보 및 소식</h1>
          <p className="font-sans text-xl text-khnp-ink/80 font-medium">체코원전사업처의 생생한 소식을 전해드립니다</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-16 w-full">
        {/* LP Player Campaign Song */}
        <LpPlayer />

        {/* Tabs */}
        <div className="flex border-2 border-khnp-ink mb-12 bg-khnp-bg divide-x-2 divide-khnp-ink">
          <button
            className={cn(
              "px-4 md:px-8 py-4 font-mono font-bold transition-colors flex-1 text-center uppercase tracking-widest text-xs md:text-sm",
              activeTab === 'news' 
                ? "bg-khnp-ink text-khnp-bg" 
                : "text-khnp-ink hover:bg-khnp-ink/10"
            )}
            onClick={() => setActiveTab('news')}
          >
            News
          </button>
          <button
            className={cn(
              "px-4 md:px-8 py-4 font-mono font-bold transition-colors flex-1 text-center uppercase tracking-widest text-xs md:text-sm",
              activeTab === 'multimedia' 
                ? "bg-khnp-ink text-khnp-bg" 
                : "text-khnp-ink hover:bg-khnp-ink/10"
            )}
            onClick={() => setActiveTab('multimedia')}
          >
            Multimedia
          </button>
          <button
            className={cn(
              "px-4 md:px-8 py-4 font-mono font-bold transition-colors flex-1 text-center uppercase tracking-widest text-xs md:text-sm",
              activeTab === 'faq' 
                ? "bg-khnp-ink text-khnp-bg" 
                : "text-khnp-ink hover:bg-khnp-ink/10"
            )}
            onClick={() => setActiveTab('faq')}
          >
            FAQ
          </button>
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px]">
          {/* News Board */}
          {activeTab === 'news' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <div className="hidden md:grid grid-cols-12 gap-4 py-3 border-y-2 border-khnp-ink text-center text-xs font-mono font-bold text-khnp-ink uppercase tracking-widest bg-khnp-ink/5">
                <div className="col-span-1">No</div>
                <div className="col-span-7 text-left pl-4">Title</div>
                <div className="col-span-2">Date</div>
                <div className="col-span-2">Views</div>
              </div>
              
              <ul className="divide-y-2 divide-khnp-ink border-b-2 border-khnp-ink">
                {newsData.map((item, index) => (
                  <li key={item.id} className="group hover:bg-khnp-ink/5 transition-colors">
                    <a href="#" className="flex flex-col md:grid md:grid-cols-12 gap-2 md:gap-4 py-6 px-2 items-center text-center">
                      <div className="hidden md:block col-span-1 text-khnp-ink/60 font-mono text-[10px]">
                        {item.isNotice ? (
                          <span className="bg-khnp-ink text-khnp-bg font-bold px-2 py-1 text-[10px] uppercase">NOTICE</span>
                        ) : (
                          String(newsData.length - index).padStart(2, '0')
                        )}
                      </div>
                      <div className="col-span-12 md:col-span-7 text-left w-full pl-0 md:pl-4">
                        <div className="flex items-center gap-2">
                          <FileText className="w-5 h-5 text-khnp-ink/40 flex-shrink-0" />
                          <span className="text-base font-display font-bold text-khnp-ink group-hover:text-khnp-accent transition-colors line-clamp-1">
                            {item.title}
                          </span>
                        </div>
                      </div>
                      <div className="col-span-12 md:col-span-4 flex justify-between md:contents w-full text-xs font-mono text-khnp-ink/60">
                        <div className="md:col-span-2">{item.date}</div>
                        <div className="md:col-span-2">VIEW {item.views}</div>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
              
              {/* Pagination */}
              <div className="flex justify-center mt-12 gap-2 font-mono">
                <button className="w-10 h-10 flex items-center justify-center border-2 border-khnp-ink text-khnp-ink hover:bg-khnp-ink hover:text-khnp-bg transition-colors font-bold">&lt;</button>
                <button className="w-10 h-10 flex items-center justify-center border-2 border-khnp-ink bg-khnp-ink text-khnp-bg font-bold">1</button>
                <button className="w-10 h-10 flex items-center justify-center border-2 border-khnp-ink text-khnp-ink hover:bg-khnp-ink hover:text-khnp-bg transition-colors font-bold">2</button>
                <button className="w-10 h-10 flex items-center justify-center border-2 border-khnp-ink text-khnp-ink hover:bg-khnp-ink hover:text-khnp-bg transition-colors font-bold">&gt;</button>
              </div>
            </motion.div>
          )}

          {/* Multimedia */}
          {activeTab === 'multimedia' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid md:grid-cols-3 gap-6">
              {multimediaData.map((item) => (
                <div key={item.id} className="group cursor-pointer border-2 border-khnp-ink bg-khnp-bg p-2 hover:bg-khnp-ink/5 transition-all">
                  <div className="relative overflow-hidden mb-4 border-2 border-khnp-ink aspect-video">
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover grayscale transition-transform duration-500 group-hover:scale-105 group-hover:grayscale-0" />
                    <div className="absolute inset-0 bg-transparent flex items-center justify-center">
                      <PlayCircle className="w-16 h-16 text-khnp-bg/80 group-hover:text-khnp-bg group-hover:scale-110 transition-all drop-shadow-md" />
                    </div>
                    <div className="absolute bottom-2 right-2 bg-khnp-ink text-khnp-bg text-[10px] font-mono px-2 py-1 uppercase font-bold tracking-widest">
                      {item.duration}
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-khnp-ink group-hover:text-khnp-accent transition-colors line-clamp-2 px-2 pb-2 text-lg">
                    {item.title}
                  </h3>
                </div>
              ))}
            </motion.div>
          )}

          {/* FAQ */}
          {activeTab === 'faq' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq) => (
                <div 
                  key={faq.id} 
                  className="border-2 border-khnp-ink bg-khnp-bg"
                >
                  <button
                    className="w-full px-6 py-6 flex items-center justify-between bg-transparent hover:bg-khnp-ink/5 transition-colors text-left focus:outline-none"
                    onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  >
                    <div className="flex gap-4 items-center pr-4">
                      <span className="font-bold text-2xl text-khnp-accent font-display">Q.</span>
                      <span className="font-display font-bold text-khnp-ink text-lg">{faq.question}</span>
                    </div>
                    {openFaq === faq.id ? (
                      <ChevronUp className="w-6 h-6 text-khnp-ink flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-khnp-ink flex-shrink-0" />
                    )}
                  </button>
                  
                  <AnimatePresence>
                    {openFaq === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-6 py-6 border-t-2 border-khnp-ink flex gap-4 text-khnp-ink/80 leading-relaxed font-sans font-medium text-base bg-khnp-ink/5">
                          <span className="font-bold text-2xl text-khnp-ink font-display mt-0.5">A.</span>
                          <div>{faq.answer}</div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}
