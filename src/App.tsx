import React, { useState } from 'react';
import { Calculator } from './components/Calculator';
import { AIAssistant } from './components/AIAssistant';
import { motion } from 'motion/react';
import { Sparkles, Calculator as CalcIcon, MessageSquare } from 'lucide-react';

export default function App() {
  const [currentExpression, setCurrentExpression] = useState('');
  const [lastResult, setLastResult] = useState('');

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 md:p-8 font-sans">
      <div className="w-full max-w-5xl h-[800px] bg-[#151619] rounded-[32px] border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Calculator */}
        <div className="flex-1 relative border-r border-white/10">
          <div className="absolute top-6 left-6 flex items-center gap-2 z-20">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
              <CalcIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Scientific Pro</span>
          </div>
          <Calculator 
            onExpressionChange={setCurrentExpression}
            onResultChange={setLastResult}
          />
        </div>

        {/* Right Side: AI Assistant */}
        <div className="w-full md:w-[380px] h-[400px] md:h-full">
          <AIAssistant 
            currentExpression={currentExpression}
            lastResult={lastResult}
          />
        </div>
      </div>

      {/* Background Decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}
