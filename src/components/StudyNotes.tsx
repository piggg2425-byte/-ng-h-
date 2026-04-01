import React, { useState } from 'react';
import { STUDY_NOTES, StudyNote } from '@/src/constants/studyNotes';
import { Book, ChevronRight, Info, Lightbulb, FunctionSquare, Target } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function StudyNotes() {
  const [selectedChapter, setSelectedChapter] = useState<StudyNote>(STUDY_NOTES[0]);

  return (
    <div className="flex h-full gap-6 overflow-hidden">
      {/* Chapter List */}
      <div className="w-1/3 flex flex-col gap-3 overflow-y-auto pr-2">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">Danh sách chương</h3>
        {STUDY_NOTES.map((note) => (
          <button
            key={note.chapter}
            onClick={() => setSelectedChapter(note)}
            className={cn(
              "flex flex-col gap-1 p-4 rounded-2xl text-left transition-all border-2",
              selectedChapter.chapter === note.chapter
                ? "bg-white border-blue-600 shadow-md"
                : "bg-slate-50 border-transparent hover:bg-white hover:border-slate-200"
            )}
          >
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{note.chapter}</span>
            <span className="text-sm font-bold text-slate-800 line-clamp-1">{note.title}</span>
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-y-auto p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedChapter.chapter}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">
                <Book className="w-3 h-3" />
                Kiến thức trọng tâm
              </div>
              <h2 className="text-3xl font-bold text-slate-900">{selectedChapter.title}</h2>
              <p className="text-slate-500 leading-relaxed">{selectedChapter.content}</p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {/* Key Points */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 text-slate-800 font-bold">
                  <Target className="w-5 h-5 text-blue-500" />
                  <h4>Các luận điểm cần nhớ</h4>
                </div>
                <div className="grid gap-3">
                  {selectedChapter.keyPoints.map((point, i) => (
                    <div key={i} className="flex gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{point}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Formulas */}
              {selectedChapter.formulas && (
                <section className="space-y-4">
                  <div className="flex items-center gap-2 text-slate-800 font-bold">
                    <FunctionSquare className="w-5 h-5 text-purple-500" />
                    <h4>Công thức & Định nghĩa</h4>
                  </div>
                  <div className="p-6 bg-purple-50 rounded-2xl border border-purple-100 font-mono text-sm text-purple-900 space-y-2">
                    {selectedChapter.formulas.map((f, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <ChevronRight className="w-3 h-3 text-purple-400" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Exam Tips */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 text-slate-800 font-bold">
                  <Lightbulb className="w-5 h-5 text-orange-500" />
                  <h4>Mẹo thi trắc nghiệm (Tránh bẫy)</h4>
                </div>
                <div className="grid gap-3">
                  {selectedChapter.examTips.map((tip, i) => (
                    <div key={i} className="flex gap-3 p-4 bg-orange-50 rounded-xl border border-orange-100">
                      <Info className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                      <p className="text-sm text-orange-800 italic">{tip}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
