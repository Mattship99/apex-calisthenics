import React, { useState } from 'react';
import {
  Timer as TimerIcon, ChevronRight,
  Play, Pause, RotateCcw, Award,
  ShieldAlert, Calendar, Clock,
  Link2, Unlink, Layers, CheckSquare,
  Sparkles, SlidersHorizontal, ChevronDown, ChevronUp, Check
} from 'lucide-react';
import ExerciseCartCard from './activeWorkout/ExerciseCartCard';
import CircuitTrackerCard from './activeWorkout/CircuitTrackerCard';
import ExerciseGuideModal from '../workout/ExerciseGuideModal';
import { useActiveWorkoutRows } from '../../hooks/useActiveWorkoutRows';
import {
  isCompletedSet,
  normalizeRepsBenchmark,
  extractNumericReps,
  getPreviousSetForExercise,
  formatPreviousLabel,
  getExerciseKey,
  getSupersetGroupIndices,
  formatFriendlyDate,
  formatFriendlyTime,
  formatSecondsToMSS,
  sanitizeForFirebase
} from '../../utils/workoutHistoryHelpers';
import {
  EQUIPMENT_OPTIONS,
  generateBalancedWorkout
} from '../../utils/workoutGenerator';
import { MASTER_PATHWAYS } from '../../data/constants';

const DEFAULT_GEAR_IDS = ['pullup_bar', 'dip_bars', 'bench', 'rings', 'wall', 'bands'];

