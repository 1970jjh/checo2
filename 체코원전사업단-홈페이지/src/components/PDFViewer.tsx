import { useState, useEffect, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function PDFViewer({ file }: { file: string }) {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [containerWidth, setContainerWidth] = useState<number>(800);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      if (entries[0]) {
        setContainerWidth(entries[0].contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setPageNumber(1);
  }

  useEffect(() => {
    if (numPages > 1) {
      const interval = setInterval(() => {
        setPageNumber((prev) => (prev >= numPages ? 1 : prev + 1));
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [numPages]);

  const prevPage = () => setPageNumber((prev) => (prev > 1 ? prev - 1 : prev));
  const nextPage = () => setPageNumber((prev) => (prev < numPages ? prev + 1 : prev));

  return (
    <div 
      ref={containerRef}
      className="relative border-2 border-khnp-ink bg-khnp-bg w-full flex items-center justify-center overflow-hidden group min-h-[400px]"
    >
      <Document
        file={file}
        onLoadSuccess={onDocumentLoadSuccess}
        className="w-full flex justify-center items-center"
        loading={<div className="font-mono text-sm text-khnp-ink/60">Loading PDF...</div>}
        error={<div className="font-mono text-sm text-red-500">Failed to load PDF</div>}
      >
         <Page 
           pageNumber={pageNumber} 
           renderTextLayer={false} 
           renderAnnotationLayer={false} 
           width={containerWidth} 
           className="border-none"
         />
      </Document>
      
      {numPages > 1 && (
        <>
          <button 
            onClick={prevPage} 
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 border-2 border-khnp-ink bg-khnp-bg hover:bg-khnp-ink hover:text-khnp-bg transition-colors opacity-0 group-hover:opacity-100 disabled:opacity-0"
            disabled={pageNumber <= 1}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={nextPage} 
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 border-2 border-khnp-ink bg-khnp-bg hover:bg-khnp-ink hover:text-khnp-bg transition-colors opacity-0 group-hover:opacity-100 disabled:opacity-0"
            disabled={pageNumber >= numPages}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-khnp-ink text-khnp-bg px-4 py-2 font-mono text-sm font-bold tracking-widest">
            {pageNumber} / {numPages}
          </div>
        </>
      )}
    </div>
  );
}
