import { Heart, Briefcase, GraduationCap, Building2 } from 'lucide-react';
import bgImage from '../assets/images/csr_nuclear_bg_1782932837263.jpg';
import InteractiveRadiation from '../components/InteractiveRadiation';

export default function CSR() {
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
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-4 text-khnp-ink tracking-tighter leading-none">현지 협력 & 지속가능성</h1>
          <p className="font-sans text-xl text-khnp-ink/80 font-medium">체코와 함께 성장하는 파트너십</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-16 py-16 space-y-24">
        {/* 현지화 전략 */}
        <section>
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-khnp-ink mb-4 tracking-tight">현지화 전략 및 공급망</h2>
            <p className="font-sans text-khnp-ink/80 font-medium">체코 산업계와의 동반 성장을 약속합니다</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="font-mono text-xs font-bold text-khnp-accent uppercase tracking-widest mb-4">Localization Strategy</h3>
              <h3 className="font-display text-3xl font-bold text-khnp-ink mb-6 tracking-tight">최대 60% 현지화 목표</h3>
              <p className="font-sans text-khnp-ink/80 text-lg leading-relaxed font-medium mb-8">
                한국수력원자력은 체코 신규원전사업에 있어 체코 현지 기업들의 
                참여를 극대화하는 '현지화(Localization)'를 최우선 가치 중 하나로 삼고 있습니다.
              </p>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 border-2 border-khnp-ink text-khnp-accent flex items-center justify-center flex-shrink-0 mt-1 font-display font-bold">
                    01
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-khnp-ink text-lg">기자재 현지 조달</h4>
                    <p className="font-sans text-khnp-ink/80 text-sm font-medium mt-1">터빈, 발전기 등 2차 계통 주요 기기와 보조 기기들을 체코 현지 기업으로부터 조달합니다.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 border-2 border-khnp-ink text-khnp-accent flex items-center justify-center flex-shrink-0 mt-1 font-display font-bold">
                    02
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-khnp-ink text-lg">시공 및 건설 참여</h4>
                    <p className="font-sans text-khnp-ink/80 text-sm font-medium mt-1">현지 건설사와의 조인트 벤처 또는 하도급 계약을 통해 토목 및 건축 공사를 수행합니다.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 border-2 border-khnp-ink text-khnp-accent flex items-center justify-center flex-shrink-0 mt-1 font-display font-bold">
                    03
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-khnp-ink text-lg">기술 이전</h4>
                    <p className="font-sans text-khnp-ink/80 text-sm font-medium mt-1">장기적인 유지보수 및 운영 역량 확보를 위해 체코 측에 필수적인 기술을 이전합니다.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="border-2 border-khnp-ink p-8 bg-khnp-bg">
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2070" 
                alt="현지 협력" 
                className="w-full mb-8 grayscale border-2 border-khnp-ink"
              />
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 border-2 border-khnp-ink text-center hover:bg-khnp-ink hover:text-khnp-bg transition-colors group">
                  <div className="font-display text-4xl font-bold tracking-tighter mb-2 group-hover:text-khnp-bg text-khnp-ink">200+</div>
                  <div className="font-mono text-xs font-bold opacity-60 uppercase tracking-widest">협력 MOU 체결<br/>체코 기업 수</div>
                </div>
                <div className="p-6 border-2 border-khnp-ink text-center hover:bg-khnp-ink hover:text-khnp-bg transition-colors group">
                  <div className="font-display text-4xl font-bold tracking-tighter mb-2 group-hover:text-khnp-bg text-khnp-ink">60%</div>
                  <div className="font-mono text-xs font-bold opacity-60 uppercase tracking-widest">최대 현지화<br/>목표율</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 인포그래픽 - 일자리 및 인재 양성 */}
      <section className="border-y-2 border-khnp-ink py-20 px-4 md:px-16 bg-khnp-bg relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542312167-7315c2c79744?q=80&w=2070')] bg-cover bg-center grayscale opacity-10 mix-blend-multiply"></div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-mono text-xs font-bold text-khnp-accent uppercase tracking-widest mb-4">Future Investment</h2>
            <h2 className="font-display text-4xl font-bold mb-4 text-khnp-ink tracking-tight">미래를 위한 투자</h2>
            <p className="font-sans text-khnp-ink/80 font-medium">일자리 창출 및 원자력 인재 양성</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-khnp-bg p-8 border-2 border-khnp-ink hover:-translate-y-2 transition-transform">
              <Briefcase className="w-10 h-10 text-khnp-ink mx-auto mb-6" />
              <div className="font-display text-4xl font-bold tracking-tighter mb-4 text-khnp-ink">15,000+</div>
              <h3 className="font-display text-lg font-bold mb-2 text-khnp-ink">신규 일자리 창출</h3>
              <p className="font-sans text-khnp-ink/80 text-sm font-medium">건설 기간 중 직·간접적인<br/>고용 창출 효과 (추정)</p>
            </div>
            <div className="bg-khnp-bg p-8 border-2 border-khnp-ink hover:-translate-y-2 transition-transform">
              <GraduationCap className="w-10 h-10 text-khnp-ink mx-auto mb-6" />
              <div className="font-display text-4xl font-bold tracking-tighter mb-4 text-khnp-ink">Scholarship</div>
              <h3 className="font-display text-lg font-bold mb-2 text-khnp-ink">글로벌 인재 육성</h3>
              <p className="font-sans text-khnp-ink/80 text-sm font-medium">체코 대학생 대상 KINGS 석사 과정 지원</p>
            </div>
            <div className="bg-khnp-bg p-8 border-2 border-khnp-ink hover:-translate-y-2 transition-transform">
              <Building2 className="w-10 h-10 text-khnp-ink mx-auto mb-6" />
              <div className="font-display text-4xl font-bold tracking-tighter mb-4 text-khnp-ink">R&D Center</div>
              <h3 className="font-display text-lg font-bold mb-2 text-khnp-ink">공동 연구 개발</h3>
              <p className="font-sans text-khnp-ink/80 text-sm font-medium">한-체코 원자력 공동 R&D 센터<br/>설립 및 기술 협력</p>
            </div>
          </div>
        </div>
      </section>

      {/* CSR 활동 */}
      <section className="py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-mono text-xs font-bold text-khnp-ink/60 uppercase tracking-widest mb-4">Social Responsibility</h2>
            <h2 className="font-display text-4xl font-bold text-khnp-ink mb-4 tracking-tight">현지 소통 및 CSR 활동</h2>
            <p className="font-sans text-khnp-ink/80 font-medium">지역 사회의 좋은 이웃이 되겠습니다</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="border-2 border-khnp-ink hover:bg-khnp-ink hover:text-khnp-bg transition-colors flex flex-col group">
              <div className="h-48 overflow-hidden relative border-b-2 border-khnp-ink group-hover:border-khnp-bg">
                <img src="https://images.unsplash.com/photo-1593113565694-c8035fb1ba1c?auto=format&fit=crop&q=80&w=2070" alt="문화 교류" className="w-full h-full object-cover grayscale transition-transform duration-500 group-hover:scale-105 group-hover:grayscale-0" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <Heart className="w-8 h-8 text-khnp-accent mb-6" />
                <h3 className="font-display text-xl font-bold mb-3 tracking-tight">문화 교류 및 후원</h3>
                <p className="font-sans opacity-80 text-sm font-medium leading-relaxed mt-auto">
                  체코 아이스하키팀(Trebic) 메인 스폰서 후원 및 
                  현지 문화 축제 참여를 통해 양국 간의 문화적 유대감을 강화합니다.
                </p>
              </div>
            </div>
            
            <div className="border-2 border-khnp-ink hover:bg-khnp-ink hover:text-khnp-bg transition-colors flex flex-col group">
              <div className="h-48 overflow-hidden relative border-b-2 border-khnp-ink group-hover:border-khnp-bg">
                <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=2070" alt="자원 봉사" className="w-full h-full object-cover grayscale transition-transform duration-500 group-hover:scale-105 group-hover:grayscale-0" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <Heart className="w-8 h-8 text-khnp-accent mb-6" />
                <h3 className="font-display text-xl font-bold mb-3 tracking-tight">글로벌 봉사단 활동</h3>
                <p className="font-sans opacity-80 text-sm font-medium leading-relaxed mt-auto">
                  한수원 임직원과 대학생으로 구성된 글로벌 봉사단이 
                  두코바니 및 트레비치 지역에서 교육, 환경개선 봉사활동을 정기적으로 수행합니다.
                </p>
              </div>
            </div>

            <div className="border-2 border-khnp-ink hover:bg-khnp-ink hover:text-khnp-bg transition-colors flex flex-col group">
              <div className="h-48 overflow-hidden relative border-b-2 border-khnp-ink group-hover:border-khnp-bg">
                <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=2132" alt="교육 지원" className="w-full h-full object-cover grayscale transition-transform duration-500 group-hover:scale-105 group-hover:grayscale-0" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <Heart className="w-8 h-8 text-khnp-accent mb-6" />
                <h3 className="font-display text-xl font-bold mb-3 tracking-tight">지역 학교 인프라 지원</h3>
                <p className="font-sans opacity-80 text-sm font-medium leading-relaxed mt-auto">
                  원전 인근 지역 학교에 IT 기기를 기증하고 교육 시설을 개선하는 등 
                  미래 세대를 위한 교육 인프라 확충에 기여하고 있습니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </div>
  );
}
