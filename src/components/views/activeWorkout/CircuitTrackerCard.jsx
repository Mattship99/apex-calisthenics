import React from 'react';
import { CheckCircle, Check, X, ShieldAlert } from 'lucide-react';
import { LADDER_RUNGS } from '../../../data/constants';

export default function CircuitTrackerCard({
  activeCircuit,
  roundTally,
  handleCompleteRoundFastForward,
  handleToggleCircuitItem,
  confirmingClearRoutine,
  setConfirmingClearRoutine,
  handleConfirmClearRoutine
}) {
  if (!activeCircuit || !activeCircuit.items) {
    return null;
  }

  return (
    <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Circuit Protocol</span>
          <h3 className="text-base font-bold text-slate-100">{activeCircuit.name || 'Active Circuit'}</h3>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-2 rounded-xl text-xs font-bold text-emerald-400 flex items-center gap-2 self-start sm:self-auto">
          <span>Completed Rounds:</span>
          <span className="text-base font-black text-emerald-300">
            {(roundTally + ((activeCircuit.items || []).filter(i => i.completed).length / Math.max(1, (activeCircuit.items || []).length))).toFixed(2)}
          </span>
        </div>
      </div>

      {activeCircuit.type === 'ladder' && roundTally >= LADDER_RUNGS.length ? (
        <div className="text-center py-8">
          <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-slate-100">Ladder Complete!</h3>
          <p className="text-sm text-slate-400">You survived the Spider-Man Ladder.</p>
        </div>
      ) : (
        <>
          <button
            type="button"
            onClick={handleCompleteRoundFastForward}
            className="w-full py-3 mb-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl transition shadow-lg shadow-emerald-500/20"
          >
            Complete Full Round Fast-Forward
          </button>

          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-400 block">Tap stations as you complete them. Completing all automatically logs a full round:</span>
            {activeCircuit.items.map((item, idx) => {
              const isLadder = activeCircuit.type === 'ladder';
              const currentRungReps = isLadder ? LADDER_RUNGS[Math.min(roundTally, LADDER_RUNGS.length - 1)] : null;
              const displayTarget = isLadder ? `${currentRungReps} Reps` : (item?.target || 'N/A');

              return (
                <div
                  key={idx}
                  onClick={() => handleToggleCircuitItem(idx)}
                  className={`p-3.5 rounded-xl border cursor-pointer flex items-center justify-between transition ${
                    item.completed
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-200'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span className="text-xs font-bold">{item?.name || 'Unknown Station'}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-amber-400">{displayTarget}</span>
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${item.completed ? 'bg-emerald-500 border-emerald-400 text-slate-950' : 'border-slate-700'}`}>
                      {item.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <div className="flex gap-3 pt-2">
        {!confirmingClearRoutine ? (
          <button
            type="button"
            onClick={() => setConfirmingClearRoutine(true)}
            className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-rose-400 border border-slate-700 hover:border-rose-500/30 text-xs font-bold rounded-xl transition flex items-center justify-center gap-2"
          >
            <X className="w-4 h-4" />
            Clear Routine
          </button>
        ) : (
          <div className="flex items-center gap-2 w-full">
            <button
              type="button"
              onClick={handleConfirmClearRoutine}
              className="flex-1 py-2.5 px-4 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
            >
              <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
              Confirm Clear Routine?
            </button>
            <button
              type="button"
              onClick={() => setConfirmingClearRoutine(false)}
              className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-bold rounded-xl transition"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
