import { useState } from 'react';
import { ShieldCheck, AlertTriangle, Info, CheckCircle2, RotateCcw, Activity } from 'lucide-react';

// 체크리스트 10개 문항 데이터
const QUESTIONS = [
  { id: 1, text: "방사선 누출 감지 시스템이 정기적으로 점검되고 정상 작동합니까?" },
  { id: 2, text: "비상 냉각 시스템(ECCS)의 다중화 및 독립성이 철저히 확보되어 있습니까?" },
  { id: 3, text: "지진, 해일 등 자연재해에 대비한 비상 대응 매뉴얼이 최신 상태로 유지되고 있습니까?" },
  { id: 4, text: "사용후핵연료 저장조의 냉각 기능 및 수위 모니터링이 24시간 빈틈없이 이루어집니까?" },
  { id: 5, text: "발전소 내외부의 환경 방사능 감시망이 촘촘하게 구축되어 실시간으로 공개됩니까?" },
  { id: 6, text: "현장 작업자의 방사선 피폭선량 관리 및 안전 교육이 주기적으로 실시됩니까?" },
  { id: 7, text: "사이버 공격에 대비한 원전 제어 시스템의 망분리 및 보안 조치가 철저합니까?" },
  { id: 8, text: "비상전원(디젤발전기, 배터리 등)이 정전 시 즉각적으로 가동될 수 있도록 관리됩니까?" },
  { id: 9, text: "화재 발생 시 조기 진압을 위한 방화 설비 및 불연성 케이블이 규정에 맞게 시공되었습니까?" },
  { id: 10, text: "지역 주민과의 소통 채널이 마련되어 있으며, 비상 대피 훈련이 민관 합동으로 진행됩니까?" }
];

// 점수 옵션
const OPTIONS = [
  { label: '준수함', value: 2, color: 'bg-green-100 text-green-800 border-green-300 hover:bg-green-200' },
  { label: '부분 준수', value: 1, color: 'bg-yellow-100 text-yellow-800 border-yellow-300 hover:bg-yellow-200' },
  { label: '미준수', value: 0, color: 'bg-red-100 text-red-800 border-red-300 hover:bg-red-200' }
];

