import React, { useState, useEffect } from 'react';
import * as math from 'mathjs';
import { 
  Delete, 
  RotateCcw, 
  Divide, 
  X, 
  Minus, 
  Plus, 
  Equal, 
  ChevronRight,
  History,
  Info
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface CalculatorProps {
  onExpressionChange: (expr: string) => void;
  onResultChange: (res: string) => void;
}

export const Calculator: React.FC<CalculatorProps> = ({ onExpressionChange, onResultChange }) => {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [history, setHistory] = useState<{ expr: string; res: string }[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    onExpressionChange(expression);
  }, [expression, onExpressionChange]);

  const handleNumber = (num: string) => {
    if (display === '0' || display === 'Error') {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
    setExpression(expression + num);
  };

  const handleOperator = (op: string) => {
    if (display === 'Error') return;
    setExpression(expression + ' ' + op + ' ');
    setDisplay('0');
  };

  const handleFunction = (fn: string) => {
    if (display === 'Error') return;
    setExpression(expression + fn + '(');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      const result = math.evaluate(expression);
      const formattedResult = Number.isInteger(result) ? result.toString() : result.toFixed(8).replace(/\.?0+$/, "");
      setDisplay(formattedResult);
      setHistory(prev => [{ expr: expression, res: formattedResult }, ...prev].slice(0, 10));
      onResultChange(formattedResult);
      setExpression(formattedResult);
    } catch (error) {
      setDisplay('Error');
      console.error('Calc Error:', error);
    }
  };

  const clear = () => {
    setDisplay('0');
    setExpression('');
  };

  const backspace = () => {
    if (expression.length > 0) {
      const newExpr = expression.trimEnd();
      setExpression(newExpr.slice(0, -1));
      setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
    }
  };

  const buttons = [
    { label: 'sin', action: () => handleFunction('sin'), type: 'func' },
    { label: 'cos', action: () => handleFunction('cos'), type: 'func' },
    { label: 'tan', action: () => handleFunction('tan'), type: 'func' },
    { label: 'deg', action: () => handleOperator('deg'), type: 'func' },
    
    { label: 'log', action: () => handleFunction('log'), type: 'func' },
    { label: 'ln', action: () => handleFunction('log'), type: 'func' },
    { label: '√', action: () => handleFunction('sqrt'), type: 'func' },
    { label: '^', action: () => handleOperator('^'), type: 'func' },

    { label: '(', action: () => handleNumber('('), type: 'op' },
    { label: ')', action: () => handleNumber(')'), type: 'op' },
    { label: 'π', action: () => handleNumber('pi'), type: 'op' },
    { label: 'e', action: () => handleNumber('e'), type: 'op' },

    { label: '7', action: () => handleNumber('7'), type: 'num' },
    { label: '8', action: () => handleNumber('8'), type: 'num' },
    { label: '9', action: () => handleNumber('9'), type: 'num' },
    { label: '÷', action: () => handleOperator('/'), type: 'op', icon: <Divide className="w-5 h-5" /> },

    { label: '4', action: () => handleNumber('4'), type: 'num' },
    { label: '5', action: () => handleNumber('5'), type: 'num' },
    { label: '6', action: () => handleNumber('6'), type: 'num' },
    { label: '×', action: () => handleOperator('*'), type: 'op', icon: <X className="w-5 h-5" /> },

    { label: '1', action: () => handleNumber('1'), type: 'num' },
    { label: '2', action: () => handleNumber('2'), type: 'num' },
    { label: '3', action: () => handleNumber('3'), type: 'num' },
    { label: '-', action: () => handleOperator('-'), type: 'op', icon: <Minus className="w-5 h-5" /> },

    { label: '0', action: () => handleNumber('0'), type: 'num' },
    { label: '.', action: () => handleNumber('.'), type: 'num' },
    { label: '=', action: calculate, type: 'equal', icon: <Equal className="w-5 h-5" /> },
    { label: '+', action: () => handleOperator('+'), type: 'op', icon: <Plus className="w-5 h-5" /> },
  ];

  return (
    <div className="flex flex-col h-full bg-[#151619] text-white p-6">
      {/* Display Area */}
      <div className="flex-1 flex flex-col justify-end mb-8">
        <div className="flex justify-between items-center mb-2">
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/40 hover:text-white"
          >
            <History className="w-5 h-5" />
          </button>
          <div className="text-right text-white/40 text-sm font-mono truncate max-w-[80%]">
            {expression || '0'}
          </div>
        </div>
        <div className="text-right text-6xl font-light tracking-tighter overflow-hidden whitespace-nowrap">
          {display}
        </div>
      </div>

      {/* History Overlay */}
      {showHistory && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute inset-x-6 top-24 bottom-64 bg-[#1a1b1e] border border-white/10 rounded-2xl z-10 p-4 overflow-y-auto shadow-2xl"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/40">History</h3>
            <button onClick={() => setShowHistory(false)} className="text-white/40 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {history.length === 0 ? (
              <p className="text-white/20 text-sm italic">No history yet</p>
            ) : (
              history.map((h, i) => (
                <div key={i} className="border-b border-white/5 pb-2">
                  <div className="text-xs text-white/40 mb-1">{h.expr}</div>
                  <div className="text-lg font-medium text-emerald-400">= {h.res}</div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      )}

      {/* Controls */}
      <div className="grid grid-cols-4 gap-3">
        <button 
          onClick={clear}
          className="col-span-2 h-14 rounded-2xl bg-red-500/10 text-red-500 font-semibold hover:bg-red-500/20 transition-all flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" /> AC
        </button>
        <button 
          onClick={backspace}
          className="col-span-2 h-14 rounded-2xl bg-white/5 text-white/60 font-semibold hover:bg-white/10 transition-all flex items-center justify-center gap-2"
        >
          <Delete className="w-4 h-4" /> DEL
        </button>

        {buttons.map((btn, i) => (
          <button
            key={i}
            onClick={btn.action}
            className={cn(
              "h-14 rounded-2xl flex items-center justify-center text-lg font-medium transition-all active:scale-95",
              btn.type === 'num' && "bg-white/5 hover:bg-white/10 text-white",
              btn.type === 'op' && "bg-white/10 hover:bg-white/20 text-emerald-400",
              btn.type === 'func' && "bg-white/5 hover:bg-white/10 text-emerald-400/70 text-sm",
              btn.type === 'equal' && "bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-500/20"
            )}
          >
            {btn.icon || btn.label}
          </button>
        ))}
      </div>
    </div>
  );
};
