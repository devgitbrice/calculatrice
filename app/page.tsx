"use client";
import { useState, useEffect } from 'react';
import CalcMobile from '../components/CalcMobile';
import CalcIPad from '../components/CalcIPad';
import Fireworks from '../components/Fireworks';
import GraphModal from '../components/GraphModal';

export default function Page() {
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const [display, setDisplay] = useState('0');
  const [formula, setFormula] = useState('');
  const [isFinished, setIsFinished] = useState(false);
  const [fireworksTrigger, setFireworksTrigger] = useState(0);
  const [showGraph, setShowGraph] = useState(false);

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

  // Helper pour les fonctions unaires : parse, validate, compute, display, fireworks
  const applyUnary = (fn: (val: number) => number | null) => {
    const val = parseFloat(display);
    const result = fn(val);
    if (result === null) { setDisplay('Erreur'); return; }
    setDisplay(Number(result.toFixed(8)).toString());
    setIsFinished(true);
    triggerFireworks();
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
    toggleSign: () => {
      if (display === '0') return;
      setDisplay(prev => prev.startsWith('-') ? prev.slice(1) : '-' + prev);
    },
    sqrt: () => applyUnary(v => (isNaN(v) || v < 0) ? null : Math.sqrt(v)),
    percent: () => applyUnary(v => isNaN(v) ? null : v / 100),
    sin: () => applyUnary(v => isNaN(v) ? null : Math.sin(v * Math.PI / 180)),
    cos: () => applyUnary(v => isNaN(v) ? null : Math.cos(v * Math.PI / 180)),
    tan: () => applyUnary(v => isNaN(v) ? null : Math.tan(v * Math.PI / 180)),
    log: () => applyUnary(v => (isNaN(v) || v <= 0) ? null : Math.log10(v)),
    ln: () => applyUnary(v => (isNaN(v) || v <= 0) ? null : Math.log(v)),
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
      {showGraph && <GraphModal onClose={() => setShowGraph(false)} />}
      {isLargeScreen ? (
        <CalcIPad display={display} formula={formula} actions={actions} onShowGraph={() => setShowGraph(true)} />
      ) : (
        <CalcMobile display={display} formula={formula} actions={actions} onShowGraph={() => setShowGraph(true)} />
      )}
    </>
  );
}
