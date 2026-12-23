import React from 'react';
import { Check, Flame, MoreHorizontal } from 'lucide-react';

export const BAND_RESISTANCE_RANGES = [
  '10–35 lbs (Light)',
  '30–60 lbs (Medium)',
  '50–120 lbs (Heavy)',
  '100–175 lbs (Extra Heavy)'
];

const FORM_RATINGS = ['Clean', 'Good', 'Struggled'];
const RPE_VALUES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function formatMidpointPreview(minVal, maxVal) {
  const minNum = Number(minVal);
  const maxNum = Number(maxVal);
  const hasMin = minVal !== '' && minVal !== null && minVal !== undefined && Number.isFinite(minNum);
  const hasMax = maxVal !== '' && maxVal !== null && maxVal !== undefined && Number.isFinite(maxNum);

  if (!hasMin || !hasMax) return null;

  const midpoint = (minNum + maxNum) / 2;
  const formatted = Number.isInteger(midpoint) ? midpoint : midpoint.toFixed(1);
  return `Est. assist: ${formatted} lbs midpoint`;
}

export default function InlineSetRow({
  item,
  itemIndex,
  exerciseKey,
  setIdx,
  row,
  isWarmup,
  workingSetNumber,
  prevLabel,
  prevRepsPlaceholder,
  prevWeightPlaceholder,
  isDone,
  hasMaterializedReps,
  hasPR,
  isDrawerOpen,
  onToggleDrawer,
  onToggleSetType,
  onSyncRowField,
  onToggleFailure,
  onToggleDone,
  onToggleAssisted,
  onChangeAssistanceType
}) {
  const drawerKey = `${exerciseKey}-${setIdx}`;
  const currentRpe = row.rpe ?? 7;
  const bandMidpointPreview = formatMidpointPreview(row.bandMinLbs, row.bandMaxLbs);

  return (
    <div className="space-y-1.5">
      <div
        className={`grid grid-cols-[44px_1fr_118px_76px_58px_54px_38px] gap-2 items-center px-2 py-1.5 rounded-lg border transition ${
          isDone
            ? 'bg-emerald-500/10 border-emerald-500/40'
            : isWarmup
              ? 'bg-amber-500/5 border-amber-500/20'
              : 'bg-slate-900/70 border-slate-800/80'
        }`}
      >
        <div className="flex items-center justify-center gap-1">
          <button
            type="button"
            onClick={() => onToggleSetType(item, itemIndex, exerciseKey, setIdx)}
            className={`min-w-[28px] h-6 px-1.5 rounded-md text-xs font-bold border transition flex items-center justify-center ${
              isWarmup
                ? 'bg-amber-500/15 text-amber-400 border-amber-500/30 hover:bg-amber-500/25'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-500/40 hover:text-amber-300'
            }`}
            title={isWarmup ? 'Warm-up set (click to switch to working set)' : 'Working set (click to switch to warm-up W)'}
          >
            {isWarmup ? 'W' : workingSetNumber}
          </button>
          {hasPR && (
            <span className="text-[10px] text-amber-400" title="Personal Record!">
              ⭐
            </span>
          )}
        </div>

        <div
          className={`text-xs truncate ${isWarmup && prevLabel === 'Warm-up' ? 'text-amber-400/70 italic' : 'text-slate-500'}`}
          title={prevLabel}
        >
          {prevLabel}
        </div>

        <input
          type="text"
          inputMode="numeric"
          value={row.repsOrHold}
          placeholder={prevRepsPlaceholder}
          title={row.repsOrHold || prevRepsPlaceholder}
          onChange={(e) => onSyncRowField(item, itemIndex, exerciseKey, setIdx, 'repsOrHold', e.target.value)}
          className={`w-full bg-slate-950 border rounded-lg px-2 py-1.5 text-xs text-center focus:outline-none transition ${
            isDone && hasMaterializedReps
              ? 'border-emerald-500/40 text-slate-100 font-semibold font-sans focus:border-emerald-400'
              : 'border-slate-800 text-slate-100 font-mono placeholder:text-slate-600 focus:border-emerald-500'
          }`}
        />

        <input
          type="number"
          step="any"
          value={row.addedWeight}
          placeholder={prevWeightPlaceholder}
          onChange={(e) => onSyncRowField(item, itemIndex, exerciseKey, setIdx, 'addedWeight', e.target.value)}
          className={`w-full bg-slate-950 border rounded-lg px-2 py-1.5 text-xs font-mono text-center focus:outline-none transition ${
            isDone && String(row.addedWeight ?? '').trim().length > 0
              ? 'border-emerald-500/40 text-slate-100 font-semibold focus:border-emerald-400'
              : 'border-slate-800 text-slate-100 placeholder:text-slate-600 focus:border-emerald-500'
          }`}
        />

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => onToggleFailure(item, itemIndex, setIdx)}
            className={`px-2 py-1 rounded-md text-[10px] font-bold border transition flex items-center gap-0.5 ${
              row.isFailure
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/50'
                : 'bg-slate-950 text-slate-500 border-slate-800 hover:text-rose-300 hover:border-rose-500/30'
            }`}
            title={row.isFailure ? 'Unmark failure and restore prior RPE' : 'Toggle muscular failure (exits W, marks DONE & sets RPE 10)'}
          >
            <Flame className="w-3 h-3" />
            F
          </button>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => onToggleDone(item, itemIndex, setIdx)}
            className={`w-8 h-7 rounded-lg border flex items-center justify-center transition ${
              isDone
                ? 'bg-emerald-500 border-emerald-400 text-slate-950 shadow-sm shadow-emerald-500/30'
                : 'bg-slate-950 border-slate-700 text-slate-400 hover:border-emerald-500/50 hover:text-emerald-400'
            }`}
            title={isDone ? 'Uncheck set' : 'Mark set done and log'}
          >
            <Check className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => onToggleDrawer(drawerKey)}
            className={`w-7 h-7 rounded-lg border flex items-center justify-center transition ${
              isDrawerOpen
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
            title="More set options"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Expandable Row Drawer (•••) */}
      {isDrawerOpen && (
        <div className="bg-slate-900/95 border border-slate-800 rounded-xl p-3 space-y-3 text-xs">
          {/* RPE / Effort (1-10) */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                RPE / Effort (1–10)
              </span>
              <span className="text-[11px] font-mono font-bold text-amber-400">
                {currentRpe}/10
              </span>
            </div>
            <div className="grid grid-cols-10 gap-1">
              {RPE_VALUES.map((n) => {
                const isSelected = !row.isFailure && currentRpe === n;
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => onSyncRowField(item, itemIndex, exerciseKey, setIdx, 'rpe', n)}
                    className={`py-1 rounded-md text-[11px] font-mono font-bold border transition ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {n}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Form Quality */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                Form Quality
              </span>
              <div className="flex flex-wrap gap-1.5">
                {FORM_RATINGS.map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => onSyncRowField(item, itemIndex, exerciseKey, setIdx, 'formRating', rating)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition ${
                      row.formRating === rating
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {rating}
                  </button>
                ))}
              </div>
            </div>

            {/* Assisted / Banded Set Toggle */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                Assisted / Banded Set
              </span>
              <button
                type="button"
                onClick={() => onToggleAssisted(item, itemIndex, exerciseKey, setIdx)}
                className={`px-3 py-1 rounded-md text-[11px] font-semibold border transition ${
                  row.isAssisted
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                {row.isAssisted ? 'Assisted: ON' : 'Assisted: OFF'}
              </button>
            </div>
          </div>

          {row.isAssisted && (
            <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-2.5 space-y-2.5">
              <div className="flex items-center gap-1.5">
                {['Band', 'Machine'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onChangeAssistanceType(item, itemIndex, exerciseKey, setIdx, mode)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition ${
                      (row.assistanceType || 'Band') === mode
                        ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              {(row.assistanceType || 'Band') === 'Machine' ? (
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={row.assistanceDetails ?? ''}
                  onChange={(e) => onSyncRowField(item, itemIndex, exerciseKey, setIdx, 'assistanceDetails', e.target.value)}
                  placeholder="Counterweight assistance (lbs)"
                  className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-200 focus:outline-none"
                />
              ) : (
                <div className="space-y-2">
                  <select
                    value={row.assistanceDetails || BAND_RESISTANCE_RANGES[0]}
                    onChange={(e) => onSyncRowField(item, itemIndex, exerciseKey, setIdx, 'assistanceDetails', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none"
                  >
                    {BAND_RESISTANCE_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label
                        htmlFor={`${drawerKey}-band-min`}
                        className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1"
                      >
                        Min (lbs)
                      </label>
                      <input
                        id={`${drawerKey}-band-min`}
                        type="number"
                        min="0"
                        step="any"
                        value={row.bandMinLbs ?? ''}
                        onChange={(e) => onSyncRowField(item, itemIndex, exerciseKey, setIdx, 'bandMinLbs', e.target.value)}
                        placeholder="e.g. 50"
                        className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500 rounded-lg px-2.5 py-1.5 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`${drawerKey}-band-max`}
                        className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1"
                      >
                        Max (lbs)
                      </label>
                      <input
                        id={`${drawerKey}-band-max`}
                        type="number"
                        min="0"
                        step="any"
                        value={row.bandMaxLbs ?? ''}
                        onChange={(e) => onSyncRowField(item, itemIndex, exerciseKey, setIdx, 'bandMaxLbs', e.target.value)}
                        placeholder="e.g. 100"
                        className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500 rounded-lg px-2.5 py-1.5 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  {bandMidpointPreview && (
                    <div className="text-[11px] font-mono text-cyan-300/90">
                      {bandMidpointPreview}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Tempo / Pause */}
          <div className="space-y-1">
            <label
              htmlFor={`${drawerKey}-tempo`}
              className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block"
            >
              Tempo / Pause
            </label>
            <input
              id={`${drawerKey}-tempo`}
              type="text"
              value={row.tempo ?? ''}
              onChange={(e) => onSyncRowField(item, itemIndex, exerciseKey, setIdx, 'tempo', e.target.value)}
              placeholder="3-1-1-0 or 2s pause"
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none"
            />
          </div>

          {/* Set Note (tied to this specific set) */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Set Note ({isWarmup ? 'Warm-up W' : `Working Set #${workingSetNumber}`})
            </span>
            <input
              type="text"
              value={row.notes}
              onChange={(e) => onSyncRowField(item, itemIndex, exerciseKey, setIdx, 'notes', e.target.value)}
              placeholder="Set note (cues, elbow/wrist feedback, tempo)..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none"
            />
          </div>
        </div>
      )}
    </div>
  );
}
