"use client";
import React, { useState } from 'react';

export default function CalcMobile({ display, formula, actions }: any) {
  const [showScientific, setShowScientific] = useState(false);

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-red-900 p-6 pb-10">
      {/* Display */}
      <div className="flex-grow flex flex-col justify-end items-end mb-4 px-4">
        <div className="text-red-300 text-xl mb-1 h-7">{formula}</div>
        <div className="text-white text-7xl font-light truncate w-full text-right">{display}</div>
      </div>

      {/* Toggle scientific */}
      <button
        onClick={() => setShowScientific(!showScientific)}
        className="mb-3 text-red-300 text-sm underline self-start ml-2"
      >
        {showScientific ? 'Simple' : 'Scientifique'}
      </button>

      {/* Scientific buttons */}
      {showScientific && (
        <div className="grid grid-cols-5 gap-2 mb-3">
          {[
            { label: 'sin', action: actions.sin },
            { label: 'cos', action: actions.cos },
            { label: 'tan', action: actions.tan },
            { label: 'log', action: actions.log },
            { label: 'ln', action: actions.ln },
            { label: '√', action: actions.sqrt },
            { label: 'x²', action: actions.power },
            { label: 'n!', action: actions.factorial },
            { label: 'π', action: actions.pi },
            { label: 'e', action: actions.euler },
          ].map(btn => (
            <button
              key={btn.label}
              onClick={btn.action}
              className="bg-red-800 text-white h-14 rounded-full text-lg font-medium active:bg-red-700"
            >
              {btn.label}
            </button>
          ))}
        </div>
      )}

      {/* Standard buttons */}
      <div className="grid grid-cols-4 gap-3">
        <button onClick={actions.clear} className="bg-zinc-400 text-black h-20 rounded-full text-2xl font-bold active:bg-zinc-300">AC</button>
        <button onClick={actions.toggleSign} className="bg-zinc-400 text-black h-20 rounded-full text-2xl font-bold active:bg-zinc-300">±</button>
        <button onClick={actions.percent} className="bg-zinc-400 text-black h-20 rounded-full text-2xl font-bold active:bg-zinc-300">%</button>
        <button onClick={() => actions.op('/')} className="bg-orange-500 text-white h-20 rounded-full text-3xl active:bg-orange-400">÷</button>

        {[7, 8, 9].map(n => <button key={n} onClick={() => actions.num(String(n))} className="bg-red-950 text-white h-20 rounded-full text-3xl active:bg-red-800">{n}</button>)}
        <button onClick={() => actions.op('*')} className="bg-orange-500 text-white h-20 rounded-full text-3xl active:bg-orange-400">×</button>

        {[4, 5, 6].map(n => <button key={n} onClick={() => actions.num(String(n))} className="bg-red-950 text-white h-20 rounded-full text-3xl active:bg-red-800">{n}</button>)}
        <button onClick={() => actions.op('-')} className="bg-orange-500 text-white h-20 rounded-full text-3xl active:bg-orange-400">-</button>

        {[1, 2, 3].map(n => <button key={n} onClick={() => actions.num(String(n))} className="bg-red-950 text-white h-20 rounded-full text-3xl active:bg-red-800">{n}</button>)}
        <button onClick={() => actions.op('+')} className="bg-orange-500 text-white h-20 rounded-full text-3xl active:bg-orange-400">+</button>

        <button onClick={() => actions.num('0')} className="col-span-2 bg-red-950 text-white h-20 rounded-full text-3xl px-8 text-left active:bg-red-800">0</button>
        <button onClick={() => actions.num('.')} className="bg-red-950 text-white h-20 rounded-full text-3xl active:bg-red-800">.</button>
        <button onClick={actions.equal} className="bg-orange-500 text-white h-20 rounded-full text-3xl active:bg-orange-400">=</button>
      </div>
    </div>
  );
}
