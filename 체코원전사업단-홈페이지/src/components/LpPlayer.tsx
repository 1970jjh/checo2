import { useState, useRef, useEffect, ChangeEvent } from 'react';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { cn } from '../lib/utils';

export default function LpPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('00:00');
  const [duration, setDuration] = useState('00:00');
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '00:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setCurrentTime(formatTime(current));
      setProgress((current / total) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(formatTime(audioRef.current.duration));
    }
  };

  const handleProgressChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      const newTime = (Number(e.target.value) / 100) * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
      setProgress(Number(e.target.value));
    }
  };

  const skip = (amount: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime += amount;
    }
  };

  const lyrics = [
    { type: 'section', text: '(도입부 - 아코디언과 통기타의 경쾌한 연주로 시작)' },
    { type: 'section', text: '[1절]' },
    { type: 'text', text: '보헤미아의 푸른 바람을 타고서' },
    { type: 'text', text: '블타바 강물 따라 우리의 꿈이 흐르네' },
    { type: 'text', text: '반세기를 빚어낸 한수원의 땀방울' },
    { type: 'text', text: '세계가 놀란 기술, 이 땅에 피어나리!' },
    { type: 'blank', text: '' },
    { type: 'section', text: '[후렴]' },
    { type: 'text', text: '오, APR! 찬란한 코리아의 빛이여' },
    { type: 'text', text: '두코바니의 내일을 환하게 비추리' },
    { type: 'text', text: '가장 안전하고 굳건한 우리의 약속' },
    { type: 'text', text: '체코와 함께 그리는 위대한 미래!' },
    { type: 'blank', text: '' },
    { type: 'section', text: '[2절]' },
    { type: 'text', text: '거친 파도 헤치며 돛을 올리는 전재현 처장!' },
    { type: 'text', text: '흔들림 없는 지혜로 승리의 길을 열고' },
    { type: 'text', text: '뜨거운 열정으로 현장을 누비는 전태이 부장!' },
    { type: 'text', text: '압도적인 기술력을 온 유럽에 알리네' },
    { type: 'blank', text: '' },
    { type: 'text', text: '그리고 여기, 우릴 위해 태어난 체코슬로 차장! (헤이!)' },
    { type: 'text', text: '이름부터 완벽한 우리의 마스코트' },
    { type: 'text', text: '한국과 체코의 마음을 하나로 엮어주며' },
    { type: 'text', text: '밤낮없이 달려가는 찬란한 팀 코리아!' },
    { type: 'blank', text: '' },
    { type: 'section', text: '[후렴]' },
    { type: 'text', text: '오, 한수원! 멈추지 않는 코리아의 힘이여' },
    { type: 'text', text: '두코바니의 내일을 환하게 비추리' },
    { type: 'text', text: '가장 안전하고 굳건한 우리의 약속' },
    { type: 'text', text: '체코와 함께 부르는 희망의 노래!' },
    { type: 'blank', text: '' },
    { type: 'section', text: '[아웃트로 - 다 함께 발을 구르며 경쾌하게 마무리]' },
    { type: 'text', text: '다 함께 잔을 높이 들고, 나 즈드라비(Na zdraví)!' },
    { type: 'text', text: '성공을 향해 나아가는 체코원전사업처' },
    { type: 'text', text: '우리의 뜨거운 심장이 새로운 역사가 되리라!' },
    { type: 'text', text: '나 즈드라비! 팀 코리아!' },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row bg-[#111111] text-[#f8f7f4] rounded-2xl overflow-hidden border-2 border-khnp-ink shadow-2xl mb-24">
      <audio
        ref={audioRef}
        src="/bgm (2).mp3"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Left Panel - Player */}
      <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col items-center justify-center relative">
        {/* Record Player Visual */}
        <div className="relative w-64 h-64 mb-10 mt-4">
          {/* Vinyl Record */}
          <div 
            className="w-full h-full rounded-full bg-[#1a1a1a] border-[8px] border-[#222] shadow-[0_0_30px_rgba(0,0,0,0.8)] flex items-center justify-center relative z-10 overflow-hidden"
            style={{ 
              animation: 'spin 4s linear infinite',
              animationPlayState: isPlaying ? 'running' : 'paused'
            }}
          >
            {/* Grooves */}
            <div className="absolute inset-4 rounded-full border border-white/5"></div>
            <div className="absolute inset-8 rounded-full border border-white/5"></div>
            <div className="absolute inset-12 rounded-full border border-white/5"></div>
            <div className="absolute inset-16 rounded-full border border-white/5"></div>
            <div className="absolute inset-20 rounded-full border border-white/5"></div>
            
            {/* Reflection Highlights */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-white/5 rotate-45"></div>
            <div className="absolute inset-0 bg-gradient-to-tl from-white/5 via-transparent to-white/5 rotate-45"></div>
            
            {/* Center Label */}
            <div className="w-24 h-24 rounded-full bg-khnp-accent flex items-center justify-center relative border-4 border-[#111]">
              <div className="w-3 h-3 rounded-full bg-[#111] absolute shadow-inner z-20"></div>
              <svg className="w-16 h-16 opacity-20 absolute" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
              </svg>
              <div className="font-display font-bold text-[8px] tracking-widest text-[#111] uppercase absolute top-4">Team Korea</div>
              <div className="font-display font-bold text-[8px] tracking-widest text-[#111] uppercase absolute bottom-4">Na Zdraví</div>
            </div>
          </div>
          
          {/* Tonearm */}
          <div 
            className="absolute top-2 -right-6 w-16 h-48 origin-[16px_16px] transition-transform duration-700 ease-in-out z-20"
            style={{ transform: isPlaying ? 'rotate(25deg)' : 'rotate(0deg)' }}
          >
            {/* Pivot Base */}
            <div className="w-10 h-10 rounded-full bg-[#2a2a2a] border-4 border-[#1a1a1a] absolute top-0 left-0 shadow-xl flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-[#444] border border-[#222]"></div>
            </div>
            {/* Arm */}
            <div className="w-2.5 h-36 bg-gradient-to-r from-[#aaa] via-[#ddd] to-[#999] absolute top-8 left-4 rounded-full shadow-[2px_4px_10px_rgba(0,0,0,0.5)]"></div>
            {/* Head-shell / Stylus */}
            <div className="w-5 h-10 bg-[#1a1a1a] border border-[#333] absolute bottom-2 left-2 rounded-sm shadow-xl transform -rotate-[20deg] flex flex-col justify-end p-1">
              <div className="w-full h-1 bg-red-500/50 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Track Info */}
        <div className="text-center w-full mb-8">
          <h4 className="text-khnp-accent text-xs font-bold tracking-widest mb-3 uppercase">Official Campaign Song</h4>
          <h2 className="text-3xl font-bold mb-2 tracking-tight">보헤미아의 맑은 빛</h2>
          <p className="text-white/50 text-sm font-medium">체코 전통 포크 스타일 • 체코원전사업처</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-sm mb-8">
          <div className="relative w-full h-1.5 bg-white/20 rounded-full mb-3 cursor-pointer group">
            <div 
              className="absolute top-0 left-0 h-full bg-khnp-accent rounded-full transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3.5 h-3.5 bg-khnp-accent rounded-full opacity-0 group-hover:opacity-100 shadow-sm transition-opacity"></div>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={progress || 0}
              onChange={handleProgressChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-white/50">
            <span>{currentTime}</span>
            <span>{duration}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-8">
          <button onClick={() => skip(-10)} className="text-white/40 hover:text-white transition-colors">
            <SkipBack className="w-6 h-6" />
          </button>
          <button 
            onClick={togglePlay}
            className="w-16 h-16 bg-white text-[#111] rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current ml-1.5" />
            )}
          </button>
          <button onClick={() => skip(10)} className="text-white/40 hover:text-white transition-colors">
            <SkipForward className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Right Panel - Lyrics */}
      <div className="w-full md:w-1/2 border-t md:border-t-0 md:border-l border-white/10 bg-[#161616] flex flex-col h-[500px] md:h-[650px]">
        <div className="p-8 pb-4 border-b border-white/5 bg-[#161616] z-10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-1 h-4 bg-khnp-accent"></div>
            <h3 className="font-bold tracking-widest text-sm text-white/80 uppercase font-mono">Lyrics</h3>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto px-8 pb-12 pt-6 custom-scrollbar">
          <div className="space-y-1">
            {lyrics.map((line, idx) => (
              <div key={idx}>
                {line.type === 'blank' ? (
                  <div className="h-6"></div>
                ) : line.type === 'section' ? (
                  <div className="text-khnp-accent text-[11px] font-bold tracking-widest mt-8 mb-3 uppercase opacity-90">{line.text}</div>
                ) : (
                  <div className="text-white/90 text-lg md:text-[19px] font-medium leading-relaxed tracking-tight py-0.5">{line.text}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
