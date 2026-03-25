"use client";
import { useState, useEffect } from 'react';
import CalcMobile from '../components/CalcMobile';
import CalcIPad from '../components/CalcIPad';
import Fireworks from '../components/Fireworks';

export default function Page() {
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const [display, setDisplay] = useState('0');
  const [formula, setFormula] = useState('');
  const [isFinished, setIsFinished] = useState(false);
  const [fireworksTrigger, setFireworksTrigger] = useState(0);

  useEffect(() => {
    const checkScreen = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  const triggerFireworks = () => {
    setFireworksTrigger(prev => prev + 1);
  };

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
        const expression = formula + display;
        const result = Function(`"use strict"; return (${expression.replace('×', '*').replace('÷', '/')})`)();
        setDisplay(Number(result.toFixed(8)).toString());
        setFormula('');
        setIsFinished(true);
        triggerFireworks();
      } catch {
        setDisplay('Erreur');
      }
    },
    // --- Fonctions complexes ---
    sqrt: () => {
      const val = parseFloat(display);
      if (isNaN(val) || val < 0) { setDisplay('Erreur'); return; }
      setDisplay(Number(Math.sqrt(val).toFixed(8)).toString());
      setIsFinished(true);
      triggerFireworks();
    },
    percent: () => {
      const val = parseFloat(display);
      if (isNaN(val)) { setDisplay('Erreur'); return; }
      setDisplay(Number((val / 100).toFixed(8)).toString());
      setIsFinished(true);
      triggerFireworks();
    },
    toggleSign: () => {
      if (display === '0') return;
      setDisplay(prev => prev.startsWith('-') ? prev.slice(1) : '-' + prev);
    },
    sin: () => {
      const val = parseFloat(display);
      if (isNaN(val)) { setDisplay('Erreur'); return; }
      setDisplay(Number(Math.sin(val * Math.PI / 180).toFixed(8)).toString());
      setIsFinished(true);
      triggerFireworks();
    },
    cos: () => {
      const val = parseFloat(display);
      if (isNaN(val)) { setDisplay('Erreur'); return; }
      setDisplay(Number(Math.cos(val * Math.PI / 180).toFixed(8)).toString());
      setIsFinished(true);
      triggerFireworks();
    },
    tan: () => {
      const val = parseFloat(display);
      if (isNaN(val)) { setDisplay('Erreur'); return; }
      setDisplay(Number(Math.tan(val * Math.PI / 180).toFixed(8)).toString());
      setIsFinished(true);
      triggerFireworks();
    },
    log: () => {
      const val = parseFloat(display);
      if (isNaN(val) || val <= 0) { setDisplay('Erreur'); return; }
      setDisplay(Number(Math.log10(val).toFixed(8)).toString());
      setIsFinished(true);
      triggerFireworks();
    },
    ln: () => {
      const val = parseFloat(display);
      if (isNaN(val) || val <= 0) { setDisplay('Erreur'); return; }
      setDisplay(Number(Math.log(val).toFixed(8)).toString());
      setIsFinished(true);
      triggerFireworks();
    },
    power: () => {
      setIsFinished(false);
      setFormula(display + ' ** ');
      setDisplay('0');
    },
    factorial: () => {
      const val = parseInt(display);
      if (isNaN(val) || val < 0 || val > 170) { setDisplay('Erreur'); return; }
      let result = 1;
      for (let i = 2; i <= val; i++) result *= i;
      setDisplay(result.toString());
      setIsFinished(true);
      triggerFireworks();
    },
    pi: () => {
      setDisplay(Math.PI.toFixed(8).toString());
      setIsFinished(true);
    },
    euler: () => {
      setDisplay(Math.E.toFixed(8).toString());
      setIsFinished(true);
    },
  };

  return (
    <>
      <Fireworks trigger={fireworksTrigger} />
      {isLargeScreen ? (
        <CalcIPad display={display} formula={formula} actions={actions} />
      ) : (
        <CalcMobile display={display} formula={formula} actions={actions} />
      )}
    </>
  );
}
