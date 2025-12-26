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
    setDisplay(prev => (prev === '0' ? num : prev + num));
  };

  const handleOperator = (op: string) => {
    setIsFinished(false);
    setFormula(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      // Utilisation d'une méthode plus sûre que eval pour des calculs simples
      const expression = formula + display;
      const result = Function(`"use strict"; return (${expression})`)();
      
      // Formater le résultat pour éviter les nombres trop longs (ex: 0.1 + 0.2)
      const formattedResult = Number(result.toFixed(8)).toString();
      
      setDisplay(formattedResult);
      setFormula('');
      setIsFinished(true);
    } catch (error) {
      setDisplay('Erreur');
      setFormula('');
    }
  };

  const clear = () => {
    setDisplay('0');
    setFormula('');
    setIsFinished(false);
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-slate-50 p-4">
      <div className="w-full max-w-md bg-zinc-900 rounded-[2.5rem] p-6 shadow-2xl overflow-hidden">
        
        {/* Écran de la calculatrice */}
        <div className="flex flex-col justify-end items-end h-32 mb-6 px-4">
          <div className="text-zinc-500 text-lg font-medium mb-1 h-7">
            {formula}
          </div>
          <div className="text-white text-6xl font-light tracking-tight truncate w-full text-right">
            {display}
          </div>
        </div>

        {/* Grille des boutons */}
        <div className="grid grid-cols-4 gap-3 md:gap-4">
          {/* Ligne 1 */}
          <CalcButton label="AC" onClick={clear} variant="secondary" colSpan={2} />
          <CalcButton label="÷" onClick={() => handleOperator('/')} variant="accent" />
          <CalcButton label="×" onClick={() => handleOperator('*')} variant="accent" />

          {/* Ligne 2 */}
          <CalcButton label="7" onClick={() => handleNumber('7')} />
          <CalcButton label="8" onClick={() => handleNumber('8')} />
          <CalcButton label="9" onClick={() => handleNumber('9')} />
          <CalcButton label="-" onClick={() => handleOperator('-')} variant="accent" />

          {/* Ligne 3 */}
          <CalcButton label="4" onClick={() => handleNumber('4')} />
          <CalcButton label="5" onClick={() => handleNumber('5')} />
          <CalcButton label="6" onClick={() => handleNumber('6')} />
          <CalcButton label="+" onClick={() => handleOperator('+')} variant="accent" />

          {/* Ligne 4 */}
          <CalcButton label="1" onClick={() => handleNumber('1')} />
          <CalcButton label="2" onClick={() => handleNumber('2')} />
          <CalcButton label="3" onClick={() => handleNumber('3')} />
          <CalcButton label="=" onClick={calculate} variant="accent" rowSpan={2} />

          {/* Ligne 5 */}
          <CalcButton label="0" onClick={() => handleNumber('0')} colSpan={2} />
          <CalcButton label="." onClick={() => handleNumber('.')} />
        </div>
      </div>
    </main>
  );
}

// Composant Bouton réutilisable
function CalcButton({ 
  label, 
  onClick, 
  variant = 'default', 
  colSpan = 1, 
  rowSpan = 1 
}: { 
  label: string; 
  onClick: () => void; 
  variant?: 'default' | 'accent' | 'secondary';
  colSpan?: number;
  rowSpan?: number;
}) {
  const variants = {
    default: "bg-zinc-800 text-white hover:bg-zinc-700 active:scale-95",
    accent: "bg-orange-500 text-white hover:bg-orange-400 active:scale-95",
    secondary: "bg-zinc-400 text-black hover:bg-zinc-300 active:scale-95",
  };

  return (
    <button
      onClick={onClick}
      style={{ 
        gridColumn: `span ${colSpan}`,
        gridRow: `span ${rowSpan}` 
      }}
      className={`
        ${variants[variant]}
        flex items-center justify-center
        text-2xl font-semibold
        rounded-2xl md:rounded-3xl
        aspect-square md:aspect-auto
        py-4 transition-all duration-100
        ${rowSpan > 1 ? 'h-full' : ''}
      `}
    >
      {label}
    </button>
  );
}