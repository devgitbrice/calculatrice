"use client";
import { useState, useEffect } from 'react';
// Utilisation d'imports relatifs pour éviter les erreurs de build Vercel
import CalcMobile from '../components/CalcMobile';
import CalcIPad from '../components/CalcIPad';

export default function Page() {
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const [display, setDisplay] = useState('0');
  const [formula, setFormula] = useState('');
  const [isFinished, setIsFinished] = useState(false);

  // Détection de la taille de l'écran (iPad 13" et Desktop > 1024px)
  useEffect(() => {
    const checkScreen = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  // --- LOGIQUE DE CALCUL PARTAGÉE ---
  const actions = {
    num: (n: string) => {
      if (isFinished) {
        setDisplay(n);
        setIsFinished(false);
        return;
      }
      if (display.length > 12) return;
      setDisplay(prev => (prev === '0' ? n : prev + n));
    },
    op: (op: string) => {
      setIsFinished(false);
      setFormula(display + ' ' + op + ' ');
      setDisplay('0');
    },
    clear: () => {
      setDisplay('0');
      setFormula('');
      setIsFinished(false);
    },
    equal: () => {
      try {
        // Nettoyage et calcul
        const expression = formula + display;
        const result = Function(`"use strict"; return (${expression.replace('×', '*').replace('÷', '/')})`)();
        setDisplay(Number(result.toFixed(8)).toString());
        setFormula('');
        setIsFinished(true);
      } catch {
        setDisplay('Erreur');
      }
    }
  };

  // Affichage conditionnel selon l'appareil
  return (
    <>
      {isLargeScreen ? (
        <CalcIPad display={display} formula={formula} actions={actions} />
      ) : (
        <CalcMobile display={display} formula={formula} actions={actions} />
      )}
    </>
  );
}