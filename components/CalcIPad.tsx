"use client";
import React from 'react';

export default function CalcIPad({ display, formula, actions }: any) {
  return (
    <div className="flex h-screen w-full bg-[#1c1c1e] p-12 gap-8 overflow-hidden">
      {/* Colonne Historique */}
      <div className="w-80 bg-[#2c2c2e] rounded-3xl p-8 flex flex-col shadow-xl">
        <h2 className="text-zinc-400 text-xl font-semibold mb-6">Historique</h2>
        <div className="flex-grow text-zinc-600 italic text-sm">Aucun calcul récent</div>
      </div>
      
      {/* Zone Calculatrice */}
      <div className="flex-1 flex flex-col max-w-4xl mx-auto">
        <div className="text-center text-white text-3xl font-semibold mb-6">Brice</div>
        {/* Écran Géant */}
        <div className="bg-black rounded-3xl p-12 mb-8 flex flex-col justify-end items-end shadow-inner min-h-[200px]">
          <div className="text-zinc-500 text-3xl mb-4 h-10">{formula}</div>
          <div className="text-white text-9xl font-light tracking-tighter">{display}</div>
        </div>

        {/* Pavé Numérique - Grille fixe pour éviter l'étirement */}
        <div className="grid grid-cols-4 gap-4">
          <button onClick={actions.clear} className="bg-zinc-400 text-black p-8 rounded-2xl text-3xl font-bold hover:bg-zinc-300 active:scale-95 transition-all">AC</button>
          <button onClick={() => actions.op('/')} className="bg-[#323234] text-orange-500 p-8 rounded-2xl text-4xl font-bold hover:bg-[#3a3a3c] active:scale-95 transition-all">÷</button>
          <button onClick={() => actions.op('*')} className="bg-[#323234] text-orange-500 p-8 rounded-2xl text-4xl font-bold hover:bg-[#3a3a3c] active:scale-95 transition-all">×</button>
          <button onClick={() => actions.op('-')} className="bg-[#323234] text-orange-500 p-8 rounded-2xl text-4xl font-bold hover:bg-[#3a3a3c] active:scale-95 transition-all">-</button>

          {[7, 8, 9].map(n => <button key={n} onClick={() => actions.num(String(n))} className="bg-[#323234] text-white p-8 rounded-2xl text-4xl font-medium hover:bg-[#3a3a3c] active:scale-95 transition-all">{n}</button>)}
          <button onClick={() => actions.op('+')} className="bg-[#323234] text-orange-500 p-8 rounded-2xl text-4xl font-bold hover:bg-[#3a3a3c] active:scale-95 transition-all">+</button>

          {[4, 5, 6].map(n => <button key={n} onClick={() => actions.num(String(n))} className="bg-[#323234] text-white p-8 rounded-2xl text-4xl font-medium hover:bg-[#3a3a3c] active:scale-95 transition-all">{n}</button>)}
          <button onClick={actions.equal} className="row-span-2 bg-orange-500 text-white p-8 rounded-2xl text-5xl font-bold hover:bg-orange-400 active:scale-95 transition-all">=</button>

          {[1, 2, 3].map(n => <button key={n} onClick={() => actions.num(String(n))} className="bg-[#323234] text-white p-8 rounded-2xl text-4xl font-medium hover:bg-[#3a3a3c] active:scale-95 transition-all">{n}</button>)}
          
          <button onClick={() => actions.num('0')} className="col-span-2 bg-[#323234] text-white p-8 rounded-2xl text-4xl font-medium hover:bg-[#3a3a3c] active:scale-95 transition-all">0</button>
          <button onClick={() => actions.num('.')} className="bg-[#323234] text-white p-8 rounded-2xl text-4xl font-medium hover:bg-[#3a3a3c] active:scale-95 transition-all">.</button>
        </div>
      </div>
    </div>
  );
}
