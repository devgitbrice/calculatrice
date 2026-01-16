"use client";
import React from 'react';

export default function CalcMobile({ display, formula, actions }: any) {
  return (
    <div className="flex flex-col h-[100dvh] w-full bg-black p-6 pb-10">
      <div className="text-center text-white text-2xl font-semibold mb-4">Brice</div>
      <div className="flex-grow flex flex-col justify-end items-end mb-8 px-4">
        <div className="text-zinc-500 text-xl mb-1 h-7">{formula}</div>
        <div className="text-white text-7xl font-light truncate w-full text-right">{display}</div>
      </div>
      
      <div className="grid grid-cols-4 gap-3">
        <button onClick={actions.clear} className="col-span-2 bg-zinc-400 text-black h-20 rounded-full text-2xl font-bold active:bg-zinc-300">AC</button>
        <button onClick={() => actions.op('/')} className="bg-orange-500 text-white h-20 rounded-full text-3xl active:bg-orange-400">÷</button>
        <button onClick={() => actions.op('*')} className="bg-orange-500 text-white h-20 rounded-full text-3xl active:bg-orange-400">×</button>
        
        {[7, 8, 9].map(n => <button key={n} onClick={() => actions.num(String(n))} className="bg-zinc-800 text-white h-20 rounded-full text-3xl active:bg-zinc-700">{n}</button>)}
        <button onClick={() => actions.op('-')} className="bg-orange-500 text-white h-20 rounded-full text-3xl active:bg-orange-400">-</button>
        
        {[4, 5, 6].map(n => <button key={n} onClick={() => actions.num(String(n))} className="bg-zinc-800 text-white h-20 rounded-full text-3xl active:bg-zinc-700">{n}</button>)}
        <button onClick={() => actions.op('+')} className="bg-orange-500 text-white h-20 rounded-full text-3xl active:bg-orange-400">+</button>
        
        {[1, 2, 3].map(n => <button key={n} onClick={() => actions.num(String(n))} className="bg-zinc-800 text-white h-20 rounded-full text-3xl active:bg-zinc-700">{n}</button>)}
        <button onClick={actions.equal} className="bg-orange-500 text-white h-20 rounded-full text-3xl active:bg-orange-400">=</button>
        
        <button onClick={() => actions.num('0')} className="col-span-2 bg-zinc-800 text-white h-20 rounded-full text-3xl px-8 text-left active:bg-zinc-700">0</button>
        <button onClick={() => actions.num('.')} className="bg-zinc-800 text-white h-20 rounded-full text-3xl active:bg-zinc-700">.</button>
      </div>
    </div>
  );
}
