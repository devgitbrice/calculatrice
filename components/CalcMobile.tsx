"use client";
export default function CalcMobile({ display, formula, actions }: any) {
  return (
    <div className="flex flex-col h-[100dvh] w-full bg-black p-6 pb-12">
      <div className="flex-grow flex flex-col justify-end items-end mb-8">
        <div className="text-zinc-500 text-xl mb-2">{formula}</div>
        <div className="text-white text-7xl font-light truncate w-full text-right">{display}</div>
      </div>
      <div className="grid grid-cols-4 gap-3">
        <button onClick={actions.clear} className="col-span-2 bg-zinc-400 text-black h-20 rounded-full text-2xl font-bold">AC</button>
        <button onClick={() => actions.op('/')} className="bg-orange-500 text-white h-20 rounded-full text-3xl">÷</button>
        <button onClick={() => actions.op('*')} className="bg-orange-500 text-white h-20 rounded-full text-3xl">×</button>
        {/* Chiffres 1-9 ici... (simplifié pour l'exemple) */}
        {[7, 8, 9, 4, 5, 6, 1, 2, 3].map(n => (
          <button key={n} onClick={() => actions.num(String(n))} className="bg-zinc-800 text-white h-20 rounded-full text-3xl">{n}</button>
        ))}
        <button onClick={actions.equal} className="bg-orange-500 text-white h-20 rounded-full text-3xl">=</button>
      </div>
    </div>
  );
}