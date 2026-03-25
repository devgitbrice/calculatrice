"use client";
import React from 'react';

export default function CalcIPad({ display, formula, actions }: any) {
  const sciBtn = "bg-red-800 text-white p-6 rounded-2xl text-2xl font-medium hover:bg-red-700 active:scale-95 transition-all";
  const numBtn = "bg-red-950 text-white p-8 rounded-2xl text-4xl font-medium hover:bg-red-800 active:scale-95 transition-all";
  const opBtn = "bg-red-950/50 text-orange-400 p-8 rounded-2xl text-4xl font-bold hover:bg-red-900/50 active:scale-95 transition-all";
  const funcBtn = "bg-zinc-400 text-black p-8 rounded-2xl text-3xl font-bold hover:bg-zinc-300 active:scale-95 transition-all";

  return (
    <div className="flex h-screen w-full bg-red-900 p-12 gap-8 overflow-hidden">
      {/* Scientific Panel */}
      <div className="w-80 bg-red-950 rounded-3xl p-8 flex flex-col shadow-xl gap-3">
        <h2 className="text-red-300 text-xl font-semibold mb-4">Scientifique</h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'sin', action: actions.sin },
            { label: 'cos', action: actions.cos },
            { label: 'tan', action: actions.tan },
            { label: '√', action: actions.sqrt },
            { label: 'log', action: actions.log },
            { label: 'ln', action: actions.ln },
            { label: 'xⁿ', action: actions.power },
            { label: 'n!', action: actions.factorial },
            { label: 'π', action: actions.pi },
            { label: 'e', action: actions.euler },
          ].map(btn => (
            <button key={btn.label} onClick={btn.action} className={sciBtn}>
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Calculator */}
      <div className="flex-1 flex flex-col max-w-4xl mx-auto">
        {/* Screen */}
        <div className="bg-black/40 rounded-3xl p-12 mb-8 flex flex-col justify-end items-end shadow-inner min-h-[200px]">
          <div className="text-red-400 text-3xl mb-4 h-10">{formula}</div>
          <div className="text-white text-9xl font-light tracking-tighter">{display}</div>
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-4 gap-4">
          <button onClick={actions.clear} className={funcBtn}>AC</button>
          <button onClick={actions.toggleSign} className={funcBtn}>±</button>
          <button onClick={actions.percent} className={funcBtn}>%</button>
          <button onClick={() => actions.op('/')} className={opBtn}>÷</button>

          {[7, 8, 9].map(n => <button key={n} onClick={() => actions.num(String(n))} className={numBtn}>{n}</button>)}
          <button onClick={() => actions.op('*')} className={opBtn}>×</button>

          {[4, 5, 6].map(n => <button key={n} onClick={() => actions.num(String(n))} className={numBtn}>{n}</button>)}
          <button onClick={() => actions.op('-')} className={opBtn}>-</button>

          {[1, 2, 3].map(n => <button key={n} onClick={() => actions.num(String(n))} className={numBtn}>{n}</button>)}
          <button onClick={() => actions.op('+')} className={opBtn}>+</button>

          <button onClick={() => actions.num('0')} className={`col-span-2 ${numBtn}`}>0</button>
          <button onClick={() => actions.num('.')} className={numBtn}>.</button>
          <button onClick={actions.equal} className="bg-orange-500 text-white p-8 rounded-2xl text-5xl font-bold hover:bg-orange-400 active:scale-95 transition-all">=</button>
        </div>
      </div>
    </div>
  );
}
