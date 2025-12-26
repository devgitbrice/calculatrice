"use client";
export default function CalcIPad({ display, formula, actions }: any) {
  return (
    <div className="flex h-screen w-full bg-zinc-900 p-10 gap-10">
      {/* Historique à gauche (Spécifique iPad) */}
      <div className="w-1/3 bg-zinc-800 rounded-3xl p-6 text-zinc-400">
        <h2 className="text-xl font-bold mb-4">Historique</h2>
        <p>Derniers calculs...</p>
      </div>
      
      {/* Calculatrice principale */}
      <div className="flex-1 flex flex-col">
        <div className="bg-black rounded-3xl p-10 mb-6 text-right">
          <div className="text-zinc-500 text-2xl">{formula}</div>
          <div className="text-white text-8xl font-light">{display}</div>
        </div>
        <div className="grid grid-cols-4 gap-6 flex-grow">
           {/* Boutons plus gros et espacés pour iPad */}
           <button onClick={actions.clear} className="bg-zinc-400 p-8 rounded-2xl text-3xl font-bold">AC</button>
           {/* ... etc */}
        </div>
      </div>
    </div>
  );
}