export default function SafetyChecklist() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // 문항 선택 핸들러
  const handleSelect = (questionId: number, value: number) => {
    if (isSubmitted) return;
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  // 응답 완료된 문항 수 계산
  const answeredCount = Object.keys(answers).length;
  const progressPercentage = (answeredCount / QUESTIONS.length) * 100;
  const isAllAnswered = answeredCount === QUESTIONS.length;

  // 결과 제출 핸들러
  const handleSubmit = () => {
    if (isAllAnswered) {
      setIsSubmitted(true);
      // Removed window.scrollTo since this is embedded in a page
    }
  };

  // 초기화 핸들러
  const handleReset = () => {
    setAnswers({});
    setIsSubmitted(false);
  };

  // 결과 피드백 계산 로직
  const getFeedback = () => {
    const totalScore = (Object.values(answers) as number[]).reduce((sum, val) => sum + val, 0);
    
    if (totalScore >= 17) {
      return {
        level: '매우 우수',
        score: totalScore,
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        icon: <ShieldCheck className="w-12 h-12 text-green-600 mb-4 mx-auto" />,
        message: '환경안전 관리가 매우 철저하게 이루어지고 있습니다.',
        detail: '현재의 안전 시스템과 매뉴얼이 훌륭하게 작동하고 있습니다. 앞으로도 최신 기술 동향을 반영하여 최고 수준의 원전 안전성을 유지해 주시기 바랍니다.'
      };
    } else if (totalScore >= 13) {
      return {
        level: '우수',
        score: totalScore,
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
        icon: <CheckCircle2 className="w-12 h-12 text-blue-600 mb-4 mx-auto" />,
        message: '전반적으로 양호하나, 일부 개선이 가능한 영역이 있습니다.',
        detail: '기본적인 안전 기준을 잘 충족하고 있으나, 부분적으로 부족한 항목이 발견되었습니다. 미준수 또는 부분 준수된 항목을 우선적으로 점검하여 보완하시기 바랍니다.'
      };
    } else if (totalScore >= 8) {
      return {
        level: '주의',
        score: totalScore,
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-50',
        icon: <Info className="w-12 h-12 text-yellow-600 mb-4 mx-auto" />,
        message: '환경안전 기준을 간신히 충족하거나 미흡한 부분이 다수 존재합니다.',
        detail: '안전 시스템에 공백이 발생할 우려가 있습니다. 즉각적인 현장 점검을 실시하고, 취약한 시설 및 매뉴얼에 대한 대대적인 개선 계획을 수립해야 합니다.'
      };
    } else {
      return {
        level: '위험',
        score: totalScore,
        color: 'text-red-600',
        bgColor: 'bg-red-50',
        icon: <AlertTriangle className="w-12 h-12 text-red-600 mb-4 mx-auto" />,
        message: '환경안전 시스템에 심각한 결함이 있을 수 있습니다.',
        detail: '원전 안전에 중대한 위협이 될 수 있는 상황입니다. 즉시 전면적인 안전 진단을 실시하고, 전문가의 개입과 긴급 조치를 통해 시스템을 재구축해야 합니다.'
      };
    }
  };

  return (
    <div className="w-full bg-khnp-bg py-12">
      <div className="max-w-4xl mx-auto px-4 md:px-0">
        
        {/* 헤더 섹션 */}
        <div className="text-center mb-10">
          <Activity className="w-16 h-16 text-khnp-accent mx-auto mb-4" />
          <h1 className="font-display text-3xl font-bold text-khnp-ink sm:text-4xl tracking-tight">
            원전발전소 환경안전 체크리스트
          </h1>
          <p className="mt-3 text-lg text-khnp-ink/70 font-medium">
            귀하의 발전소(또는 관심 시설)의 환경 및 안전 관리 실태를 진단해 보세요.
          </p>
        </div>

        {/* 결과 화면 (제출 시 표시) */}
        {isSubmitted && (
          <div className={`rounded-xl border-2 p-8 mb-10 text-center ${getFeedback().bgColor} transition-all duration-500`}>
            {getFeedback().icon}
            <h2 className="text-2xl font-bold text-gray-900 mb-2">진단 결과: {getFeedback().level}</h2>
            <div className="text-4xl font-extrabold mb-4 flex justify-center items-baseline gap-2">
              <span className={getFeedback().color}>{getFeedback().score}</span>
              <span className="text-xl text-gray-500 font-medium">/ 20점</span>
            </div>
            <p className="text-xl font-semibold text-gray-800 mb-3">{getFeedback().message}</p>
            <p className="text-gray-600 leading-relaxed mb-8">{getFeedback().detail}</p>
            
            <button
              onClick={handleReset}
              className="inline-flex items-center px-6 py-3 border-2 border-transparent text-base font-medium rounded-md text-white bg-khnp-ink hover:bg-khnp-accent focus:outline-none transition-colors"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              체크리스트 다시하기
            </button>
          </div>
        )}

        {/* 진행률 바 */}
        {!isSubmitted && (
          <div className="mb-8 bg-white p-4 rounded-xl shadow-sm border-2 border-khnp-ink sticky top-4 z-10">
            <div className="flex justify-between text-sm font-medium text-khnp-ink/80 mb-2 font-mono">
              <span>진행률</span>
              <span>{answeredCount} / {QUESTIONS.length}</span>
            </div>
            <div className="w-full bg-gray-200 h-2.5">
              <div 
                className="bg-khnp-accent h-2.5 transition-all duration-300 ease-out" 
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* 문항 리스트 */}
        <div className="space-y-6">
          {QUESTIONS.map((q, index) => (
            <div 
              key={q.id} 
              className={`bg-white p-6 border-2 transition-all ${
                answers[q.id] !== undefined ? 'border-khnp-accent bg-orange-50/30' : 'border-khnp-ink/20 hover:border-khnp-accent/50'
              }`}
            >
              <h3 className="text-lg font-medium text-khnp-ink mb-4 leading-relaxed">
                <span className="text-khnp-accent font-bold mr-2 font-mono">Q{index + 1}.</span>
                {q.text}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {OPTIONS.map((opt) => {
                  const isSelected = answers[q.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      disabled={isSubmitted}
                      onClick={() => handleSelect(q.id, opt.value)}
                      className={`
                        py-3 px-4 border-2 text-sm font-semibold transition-all duration-200
                        ${isSelected 
                          ? `${opt.color} ring-2 ring-offset-1 ring-opacity-50 ${opt.color.split(' ')[2].replace('border', 'ring')}` 
                          : 'bg-gray-50 text-gray-600 border-transparent hover:bg-gray-100 hover:border-gray-200'
                        }
                        ${isSubmitted && !isSelected ? 'opacity-50 cursor-not-allowed' : ''}
                      `}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* 제출 버튼 */}
        {!isSubmitted && (
          <div className="mt-10 mb-20 text-center">
            <button
              onClick={handleSubmit}
              disabled={!isAllAnswered}
              className={`
                w-full sm:w-auto px-10 py-4 font-mono font-bold transition-all duration-300 border-2
                ${isAllAnswered 
                  ? 'bg-khnp-ink text-white border-khnp-ink hover:bg-khnp-accent hover:border-khnp-accent hover:-translate-y-1' 
                  : 'bg-gray-200 text-gray-400 border-transparent cursor-not-allowed'
                }
              `}
            >
              {isAllAnswered ? '안전성 진단 결과 확인하기' : '모든 문항에 답변해 주세요'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
