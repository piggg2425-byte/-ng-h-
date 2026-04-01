import React from 'react';
import { 
  LayoutDashboard, 
  Network, 
  MessageCircle, 
  ShieldAlert, 
  Layers, 
  TrendingUp,
  BookOpen,
  GraduationCap
} from 'lucide-react';
import { useAppStore, Module } from './store/useAppStore';
import { ChatInterface } from './components/ChatInterface';
import { KnowledgeGraph } from './components/KnowledgeGraph';
import { Flashcards } from './components/Flashcards';
import { Simulator } from './components/Simulator';
import { StudyNotes } from './components/StudyNotes';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const NavItem = ({ 
  id, 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  id: Module, 
  icon: any, 
  label: string, 
  active: boolean, 
  onClick: () => void 
}) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group w-full",
      active 
        ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
        : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
    )}
  >
    <Icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", active ? "text-white" : "text-slate-400")} />
    <span className="font-medium text-sm">{label}</span>
    {active && (
      <motion.div 
        layoutId="active-pill" 
        className="ml-auto w-1.5 h-1.5 rounded-full bg-white" 
      />
    )}
  </button>
);

export default function App() {
  const { activeModule, setActiveModule, knowledgeHeatmap } = useAppStore();

  const renderModule = () => {
    switch (activeModule) {
      case 'chat': return <ChatInterface mode="chat" />;
      case 'debate': return <ChatInterface mode="debate" />;
      case 'graph': return <KnowledgeGraph />;
      case 'flashcards': return <Flashcards />;
      case 'simulator': return <Simulator />;
      case 'notes': return <StudyNotes />;
      default: return <ChatInterface />;
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col p-6 gap-8 shrink-0">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
            <GraduationCap className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">ML AI Tutor</h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Political Economy</p>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-2">Học tập</div>
          <NavItem id="notes" icon={BookOpen} label="Ôn tập Trọng tâm" active={activeModule === 'notes'} onClick={() => setActiveModule('notes')} />
          <NavItem id="chat" icon={MessageCircle} label="AI Explainer" active={activeModule === 'chat'} onClick={() => setActiveModule('chat')} />
          <NavItem id="graph" icon={Network} label="Sơ đồ Kiến thức" active={activeModule === 'graph'} onClick={() => setActiveModule('graph')} />
          <NavItem id="flashcards" icon={Layers} label="Flashcards" active={activeModule === 'flashcards'} onClick={() => setActiveModule('flashcards')} />
          
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mt-6 mb-2">Thử thách</div>
          <NavItem id="debate" icon={ShieldAlert} label="Tranh biện AI" active={activeModule === 'debate'} onClick={() => setActiveModule('debate')} />
          <NavItem id="simulator" icon={TrendingUp} label="Mô phỏng Kinh tế" active={activeModule === 'simulator'} onClick={() => setActiveModule('simulator')} />
        </nav>

        {/* Knowledge Heatmap */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Tiến độ học tập</h4>
            <LayoutDashboard className="w-3 h-3 text-slate-400" />
          </div>
          <div className="space-y-2">
            {Object.entries(knowledgeHeatmap).map(([chapter, score]) => (
              <div key={chapter} className="space-y-1">
                <div className="flex justify-between text-[10px] font-medium text-slate-600">
                  <span>{chapter}</span>
                  <span>{score}%</span>
                </div>
                <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    className={cn(
                      "h-full rounded-full",
                      score > 70 ? "bg-green-500" : score > 30 ? "bg-blue-500" : "bg-slate-400"
                    )}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-2">
          <button className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors">
            <BookOpen className="w-4 h-4" />
            <span>Tài liệu giáo trình PDF</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 z-20">
          <div className="flex items-center gap-4">
            <div className="h-8 w-[1px] bg-slate-200" />
            <h2 className="text-sm font-semibold text-slate-600">
              {activeModule === 'notes' && 'Kiến thức trọng tâm ôn thi trắc nghiệm'}
              {activeModule === 'chat' && 'Giải thích khái niệm & Q&A'}
              {activeModule === 'graph' && 'Trực quan hóa hệ thống lý thuyết'}
              {activeModule === 'flashcards' && 'Ôn tập ngắt quãng (Spaced Repetition)'}
              {activeModule === 'debate' && 'Phản biện cùng Triết gia AI'}
              {activeModule === 'simulator' && 'Vận dụng quy luật vào thực tiễn'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500">
                  U{i}
                </div>
              ))}
            </div>
            <button className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-100 transition-colors">
              Chia sẻ tiến độ
            </button>
          </div>
        </header>

        {/* Module Content */}
        <div className="flex-1 p-8 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.02, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {renderModule()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-400/5 rounded-full blur-[120px] pointer-events-none" />
      </main>
    </div>
  );
}
