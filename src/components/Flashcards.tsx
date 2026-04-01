import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCw, Check, X, Brain } from 'lucide-react';

interface Flashcard {
  id: number;
  front: string;
  back: string;
  category: string;
}

const initialCards: Flashcard[] = [
  { id: 1, category: 'Hàng hóa', front: 'Hàng hóa là gì?', back: 'Hàng hóa là sản phẩm của lao động, có thể thỏa mãn nhu cầu nào đó của con người thông qua trao đổi, mua bán.' },
  { id: 2, category: 'Giá trị', front: 'Hai thuộc tính của hàng hóa?', back: 'Giá trị sử dụng và Giá trị.' },
  { id: 3, category: 'Giá trị thặng dư', front: 'Công thức chung của tư bản?', back: 'T - H - T\'' },
  { id: 4, category: 'Địa tô', front: 'Địa tô chênh lệch I là gì?', back: 'Là địa tô thu được trên những ruộng đất có điều kiện tự nhiên thuận lợi (độ phì nhiêu tốt, vị trí gần thị trường).' },
];

export function Flashcards() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [direction, setDirection] = useState(0);

  const card = initialCards[currentIndex];

  const handleNext = (isCorrect: boolean) => {
    setDirection(isCorrect ? 1 : -1);
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % initialCards.length);
      setDirection(0);
    }, 200);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full gap-8 p-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider">
          <Brain className="w-3 h-3" />
          Spaced Repetition
        </div>
        <h2 className="text-2xl font-serif italic text-slate-800">Thẻ Ghi Nhớ Thông Minh</h2>
        <p className="text-slate-500 text-sm">Học tập hiệu quả với thuật toán lặp lại ngắt quãng</p>
      </div>

      <div className="relative w-full max-w-md aspect-[4/3] perspective-1000">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ x: direction * 100, opacity: 0, rotateY: isFlipped ? 180 : 0 }}
            animate={{ x: 0, opacity: 1, rotateY: isFlipped ? 180 : 0 }}
            exit={{ x: -direction * 100, opacity: 0 }}
            transition={{ duration: 0.4, type: 'spring', stiffness: 260, damping: 20 }}
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full h-full cursor-pointer preserve-3d relative"
          >
            {/* Front */}
            <div className="absolute inset-0 backface-hidden bg-white border-2 border-slate-200 rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 text-center">
              <span className="absolute top-6 left-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{card.category}</span>
              <h3 className="text-xl font-medium text-slate-800 leading-relaxed">{card.front}</h3>
              <div className="absolute bottom-6 text-slate-400 flex items-center gap-2 text-xs">
                <RotateCw className="w-3 h-3" /> Chạm để lật
              </div>
            </div>

            {/* Back */}
            <div className="absolute inset-0 backface-hidden bg-blue-600 border-2 border-blue-700 rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 text-center rotate-y-180">
              <h3 className="text-lg text-white leading-relaxed">{card.back}</h3>
              <div className="absolute bottom-6 text-blue-200 flex items-center gap-2 text-xs">
                <RotateCw className="w-3 h-3" /> Chạm để quay lại
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => handleNext(false)}
          className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors shadow-sm font-medium"
        >
          <X className="w-5 h-5 text-red-500" /> Chưa thuộc
        </button>
        <button
          onClick={() => handleNext(true)}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 font-medium"
        >
          <Check className="w-5 h-5" /> Đã thuộc
        </button>
      </div>

      <div className="w-full max-w-xs bg-slate-200 h-1.5 rounded-full overflow-hidden">
        <div 
          className="bg-blue-600 h-full transition-all duration-500" 
          style={{ width: `${((currentIndex + 1) / initialCards.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
