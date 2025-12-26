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
    if (display.length > 12) return; // Évite les débordements sur petit écran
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
      // Nettoyage basique pour la sécurité
      const result = Function(`"use strict"; return (${expression})`)();
      const formattedResult = Number(result.toFixed(8)).toString();
      
      setDisplay(formattedResult);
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
    // min-h-[100dvh] assure une hauteur parfaite sur les navigateurs mobiles (iOS/Android)
    <main className="flex items-center justify-center min-h-[100dvh] bg-black sm:bg-zinc-100 p-0 sm:p-4">
      <div className="w-full h-[100dvh] sm:h-auto sm:max-w-[380px] bg-black sm:rounded-[3rem] p-6 flex flex-col justify-between shadow-2xl">
        
        {/* Zone d'affichage : flex-grow permet de prendre l'espace restant */}
        <div className="flex flex-col justify-end items-end flex-grow mb-8 px-4">
          <div className="text-zinc-500 text-xl font-medium mb-2 h-8">
            {formula}
          </div>
          <div className="text-white text-7xl sm:text-6xl font-light tracking-tight truncate w-full text-right transition-all">
            {display}
          </div>
        </div>

        {/* Grille de boutons : S'adapte à la largeur de l'écran */}
        <div className="grid grid-cols-4 gap-4 mb-4">
          <CalcButton label="AC" onClick={clear} variant="secondary" colSpan={2} />
          <CalcButton label="÷" onClick={() => handleOperator('/')} variant="accent" />
          <CalcButton label="×" onClick={() => handleOperator('*')} variant="accent" />

          {[7, 8, 9].map(n => (
            <button key={n} onClick={() => handleNumber(n.toString())} className="bg-zinc-800 text-white text-3xl font-medium rounded-full aspect-square flex items-center justify-center active:bg-zinc-600 transition-colors">
              {n}
            </button>
          ))}
          <CalcButton label="-" onClick={() => handleOperator('-')} variant="accent" />

          {[4, 5, 6].map(n => (
            <button key={n} onClick={() => handleNumber(n.toString())} className="bg-zinc-800 text-white text-3xl font-medium rounded-full aspect-square flex items-center justify-center active:bg-zinc-600 transition-colors">
              {n}
            </button>
          ))}
          <CalcButton label="+" onClick={() => handleOperator('+')} variant="accent" />

          {[1, 2, 3].map(n => (
            <button key={n} onClick={() => handleNumber(n.toString())} className="bg-zinc-800 text-white text-3xl font-medium rounded-full aspect-square flex items-center justify-center active:bg-zinc-600 transition-colors">
              {n}
            </button>
          ))}
          <CalcButton label="=" onClick={calculate} variant="accent" rowSpan={2} />

          <button onClick={() => handleNumber('0')} className="col-span-2 bg-zinc-800 text-white text-3xl font-medium rounded-full flex items-center px-8 active:bg-zinc-600 transition-colors">
            0
          </button>
          <button onClick={() => handleNumber('.')} className="bg-zinc-800 text-white text-3xl font-medium rounded-full aspect-square flex items-center justify-center active:bg-zinc-600">
            .
          </button>
        </div>
      </div>
    </main>
  );
}

function CalcButton({ label, onClick, variant = 'default', colSpan = 1, rowSpan = 1 }: any) {
  const variants = {
    default: "bg-zinc-800 text-white active:bg-zinc-600",
    accent: "bg-orange-500 text-white active:bg-orange-400",
    secondary: "bg-zinc-400 text-black active:bg-zinc-300",
  };

  return (
    <button
      onClick={onClick}
      style={{ gridColumn: `span ${colSpan}`, gridRow: `span ${rowSpan}` }}
      className={`${variants[variant as keyof typeof variants]} text-3xl font-medium rounded-full aspect-square flex items-center justify-center transition-all duration-75`}
    >
      {label}
    </button>
  );
}