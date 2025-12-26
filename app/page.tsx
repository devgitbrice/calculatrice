"use client";
import React, { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [formula, setFormula] = useState('');
  const [isFinished, setIsFinished] = useState(false);

  const handleNumber = (num: string) => {
    if (isFinished) {
      setDisplay(num);
      setIsFinished(false);
      return;
    }
    if (display.length > 10) return;
    setDisplay(prev => (prev === '0' ? num : prev + num));
  };

  const handleOperator = (op: string) => {
    setIsFinished(false);
    setFormula(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      const expression = formula + display;
      const result = Function(`"use strict"; return (${expression.replace('×', '*').replace('÷', '/')})`)();
      setDisplay(Number(result.toFixed(8)).toString());
      setFormula('');
      setIsFinished(true);
    } catch {
      setDisplay('Erreur');
    }
  };

  const clear = () => {
    setDisplay('0');
    setFormula('');
    setIsFinished(false);
  };

  return (
    <main className="flex items-center justify-center h-[100dvh] w-full bg-black overflow-hidden fixed inset-0">
      <div className="w-full max-w-md h-full flex flex-col p-6 pb-12">
        
        {/* Écran de calcul */}
        <div className="flex-grow flex flex-col justify-end items-end px-4 mb-8">
          <div className="text-zinc-500 text-xl h-8 mb-2 font-medium">
            {formula}
          </div>
          <div className="text-white text-7xl font-light tracking-tight truncate w-full text-right">
            {display}
          </div>
        </div>

        {/* Grille des boutons optimisée */}
        <div className="grid grid-cols-4 gap-3 sm:gap-4">
          {/* Ligne 1 */}
          <button onClick={clear} className="col-span-2 bg-zinc-400 text-black text-2xl font-bold rounded-full h-20 active:bg-zinc-300">
            AC
          </button>
          <CalcButton label="÷" onClick={() => handleOperator('/')} variant="accent" />
          <CalcButton label="×" onClick={() => handleOperator('*')} variant="accent" />

          {/* Lignes de chiffres */}
          {[7, 8, 9].map(n => <CalcButton key={n} label={String(n)} onClick={() => handleNumber(String(n))} />)}
          <CalcButton label="-" onClick={() => handleOperator('-')} variant="accent" />

          {[4, 5, 6].map(n => <CalcButton key={n} label={String(n)} onClick={() => handleNumber(String(n))} />)}
          <CalcButton label="+" onClick={() => handleOperator('+')} variant="accent" />

          {[1, 2, 3].map(n => <CalcButton key={n} label={String(n)} onClick={() => handleNumber(String(n))} />)}
          <button onClick={calculate} className="bg-orange-500 text-white text-3xl font-bold rounded-full h-20 active:bg-orange-400">
            =
          </button>

          {/* Dernière ligne */}
          <button onClick={() => handleNumber('0')} className="col-span-2 bg-zinc-800 text-white text-3xl font-medium rounded-full h-20 text-left px-8 active:bg-zinc-700">
            0
          </button>
          <CalcButton label="." onClick={() => handleNumber('.')} />
        </div>
      </div>
    </main>
  );
}

function CalcButton({ label, onClick, variant = 'default' }: any) {
  const styles = {
    default: "bg-zinc-800 text-white active:bg-zinc-700",
    accent: "bg-orange-500 text-white active:bg-orange-400",
  };

  return (
    <button
      onClick={onClick}
      className={`${styles[variant as keyof typeof styles]} text-3xl font-medium rounded-full h-20 w-full flex items-center justify-center transition-colors`}
    >
      {label}
    </button>
  );
}