"use client";
import { useState, useEffect } from 'react';
import CalcMobile from '@/components/CalcMobile';
import CalcIPad from '@/components/CalcIPad';

export default function Page() {
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const [display, setDisplay] = useState('0');
  const [formula, setFormula] = useState('');

  // Détecter la taille de l'écran (iPad 13" fait environ 1024px de large)
  useEffect(() => {
    const checkScreen = () => setIsLargeScreen(window.innerWidth >= 1024);
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  // Fonctions partagées
  const actions = {
    num: (n: string) => setDisplay(prev => prev === '0' ? n : prev + n),
    op: (o: string) => { setFormula(display + ' ' + o); setDisplay('0'); },
    clear: () => { setDisplay('0'); setFormula(''); },
    equal: () => { /* Logique de calcul */ }
  };

  return isLargeScreen ? (
    <CalcIPad display={display} formula={formula} actions={actions} />
  ) : (
    <CalcMobile display={display} formula={formula} actions={actions} />
  );
}