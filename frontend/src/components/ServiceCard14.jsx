import React, { useState } from 'react';
import { BookOpen, Bookmark, Library, ArrowRight, Quote } from 'lucide-react';

const ServiceCard14 = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const pages = [
    { title: 'فئات متعددة', content: 'مالية، العاب، تسوق' },
    { title: 'توافق عالمي', content: 'منصات، تطبيقات، مواقع' },
    { title: 'باقات متنوعة', content: 'خيارات مرنة للجميع' }
  ];

  return (
    <>
      <style jsx>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
      <div className="relative w-80 h-96 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl overflow-hidden shadow-xl border-2 border-amber-200">
      {/* Book spine */}
      <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-b from-amber-600 to-orange-700 flex flex-col items-center justify-center gap-2">
        <div className="w-2 h-1 bg-amber-200 rounded-full"></div>
        <div className="w-2 h-1 bg-amber-200 rounded-full"></div>
        <div className="w-2 h-1 bg-amber-200 rounded-full"></div>
      </div>

      {/* Book pages texture */}
      <div className="absolute inset-0 ml-4 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 312 384">
          {Array.from({ length: 20 }).map((_, i) => (
            <line 
              key={i} 
              x1="0" 
              y1={20 + i * 18} 
              x2="312" 
              y2={20 + i * 18} 
              stroke="currentColor" 
              strokeWidth="1" 
              className="text-amber-300"
            />
          ))}
        </svg>
      </div>

      {/* Bookmark ribbon */}
      <div className="absolute top-1 right-14 w-3 h-14 bg-gradient-to-b from-red-500 to-red-600 shadow-lg" style={{animation: 'blink 1s step-end infinite'}}>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-4 border-l-transparent border-r-transparent border-t-red-600"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 pl-8 pr-8">
        {/* Book header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <BookOpen className="w-6 h-6 text-amber-700" />
            <h3 className="text-xl font-bold text-amber-900">بطائق الكترونية</h3>
          </div>
          <div className="h-px bg-amber-300"></div>
        </div>

        {/* Page content */}
        <div className="relative bg-white/80 rounded-xl p-6 shadow-inner border border-amber-200 min-h-48">
          {/* Page number */}
          <div className="absolute top-2 right-3 text-xs text-amber-600 font-mono">
            {String(currentPage + 1).padStart(2, '0')}
          </div>

          {/* Quote marks */}
          <Quote className="w-6 h-6 text-amber-400 mb-3" />
          
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-slate-800 mb-2">
              {pages[currentPage].title}
            </h4>
            <p className="text-slate-700 leading-relaxed">
              {pages[currentPage].content}
            </p>
            
            {/* Decorative line */}
            <div className="flex items-center gap-2 mt-4">
              <div className="flex-1 h-px bg-amber-200"></div>
              <Library className="w-4 h-4 text-amber-500" />
              <div className="flex-1 h-px bg-amber-200"></div>
            </div>
          </div>

          {/* Page turning controls */}
          <div className="absolute bottom-3 right-3 flex gap-2">
            {pages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  currentPage === index ? 'bg-amber-600' : 'bg-amber-300 hover:bg-amber-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Page navigation */}
        <div className="flex justify-between items-center mt-4">
          <button
            onClick={() => setCurrentPage((currentPage - 1 + pages.length) % pages.length)}
            className="text-amber-700 hover:text-amber-900 transition-colors duration-300"
            disabled={currentPage === 0}
          >
            ←
          </button>
          <div className="text-xs text-amber-600">
            صفحة {currentPage + 1} من {pages.length}
          </div>
          <button
            onClick={() => setCurrentPage((currentPage + 1) % pages.length)}
            className="text-amber-700 hover:text-amber-900 transition-colors duration-300"
            disabled={currentPage === pages.length - 1}
          >
            →
          </button>
        </div>
      </div>

      {/* Read more button */}
      <div className="absolute bottom-6 left-8 right-6 flex justify-center">
        <button className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-2 px-4 rounded-lg font-semibold flex items-center justify-center gap-1 hover:from-amber-700 hover:to-orange-700 transition-all duration-300 shadow-lg text-sm">
          <span>المزيد</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
    </>
  );
};

export default ServiceCard14;