export default function ActiveWorkoutView({
  activeWorkout,
  draftWorkout,
  finishWorkout,
  timerSeconds,
  formatTime,
  startTimer,
  toggleTimer,
  resetTimer,
  adjustTimer,
  timerActive,
  activeCircuit,
  roundTally,
  handleCompleteRoundFastForward,
  handleToggleCircuitItem,
  setActiveCircuit,
  clearRoutineChecklist,
  onClearRoutine,
  adjustPlannedItemLevel,
  updatePlannedItemRest,
  onRemoveFromCart,
  onToggleSupersetPair,
  onLogInlineSet,
  handleLogInlineSet,
  onRemoveInlineSet,
  handleRemoveInlineSet,
  onCommitInlineSet,
  onUpdateSet,
  setLoggingExercise,
  sessionNotes,
  setSessionNotes,
  exerciseNotes = {},
  onUpdateExerciseNote,
  removeSet,
  setActiveTab,
  pastWorkouts = [],
  workoutHistory = [],
  availableGear,
  onToggleGear,
  onSetGearPreset,
  onBulkAddToCart,
  userLevels = {},
  unlockedPhases = {}
}) {
  const getCurrentLocalDate = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const getCurrentLocalTime = () => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const [workoutDate, setWorkoutDate] = useState(getCurrentLocalDate());
  const [workoutTime, setWorkoutTime] = useState(getCurrentLocalTime());
  const [confirmingClearRoutine, setConfirmingClearRoutine] = useState(false);
  const [confirmingClearCart, setConfirmingClearCart] = useState(false);
  const [guideExercise, setGuideExercise] = useState(null);

  // Whether warm-up sets count toward total session tonnage/volume (default: excluded)
  const [countWarmupsInVolume, setCountWarmupsInVolume] = useState(false);

  // Collapsible "My Gear" bar & safe local fallback when parent props aren't passed
  const [showGearBar, setShowGearBar] = useState(false);
  const [localGear, setLocalGear] = useState(() =>
    Array.isArray(availableGear) ? availableGear : DEFAULT_GEAR_IDS
  );

  // Optional brief status message after generating a workout
  const [generatorFeedback, setGeneratorFeedback] = useState('');

  // Local superset override map for on-the-fly pairing when parent doesn't supply onToggleSupersetPair
  const [localSupersetGroups, setLocalSupersetGroups] = useState({});

  // Track expanded `•••` drawer per row: key `${exerciseKey}-${setIdx}`
  const [expandedDrawers, setExpandedDrawers] = useState({});

  // Track inline Pinned Form Cue editing per exerciseKey
  const [editingCueKey, setEditingCueKey] = useState(null);
  const [cueDraft, setCueDraft] = useState('');

  const commitInlineSet = onLogInlineSet || handleLogInlineSet || onCommitInlineSet || null;
  const uncommitInlineSet = onRemoveInlineSet || handleRemoveInlineSet || removeSet || null;

  const historySource = Array.isArray(workoutHistory) && workoutHistory.length > 0
    ? workoutHistory
    : (Array.isArray(pastWorkouts) ? pastWorkouts : []);

  const effectiveGear = Array.isArray(availableGear) ? availableGear : localGear;
  const isFloorOnly = effectiveGear.length === 0;

  const handleToggleGearItem = (gearId) => {
    if (typeof onToggleGear === 'function') {
      onToggleGear(gearId);
      return;
    }
    setLocalGear(prev =>
      prev.includes(gearId) ? prev.filter(id => id !== gearId) : [...prev, gearId]
    );
  };

  const handleQuickGearPreset = (preset) => {
    if (typeof onSetGearPreset === 'function') {
      onSetGearPreset(preset);
      return;
    }
    if (preset === 'floor_only' || preset === 'none') {
      setLocalGear([]);
    } else if (preset === 'all') {
      setLocalGear(
        Array.isArray(EQUIPMENT_OPTIONS) && EQUIPMENT_OPTIONS.length > 0
          ? EQUIPMENT_OPTIONS.map(opt => opt.id)
          : DEFAULT_GEAR_IDS
      );
    }
  };

  const handleGenerateBalancedWorkout = () => {
    const result = generateBalancedWorkout({
      workoutHistory: historySource,
      userLevels,
      unlockedPhases,
      masterPathways: MASTER_PATHWAYS,
      availableGear: effectiveGear,
      lookbackDays: 7
    });

    const itemsToAdd = Array.isArray(result)
      ? result
      : (result?.items || result?.plannedItems || result?.exercises || []);

    if (itemsToAdd.length > 0 && typeof onBulkAddToCart === 'function') {
      onBulkAddToCart(itemsToAdd);
      setGeneratorFeedback(`Added ${itemsToAdd.length} balanced movements${isFloorOnly ? ' (Floor Only)' : ''}.`);
    } else if (itemsToAdd.length === 0) {
      setGeneratorFeedback('No matching movements found for your current gear.');
    } else {
      setGeneratorFeedback('Unable to add generated workout right now.');
    }

    setTimeout(() => setGeneratorFeedback(''), 4000);
  };

  const hasActiveRoutineItems = Boolean(activeWorkout?.plannedItems && activeWorkout.plannedItems.length > 0);
  const rawPlannedItems = hasActiveRoutineItems
    ? activeWorkout.plannedItems
    : (draftWorkout?.queuedExercises || []);

  const plannedItems = rawPlannedItems.map((item, idx) => {
    const key = item?.cartId || `${item?.trackId || item?.id || 'ex'}-${idx}`;
    const overrideGroup = localSupersetGroups[key];
    return {
      ...item,
      _key: key,
      supersetGroupId: overrideGroup !== undefined ? overrideGroup : (item?.supersetGroupId ?? null)
    };
  });

  const {
    cardRows,
    createBlankRow,
    syncRowField,
    handleToggleSetType,
    handleToggleAssisted,
    handleChangeAssistanceType,
    handleAddSetRow,
    handleToggleDone,
    handleToggleFailure,
    completedSets,
    completedSetsCount
  } = useActiveWorkoutRows({
    activeWorkout,
    plannedItems,
    historySource,
    commitInlineSet,
    uncommitInlineSet,
    onUpdateSet,
    startTimer
  });

  const toggleDrawer = (drawerKey) => {
    setExpandedDrawers(prev => {
      if (prev[drawerKey]) {
        const copy = { ...prev };
        delete copy[drawerKey];
        return copy;
      }
      return { [drawerKey]: true };
    });
  };

  const startEditingCue = (exerciseKey, currentCue) => {
    setEditingCueKey(exerciseKey);
    setCueDraft(currentCue || '');
  };

  const cancelEditingCue = () => {
    setEditingCueKey(null);
    setCueDraft('');
  };

  const commitExerciseCue = (exerciseName, valueOverride) => {
    const nextText = (valueOverride !== undefined ? valueOverride : cueDraft).trim();
    if (onUpdateExerciseNote && exerciseName) {
      onUpdateExerciseNote(exerciseName, nextText);
    }
    setEditingCueKey(null);
    setCueDraft('');
  };

  const handleToggleSupersetWithNext = (idx) => {
    if (idx >= plannedItems.length - 1) return;
    const current = plannedItems[idx];
    const next = plannedItems[idx + 1];
    const currentKey = getExerciseKey(current, idx);
    const nextKey = getExerciseKey(next, idx + 1);

    const alreadyPaired =
      current.supersetGroupId &&
      next.supersetGroupId &&
      current.supersetGroupId === next.supersetGroupId;

    const newGroupId = alreadyPaired
      ? null
      : (current.supersetGroupId || next.supersetGroupId || `ss-${Date.now()}`);

    if (onToggleSupersetPair) {
      onToggleSupersetPair(idx, idx + 1, newGroupId);
      return;
    }

    setLocalSupersetGroups(prev => {
      const updated = { ...prev };
      if (alreadyPaired) {
        updated[nextKey] = null;
      } else {
        updated[currentKey] = newGroupId;
        updated[nextKey] = newGroupId;
      }
      return updated;
    });
  };

  const handleGetPreviousSet = (exerciseName, setIdx = 0, isWarmup = false) =>
    getPreviousSetForExercise(historySource, exerciseName, setIdx, isWarmup);

  const handleFinish = () => {
    let targetDate;
    if (workoutDate) {
      const [year, month, day] = workoutDate.split('-').map(Number);
      let hours = 0;
      let minutes = 0;
      let seconds = 0;

      if (workoutTime && workoutTime.includes(':')) {
        const [parsedHours, parsedMinutes] = workoutTime.split(':').map(Number);
        if (!isNaN(parsedHours)) hours = parsedHours;
        if (!isNaN(parsedMinutes)) minutes = parsedMinutes;
      } else {
        const localNow = new Date();
        hours = localNow.getHours();
        minutes = localNow.getMinutes();
        seconds = localNow.getSeconds();
      }
      targetDate = new Date(year, month - 1, day, hours, minutes, seconds);
    } else {
      targetDate = new Date();
    }

    const filteredSets = completedSets.filter(isCompletedSet);

    const sanitizedWorkout = sanitizeForFirebase({
      ...activeWorkout,
      includeWarmupsInVolume: countWarmupsInVolume,
      sets: filteredSets
    });
    finishWorkout(targetDate, sanitizedWorkout);
  };

  const handleConfirmClearRoutine = () => {
    if (onClearRoutine) {
      onClearRoutine();
    } else if (setActiveCircuit) {
      setActiveCircuit(null);
    }
    setConfirmingClearRoutine(false);
  };

  const handleConfirmClearCart = () => {
    if (clearRoutineChecklist) {
      clearRoutineChecklist();
    }
    setConfirmingClearCart(false);
  };

  const handleAdjustTimer = (deltaSeconds) => {
    if (typeof adjustTimer === 'function') {
      adjustTimer(deltaSeconds);
    }
  };

  const isTimerAtZero = (timerSeconds ?? 0) <= 0;
  const canAdjustTimer = typeof adjustTimer === 'function';

  const canFinishSession = completedSetsCount > 0 || roundTally > 0;

  const renderExerciseCard = (item, idx) => {
    const exerciseKey = getExerciseKey(item, idx);
    const exerciseName = item?.levelData?.name || item?.name || 'Unknown Exercise';
    const currentRest =
      item?.restDuration !== undefined
        ? item.restDuration
        : (item?.defaultRest !== undefined ? item.defaultRest : (activeWorkout?.restDuration || 90));

    const rows = cardRows[exerciseKey] || [createBlankRow(exerciseName, 0, currentRest, 'working')];
    const nextItem = plannedItems[idx + 1];
    const canPairWithNext = idx < plannedItems.length - 1;
    const isPairedWithNext =
      canPairWithNext &&
      item?.supersetGroupId &&
      nextItem?.supersetGroupId &&
      item.supersetGroupId === nextItem.supersetGroupId;

    const pinnedCue = (exerciseNotes && exerciseNotes[exerciseName]) || '';
    const isEditingCue = editingCueKey === exerciseKey;

    return (
      <div key={exerciseKey} className="space-y-2">
        <ExerciseCartCard
          item={item}
          idx={idx}
          exerciseKey={exerciseKey}
          rows={rows}
          pinnedCue={pinnedCue}
          isEditingCue={isEditingCue}
          cueDraft={cueDraft}
          expandedDrawers={expandedDrawers}
          historySource={historySource}
          activeWorkout={activeWorkout}
          setLoggingExercise={setLoggingExercise}
          getPreviousSetForExercise={handleGetPreviousSet}
          formatPreviousLabel={formatPreviousLabel}
          normalizeRepsBenchmark={normalizeRepsBenchmark}
          extractNumericReps={extractNumericReps}
          createBlankRow={createBlankRow}
          formatSecondsToMSS={formatSecondsToMSS}
          adjustPlannedItemLevel={adjustPlannedItemLevel}
          updatePlannedItemRest={updatePlannedItemRest}
          onRemoveFromCart={onRemoveFromCart}
          onStartEditingCue={startEditingCue}
          onCancelEditingCue={cancelEditingCue}
          onCueDraftChange={setCueDraft}
          onCommitExerciseCue={commitExerciseCue}
          onToggleDrawer={toggleDrawer}
          onToggleSetType={handleToggleSetType}
          onSyncRowField={syncRowField}
          onToggleFailure={handleToggleFailure}
          onToggleDone={handleToggleDone}
          onToggleAssisted={handleToggleAssisted}
          onChangeAssistanceType={handleChangeAssistanceType}
          onAddSetRow={handleAddSetRow}
          onOpenGuide={(ex) => setGuideExercise(ex)}
        />

        {/* Pair as Superset Toggle Between Adjacent Cards */}
        {canPairWithNext && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => handleToggleSupersetWithNext(idx)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border transition ${
                isPairedWithNext
                  ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/25'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-cyan-300 hover:border-cyan-500/30'
              }`}
            >
              {isPairedWithNext ? (
                <>
                  <Unlink className="w-3 h-3" /> Unlink Superset
                </>
              ) : (
                <>
                  <Link2 className="w-3 h-3" /> Pair as Superset
                </>
              )}
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderPlannedSections = () => {
    const sections = [];
    let i = 0;

    while (i < plannedItems.length) {
      const current = plannedItems[i];
      const groupId = current?.supersetGroupId;

      if (groupId) {
        const groupIndices = getSupersetGroupIndices(plannedItems, groupId);
        const lastIdx = groupIndices[groupIndices.length - 1];

        sections.push(
          <div
            key={`ss-group-${groupId}-${i}`}
            className="bg-slate-900/60 border border-cyan-500/30 border-l-4 border-l-cyan-500 rounded-2xl p-3 space-y-3"
          >
            <div className="flex items-center justify-between px-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                <Layers className="w-3.5 h-3.5" /> Superset Group ({groupIndices.length} exercises)
              </span>
              <span className="text-[10px] text-slate-400">
                Rest timer triggers after final exercise in round
              </span>
            </div>
            {groupIndices.map((gIdx) => renderExerciseCard(plannedItems[gIdx], gIdx))}
          </div>
        );

        i = lastIdx + 1;
      } else {
        sections.push(renderExerciseCard(current, i));
        i++;
      }
    }

    return sections;
  };

  const finishLabel = `Finish & Save Session (${completedSetsCount} ${completedSetsCount === 1 ? 'Set' : 'Sets'})`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-xl font-bold text-slate-100">{activeWorkout?.title || 'Active Workout'}</h2>
            <span className="text-xs font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
              {completedSetsCount} Checked Sets Ready
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Only checked sets are saved to history or Firestore. Unchecked planned sets are skipped.</p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative group">
            <div className="flex items-center bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus-within:border-emerald-500 transition shadow-inner">
              <Calendar className="w-4 h-4 text-emerald-400 mr-2.5 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Session Date</span>
                <span className="font-semibold text-slate-100">{formatFriendlyDate(workoutDate)}</span>
              </div>
              <input
                type="date"
                value={workoutDate}
                onChange={(e) => setWorkoutDate(e.target.value)}
                onClick={(e) => e.target.showPicker?.()}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                title="Change workout date"
              />
            </div>
          </div>

          <div className="relative group">
            <div className="flex items-center bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus-within:border-emerald-500 transition shadow-inner">
              <Clock className="w-4 h-4 text-amber-400 mr-2.5 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Time of Day</span>
                <span className="font-semibold text-slate-100">{formatFriendlyTime(workoutTime)}</span>
              </div>
              <input
                type="time"
                value={workoutTime}
                onChange={(e) => setWorkoutTime(e.target.value)}
                onClick={(e) => e.target.showPicker?.()}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                title="Change workout time"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleFinish}
            disabled={!canFinishSession}
            className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition ${
              canFinishSession
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>{finishLabel}</span>
          </button>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
            <TimerIcon className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400">Inter-Set Rest Timer</div>
            <div className="text-3xl font-mono font-bold text-slate-100">{formatTime(timerSeconds)}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => startTimer(60)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${activeWorkout?.restDuration === 60 ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold' : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'}`}
          >
            1:00
          </button>
          <button
            type="button"
            onClick={() => startTimer(90)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${activeWorkout?.restDuration === 90 ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold' : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'}`}
          >
            1:30
          </button>
          <button
            type="button"
            onClick={() => startTimer(180)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${activeWorkout?.restDuration === 180 ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold' : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'}`}
          >
            3:00
          </button>

          <div className="h-6 w-px bg-slate-800 mx-1" />

          <button
            type="button"
            onClick={() => handleAdjustTimer(-15)}
            disabled={!canAdjustTimer || isTimerAtZero}
            title="Subtract 15 seconds from active rest timer"
            className={`px-2.5 py-1.5 text-xs font-mono font-semibold rounded-lg border transition ${
              !canAdjustTimer || isTimerAtZero
                ? 'bg-slate-900 text-slate-600 border-slate-800/80 opacity-50 cursor-not-allowed'
                : 'bg-slate-800 hover:bg-slate-700 hover:border-amber-500/40 hover:text-amber-300 text-slate-200 border-slate-700'
            }`}
          >
            -15s
          </button>
          <button
            type="button"
            onClick={() => handleAdjustTimer(15)}
            disabled={!canAdjustTimer}
            title="Add 15 seconds to active rest timer"
            className={`px-2.5 py-1.5 text-xs font-mono font-semibold rounded-lg border transition ${
              !canAdjustTimer
                ? 'bg-slate-900 text-slate-600 border-slate-800/80 opacity-50 cursor-not-allowed'
                : 'bg-slate-800 hover:bg-slate-700 hover:border-amber-500/40 hover:text-amber-300 text-slate-200 border-slate-700'
            }`}
          >
            +15s
          </button>

          <div className="h-6 w-px bg-slate-800 mx-1" />

          <button
            type="button"
            onClick={toggleTimer}
            className={`p-2.5 rounded-xl font-bold transition ${
              timerActive ? 'bg-amber-500 text-slate-950' : 'bg-emerald-500 text-slate-950'
            }`}
          >
            {timerActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={resetTimer}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <CircuitTrackerCard
        activeCircuit={activeCircuit}
        roundTally={roundTally}
        handleCompleteRoundFastForward={handleCompleteRoundFastForward}
        handleToggleCircuitItem={handleToggleCircuitItem}
        confirmingClearRoutine={confirmingClearRoutine}
        setConfirmingClearRoutine={setConfirmingClearRoutine}
        handleConfirmClearRoutine={handleConfirmClearRoutine}
      />

      {!activeCircuit && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-col">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <CheckSquare className="w-4 h-4" />
                {hasActiveRoutineItems ? 'Active Routine Checklist' : 'Workout Cart'}
              </div>
              <span className="text-[11px] text-slate-400 mt-1">
                Inline sets open—tap SET badge for W/working, log with DONE, toggle F for failure, expand ••• for RPE/assistance/set notes, or pin form cues in each header.
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={handleGenerateBalancedWorkout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 transition"
                title="Generate a balanced 4–5 movement session from your last 7 logged workout days and available gear"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Auto-Build
              </button>

              <button
                type="button"
                onClick={() => setShowGearBar(prev => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition ${
                  showGearBar || isFloorOnly
                    ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-cyan-300 hover:border-cyan-500/30'
                }`}
                title="Override available equipment for this session"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                My Gear ({isFloorOnly ? 'Floor Only' : effectiveGear.length})
                {showGearBar ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>

              <button
                type="button"
                onClick={() => setCountWarmupsInVolume(prev => !prev)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition ${
                  countWarmupsInVolume
                    ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-amber-300 hover:border-amber-500/30'
                }`}
                title="Toggle whether warm-up (W) sets count toward session volume/set totals"
              >
                Warm-ups in Volume: {countWarmupsInVolume ? 'ON' : 'OFF'}
              </button>

              {plannedItems.length > 0 && (
                hasActiveRoutineItems ? (
                  !confirmingClearRoutine ? (
                    <button
                      type="button"
                      onClick={() => setConfirmingClearRoutine(true)}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-rose-400 text-xs font-bold rounded-lg border border-slate-700 transition"
                      title="Clear active routine without affecting logged sets or workout cart"
                    >
                      Clear Routine
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleConfirmClearRoutine}
                        className="px-3 py-1.5 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-bold rounded-lg border border-rose-500/40 transition flex items-center gap-1.5"
                      >
                        <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                        Confirm Clear Routine?
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmingClearRoutine(false)}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg border border-slate-700 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  )
                ) : !confirmingClearCart ? (
                  <button
                    type="button"
                    onClick={() => setConfirmingClearCart(true)}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-rose-400 text-xs font-bold rounded-lg border border-slate-700 transition"
                    title="Clear remaining workout cart without affecting logged sets"
                  >
                    Clear Cart
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleConfirmClearCart}
                      className="px-3 py-1.5 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-bold rounded-lg border border-rose-500/40 transition flex items-center gap-1.5"
                    >
                      <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                      Confirm Clear Cart?
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingClearCart(false)}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg border border-slate-700 transition"
                    >
                      Cancel
                    </button>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Collapsible "My Gear" Quick-Override Bar */}
          {showGearBar && (
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Available Equipment for Auto-Build
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickGearPreset('floor_only')}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold border transition ${
                      isFloorOnly
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-amber-300 hover:border-amber-500/30'
                    }`}
                  >
                    Floor Only
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickGearPreset('all')}
                    className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-900 text-slate-400 border border-slate-700 hover:text-emerald-300 hover:border-emerald-500/30 transition"
                  >
                    Select All
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {(EQUIPMENT_OPTIONS || []).map((opt) => {
                  const isChecked = effectiveGear.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleToggleGearItem(opt.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${
                        isChecked
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                          : 'bg-slate-900/80 text-slate-500 border-slate-800 hover:border-slate-700 hover:text-slate-300'
                      }`}
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded flex items-center justify-center border ${
                          isChecked
                            ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                            : 'border-slate-600 bg-slate-950'
                        }`}
                      >
                        {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </span>
                      {opt.label || opt.name || opt.id}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {generatorFeedback && (
            <div className="px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
              {generatorFeedback}
            </div>
          )}

          {plannedItems.length === 0 ? (
            <div className="p-8 text-center bg-slate-950/50 rounded-xl border border-slate-800/80 mt-2">
              <CheckSquare className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-slate-300 font-medium text-xs">Your workout cart is empty.</p>
              <p className="text-[11px] text-slate-500 mt-1 mb-4">
                Generate a balanced session from your recent training or browse Skill Pathways.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={handleGenerateBalancedWorkout}
                  className="inline-flex items-center gap-1.5 text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-2 rounded-xl shadow-lg shadow-emerald-500/20 transition"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Generate Balanced Workout
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab && setActiveTab('roadmap')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-xl border border-emerald-500/30 transition"
                >
                  View Skill Pathways <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 pt-1">
              {renderPlannedSections()}
            </div>
          )}
        </div>
      )}

      {/* Session Note (Ephemeral, saved with finished workout) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="session-note-input"
            className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block"
          >
            Session Note (Ephemeral — Saved With This Workout)
          </label>
          <input
            id="session-note-input"
            type="text"
            placeholder="Add session notes (e.g. felt great on scapular pulls, wrist slightly tight)..."
            value={sessionNotes ?? ''}
            onChange={(e) => setSessionNotes && setSessionNotes(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <button
          type="button"
          onClick={handleFinish}
          disabled={!canFinishSession}
          className={`w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl font-bold text-sm transition ${
            canFinishSession
              ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20'
              : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50'
          }`}
        >
          <Award className="w-5 h-5" />
          <span>{finishLabel}</span>
        </button>
      </div>

      {guideExercise && (
        <ExerciseGuideModal
          exercise={guideExercise}
          onClose={() => setGuideExercise(null)}
        />
      )}
    </div>
  );
}
