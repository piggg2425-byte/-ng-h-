import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, TrendingUp, AlertCircle, RefreshCcw, CheckCircle2, Sparkles } from 'lucide-react';
import { generateContent, SYSTEM_PROMPTS } from '@/src/lib/gemini';
import ReactMarkdown from 'react-markdown';
import { cn } from '@/src/lib/utils';

interface Scenario {
  title: string;
  description: string;
  options: string[];
}

const initialScenario: Scenario = {
  title: "Khủng hoảng Thừa",
  description: "Thị trường đang tràn ngập hàng hóa nhưng sức mua của người dân giảm mạnh do thất nghiệp tăng cao. Theo lý thuyết Mác-Lênin, đây là biểu hiện của mâu thuẫn cơ bản trong CNTB. Bạn sẽ làm gì?",
  options: [
    "Tiếp tục mở rộng sản xuất để giảm giá thành",
    "Cắt giảm nhân sự và thu hẹp quy mô",
    "Tiêu hủy hàng hóa để giữ giá",
    "Đầu tư vào công nghệ mới để thay đổi mặt hàng"
  ]
};

export function Simulator() {
  const [scenario, setScenario] = useState<Scenario>(initialScenario);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleOptionSelect = async (index: number) => {
    setSelectedOption(index);
    setIsLoading(true);
    
    const prompt = `Tình huống: ${scenario.description}. Người dùng chọn phương án: ${scenario.options[index]}. Hãy phân tích kết quả dựa trên lý thuyết Kinh tế Chính trị Mác-Lênin. Giải thích tại sao đúng hoặc sai về mặt bản chất kinh tế.`;
    
    try {
      const result = await generateContent(prompt, SYSTEM_PROMPTS.SIMULATOR);
      setAnalysis(result || "Không có phân tích.");
    } catch (error) {
      setAnalysis("Lỗi khi phân tích tình huống.");
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setSelectedOption(null);
    setAnalysis(null);
  };

  return (
    <div className="h-full flex flex-col p-6 gap-6 overflow-y-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Mô phỏng Kinh tế</h2>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Economy Simulator v1.0</p>
          </div>
        </div>
        <button onClick={reset} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <RefreshCcw className="w-5 h-5 text-slate-400" />
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="w-5 h-5 text-orange-500" />
          <h3 className="font-bold text-slate-700">{scenario.title}</h3>
        </div>
        <p className="text-slate-600 leading-relaxed mb-6">{scenario.description}</p>

        <div className="grid gap-3">
          {scenario.options.map((option, i) => (
            <button
              key={i}
              disabled={selectedOption !== null}
              onClick={() => handleOptionSelect(i)}
              className={cn(
                "w-full p-4 text-left rounded-xl border-2 transition-all flex items-center justify-between group",
                selectedOption === i 
                  ? "border-blue-600 bg-blue-50 text-blue-700" 
                  : "border-slate-100 bg-slate-50 hover:border-slate-200 text-slate-600"
              )}
            >
              <span className="text-sm font-medium">{option}</span>
              {selectedOption === i ? <CheckCircle2 className="w-5 h-5" /> : <Play className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center p-12"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin" />
              <p className="text-sm font-medium text-slate-500">AI đang phân tích hệ quả kinh tế...</p>
            </div>
          </motion.div>
        )}

        {analysis && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900 text-slate-100 rounded-2xl p-6 shadow-xl border border-slate-800"
          >
            <div className="flex items-center gap-2 mb-4 text-blue-400">
              <Sparkles className="w-5 h-5" />
              <h4 className="font-bold uppercase text-xs tracking-widest">Phân tích từ AI</h4>
            </div>
            <div className="prose prose-invert prose-sm max-w-none">
              <ReactMarkdown>{analysis}</ReactMarkdown>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
