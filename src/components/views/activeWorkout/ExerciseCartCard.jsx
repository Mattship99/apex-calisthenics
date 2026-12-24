import React from 'react';
import {
  Timer as TimerIcon,
  Plus,
  Minus,
  Trash2,
  Check,
  ChevronDown,
  ChevronUp,
  Pin,
  Info
} from 'lucide-react';
import { MASTER_PATHWAYS } from '../../../data/constants';
import { checkIsPR } from '../../../utils/prCalculator';
import InlineSetRow from './InlineSetRow';

export default function ExerciseCartCard({
  item,
  idx,
  exerciseKey,
  rows,
  pinnedCue,
  isEditingCue,
  cueDraft,
  expandedDrawers,
  historySource,
  activeWorkout,
  setLoggingExercise,
  getPreviousSetForExercise,
  formatPreviousLabel,
  normalizeRepsBenchmark,
  extractNumericReps,
  createBlankRow,
  formatSecondsToMSS,
  adjustPlannedItemLevel,
  updatePlannedItemRest,
  onRemoveFromCart,
  onOpenGuide,
  onStartEditingCue,
  onCancelEditingCue,
  onCueDraftChange,
  onCommitExerciseCue,
  onToggleDrawer,
  onToggleSetType,
  onSyncRowField,
  onToggleFailure,
  onToggleDone,
  onToggleAssisted,
  onChangeAssistanceType,
  onAddSetRow
}) {
  const trackIdFallback = item?.trackId || item?.id;
  const track = MASTER_PATHWAYS.find(t => t.id === trackIdFallback);

  const exerciseName = item?.levelData?.name || item?.name || 'Unknown Exercise';
  const exerciseLevel = item?.levelData?.level || item?.level || '-';
  const exerciseTarget = item?.levelData?.target || item?.target || 'Not specified';

  const levelData =
    track?.levels1to5?.find(l => l.level === exerciseLevel) ||
    track?.levels6to10?.find(l => l.level === exerciseLevel);

  const currentRest =
    item?.restDuration !== undefined
      ? item.restDuration
      : (item?.defaultRest !== undefined ? item.defaultRest : (activeWorkout?.restDuration || 90));

  const safeRows = Array.isArray(rows) && rows.length > 0
    ? rows
    : [createBlankRow(exerciseName, 0, currentRest, 'working')];

  const isInSuperset = Boolean(item?.supersetGroupId);

  let runningWorkingSetNumber = 0;
  let runningWarmupSetIndex = 0;

  return (
    <div
      className={`bg-slate-950 p-4 rounded-xl border space-y-3 ${
        isInSuperset
          ? 'border-slate-800 border-l-4 border-l-cyan-500'
          : 'border-slate-800'
      }`}
    >
      {/* Card Header */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => adjustPlannedItemLevel && adjustPlannedItemLevel(idx, 1)}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-slate-700 transition"
              title="Increase progression level"
            >
              <ChevronUp className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => adjustPlannedItemLevel && adjustPlannedItemLevel(idx, -1)}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-400 hover:border-slate-700 transition"
              title="Decrease progression level"
            >
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
                Lvl {exerciseLevel}
              </span>
              {isInSuperset && (
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                  Superset
                </span>
              )}
              <span className="text-sm font-bold text-slate-100">{exerciseName}</span>
              {onOpenGuide && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenGuide(item);
                  }}
                  className="p-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-sky-400 border border-slate-800 hover:border-slate-700 transition"
                  title="Exercise guide"
                  aria-label={`Open exercise guide for ${exerciseName}`}
                >
                  <Info className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <span className="text-xs text-amber-400 font-medium">Target: {exerciseTarget}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end xl:self-auto">
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 shadow-inner">
            <TimerIcon className="w-3.5 h-3.5 text-amber-500/70 ml-1.5 mr-1" />
            <button
              type="button"
              onClick={() => updatePlannedItemRest && updatePlannedItemRest(idx, Math.max(15, currentRest - 15))}
              className="w-6 h-6 flex items-center justify-center rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 transition"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="text-xs font-mono font-medium text-slate-200 w-12 text-center">
              {formatSecondsToMSS(currentRest)}
            </span>
            <button
              type="button"
              onClick={() => updatePlannedItemRest && updatePlannedItemRest(idx, currentRest + 15)}
              className="w-6 h-6 flex items-center justify-center rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 transition"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onRemoveFromCart && onRemoveFromCart(idx)}
            className="p-2 bg-slate-900 hover:bg-rose-500/10 text-slate-500 hover:text-rose-400 border border-slate-800 hover:border-rose-500/30 rounded-xl transition shrink-0"
            title="Remove from Workout Cart"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Pinned Form Cue Banner (Persistent across sessions) */}
      <div className="px-1">
        {isEditingCue ? (
          <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-lg px-3 py-1.5">
            <Pin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 shrink-0">
              Pinned Cue:
            </span>
            <input
              type="text"
              autoFocus
              value={cueDraft}
              onChange={(e) => onCueDraftChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  onCommitExerciseCue(exerciseName, e.currentTarget.value);
                } else if (e.key === 'Escape') {
                  e.preventDefault();
                  onCancelEditingCue();
                }
              }}
              onBlur={(e) => onCommitExerciseCue(exerciseName, e.currentTarget.value)}
              placeholder="Hollow body, depressed scapula..."
              className="flex-1 bg-slate-950/90 border border-amber-500/40 focus:border-amber-400 rounded-md px-2 py-1 text-xs text-slate-100 focus:outline-none"
            />
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                onCommitExerciseCue(exerciseName, cueDraft);
              }}
              className="p-1 rounded-md bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 transition"
              title="Save pinned cue"
            >
              <Check className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : pinnedCue ? (
          <button
            type="button"
            onClick={() => onStartEditingCue(exerciseKey, pinnedCue)}
            className="w-full text-left flex items-center gap-2 bg-amber-500/10 hover:bg-amber-500/15 border border-amber-500/25 rounded-lg px-3 py-1.5 transition group"
            title="Click to edit pinned form cue"
          >
            <Pin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="text-[11px] text-amber-200/95 truncate">
              <span className="font-bold text-amber-300">Pinned Cue:</span> {pinnedCue}
            </span>
            <span className="ml-auto text-[10px] font-semibold text-amber-400/75 group-hover:text-amber-300 shrink-0">
              Edit
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onStartEditingCue(exerciseKey, '')}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-amber-400/80 hover:text-amber-300 px-1 py-0.5 transition"
            title="Add a permanent form cue for this exercise"
          >
            <Pin className="w-3 h-3" />
            <span>+ Add pinned form cue</span>
          </button>
        )}
      </div>

      {/* Open Inline Set Table */}
      <div className="overflow-x-auto">
        <div className="min-w-[560px] space-y-1.5">
          <div className="grid grid-cols-[44px_1fr_118px_76px_58px_54px_38px] gap-2 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            <span className="text-center">SET</span>
            <span>PREVIOUS</span>
            <span className="text-center">REPS/SECS</span>
            <span className="text-center">+LBS</span>
            <span className="text-center">FAIL</span>
            <span className="text-center">DONE</span>
            <span className="text-center">•••</span>
          </div>

          {safeRows.map((row, sIdx) => {
            const isWarmup = row?.setType === 'warmup' || row?.isWarmup === true;
            const workingSetNumber = isWarmup ? null : ++runningWorkingSetNumber;
            const setTypeIdx = isWarmup ? runningWarmupSetIndex++ : workingSetNumber - 1;

            const prevSet = getPreviousSetForExercise(exerciseName, setTypeIdx, isWarmup);
            const prevLabel = formatPreviousLabel(prevSet, isWarmup);
            const normalizedPrevReps = normalizeRepsBenchmark(prevSet?.repsOrHold ?? prevSet?.reps ?? '');
            const prevRepsPlaceholder = isWarmup ? (normalizedPrevReps || '1') : (normalizedPrevReps || '0');
            const prevWeightPlaceholder = prevSet?.addedWeight ? String(prevSet.addedWeight) : '0';
            const drawerKey = `${exerciseKey}-${sIdx}`;
            const isDrawerOpen = Boolean(expandedDrawers[drawerKey]);
            const isDone = Boolean(row.completed ?? row.done);
            const hasMaterializedReps = String(row.repsOrHold ?? '').trim().length > 0;

            const candidateSet = {
              repsOrHold: extractNumericReps(row.repsOrHold || prevSet?.repsOrHold || 0),
              addedWeight: Number(row.addedWeight || prevSet?.addedWeight || 0)
            };
            const { isRepsPR, isWeightPR } = !isWarmup && checkIsPR
              ? checkIsPR(exerciseName, candidateSet, historySource)
              : { isRepsPR: false, isWeightPR: false };
            const hasPR = isDone && !isWarmup && (isRepsPR || isWeightPR);

            return (
              <InlineSetRow
                key={row.id || sIdx}
                item={item}
                itemIndex={idx}
                exerciseKey={exerciseKey}
                setIdx={sIdx}
                row={row}
                isWarmup={isWarmup}
                workingSetNumber={workingSetNumber}
                prevLabel={prevLabel}
                prevRepsPlaceholder={prevRepsPlaceholder}
                prevWeightPlaceholder={prevWeightPlaceholder}
                isDone={isDone}
                hasMaterializedReps={hasMaterializedReps}
                hasPR={hasPR}
                isDrawerOpen={isDrawerOpen}
                onToggleDrawer={onToggleDrawer}
                onToggleSetType={onToggleSetType}
                onSyncRowField={onSyncRowField}
                onToggleFailure={onToggleFailure}
                onToggleDone={onToggleDone}
                onToggleAssisted={onToggleAssisted}
                onChangeAssistanceType={onChangeAssistanceType}
              />
            );
          })}
        </div>
      </div>

      {/* Add Set Button + Manual Modal Link */}
      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={() => onAddSetRow(exerciseKey, exerciseName, currentRest)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-slate-800 text-xs font-bold transition"
        >
          <Plus className="w-3.5 h-3.5" /> Add Set
        </button>

        {levelData && track && setLoggingExercise && (
          <button
            type="button"
            onClick={() => setLoggingExercise({ trackId: track.id, levelData, customRestTime: currentRest })}
            className="text-[11px] text-slate-500 hover:text-slate-300 transition"
          >
            Open modal view
          </button>
        )}
      </div>
    </div>
  );
}
