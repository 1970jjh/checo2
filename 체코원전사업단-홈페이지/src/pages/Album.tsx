import { useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Album() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const photos = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1541888069557-07851e5088eb?auto=format&fit=crop&q=80&w=2070',
      title: '두코바니 원전 부지 현장 답사',
      date: '2023.05.12',
      location: '체코 두코바니',
      category: '현장 투어'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1577415124269-fc1140a69e91?auto=format&fit=crop&q=80&w=2070',
      title: '한-체코 원자력 협력 워크숍',
      date: '2023.09.20',
      location: '체코 프라하',
      category: '워크숍 & 행사'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2070',
      title: '팀 코리아 전략 회의',
      date: '2023.11.05',
      location: '한수원 본사',
      category: '워크숍 & 행사'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=2070',
      title: '체코 기자단 원전 시설 투어',
      date: '2024.03.15',
      location: '새울 본부',
      category: '현장 투어'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=2071',
      title: '체코 현지 파트너십 구축 간담회',
      date: '2024.05.22',
      location: '체코 프라하',
      category: '워크숍 & 행사'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1557425955-df376b5903c8?auto=format&fit=crop&q=80&w=2070',
      title: '우선협상대상자 선정 기념식',
      date: '2024.07.18',
      location: '한수원 본사',
      category: '역사적 순간들'
    }
  ];

  return (
    <main className="flex-1 p-8 md:p-16 flex flex-col md:flex-row gap-8 md:gap-16">
      <div className="md:w-72 shrink-0">
        <h1 className="font-display text-5xl md:text-[5rem] font-bold leading-[0.9] tracking-tighter mb-4 break-keep text-khnp-ink">
          우리<br/>사업단<br/>앨범방
        </h1>
        <p className="font-sans text-khnp-ink/80 leading-relaxed font-medium text-lg">
          발로 뛰는 현장의 기록<br/>2023-2024
        </p>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {photos.map((photo, index) => (
          <div 
            key={photo.id}
            className="border border-khnp-ink p-6 flex flex-col gap-4 bg-khnp-bg hover:bg-khnp-ink/5 transition-colors cursor-pointer group"
            onClick={() => setSelectedImage(index)}
          >
            <div className="h-48 overflow-hidden border border-khnp-ink">
              <img 
                src={photo.url} 
                alt={photo.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <h3 className="font-display font-bold text-[1.1rem] leading-[1.2] text-khnp-ink">
              {photo.title}
            </h3>
            <div className="font-mono text-[0.65rem] uppercase opacity-60 tracking-wider text-khnp-ink">
              {photo.date} / {photo.location}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-khnp-bg/95 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-khnp-ink hover:text-khnp-accent transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={photos[selectedImage].url} 
                alt={photos[selectedImage].title} 
                className="max-h-[70vh] w-auto object-contain border-2 border-khnp-ink"
              />
              <div className="mt-6 text-left w-full border-t-2 border-khnp-ink pt-4">
                <h3 className="font-display text-2xl font-bold text-khnp-ink mb-2">{photos[selectedImage].title}</h3>
                <div className="font-mono text-sm uppercase opacity-60 tracking-wider text-khnp-ink">
                  {photos[selectedImage].date} / {photos[selectedImage].location}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
