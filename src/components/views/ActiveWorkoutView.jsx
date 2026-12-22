import React, { useState, useEffect, useMemo } from 'react';
import {
  Timer as TimerIcon, CheckCircle, ChevronRight,
  Play, Pause, RotateCcw, Plus, Minus, Trash2, Award,
  Check, ChevronDown, X, ShieldAlert, Calendar, Clock,
  MoreHorizontal, Link2, Unlink, Flame, Layers, CheckSquare, ChevronUp,
  Pin
} from 'lucide-react';
import { LADDER_RUNGS, MASTER_PATHWAYS } from '../../data/constants';
import { checkIsPR } from '../../utils/prCalculator';

const BAND_RESISTANCE_RANGES = [
  '10–35 lbs (Light)',
  '30–60 lbs (Medium)',
  '50–120 lbs (Heavy)',
  '100–175 lbs (Extra Heavy)'
];
const FORM_RATINGS = ['Clean', 'Good', 'Struggled'];
const RPE_VALUES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function ActiveWorkoutView({
  activeWorkout,
  draftWorkout,
  finishWorkout,
  timerSeconds,
  formatTime,
  startTimer,
  toggleTimer,
  resetTimer,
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
  workoutHistory = []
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

  // Whether warm-up sets count toward total session tonnage/volume (default: excluded)
  const [countWarmupsInVolume, setCountWarmupsInVolume] = useState(false);

  // Local superset override map for on-the-fly pairing when parent doesn't supply onToggleSupersetPair
  const [localSupersetGroups, setLocalSupersetGroups] = useState({});

  // Track expanded `•••` drawer per row: key `${exerciseKey}-${setIdx}`
  const [expandedDrawers, setExpandedDrawers] = useState({});

  // Track inline Pinned Form Cue editing per exerciseKey
  const [editingCueKey, setEditingCueKey] = useState(null);
  const [cueDraft, setCueDraft] = useState('');

  // Inline card drafts keyed by exerciseKey -> array of row draft objects
  const [cardRows, setCardRows] = useState({});

  const commitInlineSet = onLogInlineSet || handleLogInlineSet || onCommitInlineSet || null;
  const uncommitInlineSet = onRemoveInlineSet || handleRemoveInlineSet || removeSet || null;

  const historySource = Array.isArray(workoutHistory) && workoutHistory.length > 0
    ? workoutHistory
    : (Array.isArray(pastWorkouts) ? pastWorkouts : []);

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

  const isWarmupSetRecord = (s) => Boolean(s?.setType === 'warmup' || s?.isWarmup === true);

  const normalizeRepsBenchmark = (rawValue) => {
    if (rawValue === null || rawValue === undefined) return '';
    const cleaned = String(rawValue)
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/\b(reps?|seconds?|secs?|attempts?)\s+(reps?|seconds?|secs?|attempts?)\b/gi, '$1');
    return cleaned;
  };

  const extractNumericReps = (value) => {
    if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
    const match = String(value ?? '').match(/-?\d+(\.\d+)?/);
    return match ? Number(match[0]) : 0;
  };

  const getPreviousSetForExercise = (exerciseName, setIdx = 0, isWarmup = false) => {
    if (!exerciseName || !Array.isArray(historySource)) return null;
    const matches = [];

    for (const session of historySource) {
      const sets = session?.sets || [];
      for (const s of sets) {
        if (s?.exerciseName === exerciseName && isWarmupSetRecord(s) === isWarmup) {
          matches.push(s);
        }
      }
    }

    if (matches.length === 0) return null;
    return matches[Math.min(setIdx, matches.length - 1)] || matches[matches.length - 1];
  };

  const formatPreviousLabel = (prevSet, isWarmup = false) => {
    if (!prevSet) return isWarmup ? 'Warm-up' : '—';
    const reps = normalizeRepsBenchmark(prevSet.repsOrHold ?? prevSet.reps ?? '');
    const weight = Number(prevSet.addedWeight ?? prevSet.weight ?? 0);
    if (!reps && !weight) return isWarmup ? 'Warm-up' : '—';
    const hasUnitWord = /\b(attempt|attempts|rep|reps|sec|secs|second|seconds|hold|holds)\b/i.test(reps);
    const repsText = reps ? (hasUnitWord ? reps : `${reps} reps`) : '';
    if (weight > 0) {
      return repsText ? `${repsText} × +${weight}` : `+${weight}`;
    }
    return repsText || (isWarmup ? 'Warm-up' : '—');
  };

  const getExerciseKey = (item, idx) => {
    const baseName = item?.levelData?.name || item?.name || 'exercise';
    return item?.cartId || `${item?.trackId || item?.id || baseName}-${idx}`;
  };

  const normalizeAssistanceFromLogged = (logged) => {
    const hasAssistance = Boolean(
      logged?.isAssisted ||
      logged?.assistanceType ||
      (logged?.bandAssistance && logged.bandAssistance !== 'None')
    );
    if (!hasAssistance) {
      return {
        isAssisted: false,
        assistanceType: 'Band',
        assistanceDetails: BAND_RESISTANCE_RANGES[0]
      };
    }
    const type = logged?.assistanceType === 'Machine' ? 'Machine' : 'Band';
    const details =
      logged?.assistanceDetails ??
      (type === 'Machine' ? '' : (logged?.bandAssistance || BAND_RESISTANCE_RANGES[0]));
    return {
      isAssisted: true,
      assistanceType: type,
      assistanceDetails: details
    };
  };

  const createBlankRow = (exerciseName, setIdx, fallbackRest, setType = 'working') => {
    const isWarmup = setType === 'warmup';
    const prev = getPreviousSetForExercise(exerciseName, setIdx, isWarmup);
    const prevAssist = normalizeAssistanceFromLogged(prev);
    const initialRpe = prev?.rpe !== undefined && prev?.rpe !== null ? Number(prev.rpe) : 7;
    return {
      id: `draft-${Date.now()}-${setIdx}-${Math.random().toString(36).slice(2, 7)}`,
      loggedSetId: null,
      setType: isWarmup ? 'warmup' : 'working',
      isWarmup,
      repsOrHold: '',
      addedWeight: '',
      isFailure: false,
      previousRpe: initialRpe === 10 ? 7 : initialRpe,
      done: false,
      completed: false,
      isAssisted: prevAssist.isAssisted,
      assistanceType: prevAssist.assistanceType,
      assistanceDetails: prevAssist.assistanceDetails,
      formRating: prev?.formRating || 'Clean',
      rpe: initialRpe,
      notes: '',
      restDuration: fallbackRest
    };
  };

  // Sync draft rows when plannedItems changes (adding a blank row if none exist)
  useEffect(() => {
    setCardRows(prev => {
      const next = { ...prev };
      plannedItems.forEach((item, idx) => {
        const key = getExerciseKey(item, idx);
        const exerciseName = item?.levelData?.name || item?.name || 'Unknown Exercise';
        const defaultRest = item?.restDuration ?? item?.defaultRest ?? activeWorkout?.restDuration ?? 90;

        if (!next[key] || next[key].length === 0) {
          const existingLoggedForExercise = (activeWorkout?.sets || []).filter(
            s => s && s.exerciseName === exerciseName && (s.completed === true || s.isDone === true || s.done === true)
          );
          if (existingLoggedForExercise.length > 0) {
            next[key] = existingLoggedForExercise.map((logged, lIdx) => {
              const assist = normalizeAssistanceFromLogged(logged);
              const loggedRpe = logged.rpe !== undefined && logged.rpe !== null ? Number(logged.rpe) : 7;
              const isFail = Boolean(logged.isFailure);
              const isWarmup = isWarmupSetRecord(logged);
              return {
                id: logged.id || `logged-${lIdx}`,
                loggedSetId: logged.id,
                setType: isWarmup ? 'warmup' : 'working',
                isWarmup,
                repsOrHold: normalizeRepsBenchmark(logged.repsOrHold ?? ''),
                addedWeight: logged.addedWeight ? String(logged.addedWeight) : '',
                isFailure: isFail,
                previousRpe: isFail ? 7 : (loggedRpe === 10 ? 7 : loggedRpe),
                done: true,
                completed: true,
                isAssisted: assist.isAssisted,
                assistanceType: assist.assistanceType,
                assistanceDetails: assist.assistanceDetails,
                formRating: logged.formRating || 'Clean',
                rpe: loggedRpe,
                notes: logged.notes || '',
                restDuration: defaultRest
              };
            });
          } else {
            next[key] = [createBlankRow(exerciseName, 0, defaultRest, 'working')];
          }
        }
      });
      return next;
    });
  }, [plannedItems.length]);

  const getSetTypeIndex = (rows, targetIdx, isWarmup) => {
    let count = 0;
    for (let i = 0; i < targetIdx; i++) {
      const r = rows[i];
      if (Boolean(r?.setType === 'warmup' || r?.isWarmup === true) === isWarmup) {
        count += 1;
      }
    }
    return count;
  };

  const materializeRowForCommit = (exerciseName, setTypeIdx, row, isWarmup) => {
    const currentReps = normalizeRepsBenchmark(row?.repsOrHold ?? '');
    if (currentReps.length > 0) {
      return {
        repsOrHold: currentReps,
        addedWeight: row?.addedWeight ?? ''
      };
    }

    const prevSet = getPreviousSetForExercise(exerciseName, setTypeIdx, isWarmup);
    const prevReps = normalizeRepsBenchmark(prevSet?.repsOrHold ?? prevSet?.reps ?? '');
    const materializedReps = prevReps || (isWarmup ? '1' : '0');

    const currentWeight = String(row?.addedWeight ?? '').trim();
    const prevWeight = prevSet?.addedWeight ?? prevSet?.weight;
    const materializedWeight = currentWeight.length > 0
      ? row.addedWeight
      : (prevWeight !== undefined && prevWeight !== null && Number(prevWeight) > 0 ? String(prevWeight) : '');

    return {
      repsOrHold: materializedReps,
      addedWeight: materializedWeight
    };
  };

  const buildSetPayload = (item, itemIndex, setTypeIdx, row, overridePatch = {}) => {
    const trackIdFallback = item?.trackId || item?.id;
    const track = MASTER_PATHWAYS.find(t => t.id === trackIdFallback);
    const exerciseName = item?.levelData?.name || item?.name || 'Unknown Exercise';
    const exerciseLevel = item?.levelData?.level || item?.level || '-';
    const merged = { ...row, ...overridePatch };

    const isWarmup = merged.setType === 'warmup' || merged.isWarmup === true;
    const setType = isWarmup ? 'warmup' : 'working';
    const prevSet = getPreviousSetForExercise(exerciseName, setTypeIdx, isWarmup);

    const normalizedReps = normalizeRepsBenchmark(merged.repsOrHold ?? '') ||
      normalizeRepsBenchmark(prevSet?.repsOrHold ?? prevSet?.reps ?? '') ||
      (isWarmup ? '1' : '0');

    const parsedWeight = merged.addedWeight !== ''
      ? (Number(merged.addedWeight) || 0)
      : (Number(prevSet?.addedWeight ?? prevSet?.weight ?? 0) || 0);

    const isAssisted = Boolean(merged.isAssisted);
    const assistanceType = isAssisted ? (merged.assistanceType || 'Band') : null;
    const assistanceDetails = isAssisted
      ? (assistanceType === 'Machine'
        ? (Number(merged.assistanceDetails) || 0)
        : (merged.assistanceDetails || BAND_RESISTANCE_RANGES[0]))
      : null;

    const rpeValue = merged.rpe !== undefined && merged.rpe !== null ? Number(merged.rpe) : 7;
    const isCompleted = merged.completed !== undefined ? Boolean(merged.completed) : Boolean(merged.done);

    return {
      id: merged.loggedSetId || row?.loggedSetId || `set-${Date.now()}-${itemIndex}-${setTypeIdx}`,
      trackId: track?.id || trackIdFallback || 'custom',
      exerciseName,
      level: exerciseLevel,
      setType,
      isWarmup,
      repsOrHold: normalizedReps,
      repsNumeric: extractNumericReps(normalizedReps),
      addedWeight: parsedWeight,
      isFailure: Boolean(merged.isFailure),
      done: isCompleted,
      completed: isCompleted,
      isDone: isCompleted,
      isAssisted,
      assistanceType,
      assistanceDetails,
      bandAssistance: isAssisted && assistanceType === 'Band' ? String(assistanceDetails) : 'None',
      formRating: merged.formRating || 'Clean',
      rpe: rpeValue,
      notes: merged.notes || '',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  };

  const upsertLoggedSet = (payload, wasAlreadyLogged) => {
    if (commitInlineSet) {
      commitInlineSet(payload);
    } else if (wasAlreadyLogged && onUpdateSet) {
      onUpdateSet(payload);
    }
  };

  const syncRowField = (item, itemIndex, exerciseKey, setIdx, field, value) => {
    const rows = cardRows[exerciseKey] || [];
    const currentRow = rows[setIdx];
    if (!currentRow) return;

    let nextRow;
    if (field === 'rpe') {
      const numericRpe = Number(value);
      nextRow = {
        ...currentRow,
        rpe: numericRpe,
        isFailure: false,
        previousRpe: numericRpe === 10
          ? (currentRow.previousRpe ?? 7)
          : numericRpe
      };
    } else if (field === 'repsOrHold') {
      nextRow = {
        ...currentRow,
        repsOrHold: normalizeRepsBenchmark(value)
      };
    } else {
      nextRow = { ...currentRow, [field]: value };
    }

    setCardRows(prev => {
      const nextRows = [...(prev[exerciseKey] || [])];
      if (!nextRows[setIdx]) return prev;
      nextRows[setIdx] = nextRow;
      return { ...prev, [exerciseKey]: nextRows };
    });

    if (nextRow.completed || nextRow.done) {
      const isWarmup = nextRow.setType === 'warmup' || nextRow.isWarmup === true;
      const setTypeIdx = getSetTypeIndex(rows, setIdx, isWarmup);
      const payload = buildSetPayload(item, itemIndex, setTypeIdx, nextRow, {
        done: true,
        completed: true
      });
      upsertLoggedSet(payload, Boolean(nextRow.loggedSetId));
    }
  };

  const handleToggleSetType = (item, itemIndex, exerciseKey, setIdx) => {
    const rows = cardRows[exerciseKey] || [];
    const row = rows[setIdx];
    if (!row) return;

    const currentlyWarmup = row.setType === 'warmup' || row.isWarmup === true;
    const nextIsWarmup = !currentlyWarmup;
    const nextSetType = nextIsWarmup ? 'warmup' : 'working';

    // When switching to warm-up (W), enforce mutual exclusion with FAIL (F) and restore non-10 RPE
    const restoredRpe = nextIsWarmup && row.isFailure
      ? (row.previousRpe !== undefined && row.previousRpe !== null && Number(row.previousRpe) !== 10
        ? Number(row.previousRpe)
        : 5)
      : row.rpe;

    const nextRow = {
      ...row,
      setType: nextSetType,
      isWarmup: nextIsWarmup,
      isFailure: nextIsWarmup ? false : row.isFailure,
      rpe: restoredRpe
    };

    setCardRows(prev => {
      const currentRows = [...(prev[exerciseKey] || [])];
      if (!currentRows[setIdx]) return prev;
      currentRows[setIdx] = nextRow;
      return { ...prev, [exerciseKey]: currentRows };
    });

    const isAlreadyCompleted = Boolean(nextRow.completed || nextRow.done || activeWorkout?.sets?.some(s => s?.id === nextRow.loggedSetId));
    if (isAlreadyCompleted) {
      const setTypeIdx = getSetTypeIndex(rows, setIdx, nextIsWarmup);
      const payload = buildSetPayload(item, itemIndex, setTypeIdx, nextRow, {
        setType: nextSetType,
        isWarmup: nextIsWarmup,
        isFailure: nextRow.isFailure,
        rpe: nextRow.rpe,
        done: true,
        completed: true
      });
      upsertLoggedSet(payload, Boolean(nextRow.loggedSetId));
    }
  };

  const handleToggleAssisted = (item, itemIndex, exerciseKey, setIdx) => {
    const rows = cardRows[exerciseKey] || [];
    const row = rows[setIdx];
    if (!row) return;

    const nextAssisted = !row.isAssisted;
    const nextType = row.assistanceType || 'Band';
    const nextDetails = row.assistanceDetails || (nextType === 'Machine' ? '' : BAND_RESISTANCE_RANGES[0]);

    const nextRow = {
      ...row,
      isAssisted: nextAssisted,
      assistanceType: nextType,
      assistanceDetails: nextDetails
    };

    setCardRows(prev => {
      const currentRows = [...(prev[exerciseKey] || [])];
      if (!currentRows[setIdx]) return prev;
      currentRows[setIdx] = nextRow;
      return { ...prev, [exerciseKey]: currentRows };
    });

    if (nextRow.completed || nextRow.done) {
      const isWarmup = nextRow.setType === 'warmup' || nextRow.isWarmup === true;
      const setTypeIdx = getSetTypeIndex(rows, setIdx, isWarmup);
      const payload = buildSetPayload(item, itemIndex, setTypeIdx, nextRow, {
        done: true,
        completed: true
      });
      upsertLoggedSet(payload, Boolean(nextRow.loggedSetId));
    }
  };

  const handleChangeAssistanceType = (item, itemIndex, exerciseKey, setIdx, nextType) => {
    const rows = cardRows[exerciseKey] || [];
    const row = rows[setIdx];
    if (!row) return;

    const nextDetails = nextType === 'Machine' ? '' : BAND_RESISTANCE_RANGES[0];
    const nextRow = {
      ...row,
      isAssisted: true,
      assistanceType: nextType,
      assistanceDetails: nextDetails
    };

    setCardRows(prev => {
      const currentRows = [...(prev[exerciseKey] || [])];
      if (!currentRows[setIdx]) return prev;
      currentRows[setIdx] = nextRow;
      return { ...prev, [exerciseKey]: currentRows };
    });

    if (nextRow.completed || nextRow.done) {
      const isWarmup = nextRow.setType === 'warmup' || nextRow.isWarmup === true;
      const setTypeIdx = getSetTypeIndex(rows, setIdx, isWarmup);
      const payload = buildSetPayload(item, itemIndex, setTypeIdx, nextRow, {
        done: true,
        completed: true
      });
      upsertLoggedSet(payload, Boolean(nextRow.loggedSetId));
    }
  };

  const handleAddSetRow = (exerciseKey, exerciseName, restDuration) => {
    setCardRows(prev => {
      const rows = [...(prev[exerciseKey] || [])];
      const workingCount = rows.filter(r => !(r?.setType === 'warmup' || r?.isWarmup === true)).length;
      rows.push(createBlankRow(exerciseName, workingCount, restDuration, 'working'));
      return { ...prev, [exerciseKey]: rows };
    });
  };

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

  const shouldStartSupersetTimer = (itemIndex, setIdx, completedOverrides = {}) => {
    const item = plannedItems[itemIndex];
    const groupId = item?.supersetGroupId;
    if (!groupId) return true;

    const groupIndices = plannedItems
      .map((it, i) => (it.supersetGroupId === groupId ? i : -1))
      .filter(i => i !== -1);

    const lastIndexInGroup = groupIndices[groupIndices.length - 1];
    if (itemIndex !== lastIndexInGroup) {
      return false;
    }

    const earlierComplete = groupIndices.slice(0, -1).every(gIdx => {
      const gItem = plannedItems[gIdx];
      const gKey = getExerciseKey(gItem, gIdx);
      const gRows = cardRows[gKey] || [];
      const completedCount = gRows.filter((r, rIdx) => {
        const overrideKey = `${gKey}-${rIdx}`;
        if (overrideKey in completedOverrides) return completedOverrides[overrideKey];
        return Boolean(r.completed ?? r.done);
      }).length;
      return completedCount > setIdx;
    });

    return earlierComplete;
  };

  const handleToggleDone = (item, itemIndex, setIdx) => {
    const exerciseKey = getExerciseKey(item, itemIndex);
    const exerciseName = item?.levelData?.name || item?.name || 'Unknown Exercise';
    const restDuration = item?.restDuration ?? item?.defaultRest ?? activeWorkout?.restDuration ?? 90;

    const rows = cardRows[exerciseKey] || [];
    const row = rows[setIdx];
    if (!row) return;

    const isCurrentlyDone = Boolean(row.completed ?? row.done);
    const nextDone = !isCurrentlyDone;

    if (!nextDone) {
      const targetId = row.loggedSetId || row.id;
      setCardRows(prev => {
        const currentRows = [...(prev[exerciseKey] || [])];
        if (!currentRows[setIdx]) return prev;
        currentRows[setIdx] = {
          ...currentRows[setIdx],
          done: false,
          completed: false,
          loggedSetId: null
        };
        return { ...prev, [exerciseKey]: currentRows };
      });

      if (targetId && uncommitInlineSet) {
        uncommitInlineSet(targetId);
      }
      return;
    }

    const isWarmup = row.setType === 'warmup' || row.isWarmup === true;
    const setTypeIdx = getSetTypeIndex(rows, setIdx, isWarmup);
    const materialized = materializeRowForCommit(exerciseName, setTypeIdx, row, isWarmup);
    const wasAlreadyLogged = Boolean(row.loggedSetId);
    const payload = buildSetPayload(item, itemIndex, setTypeIdx, row, {
      setType: isWarmup ? 'warmup' : 'working',
      isWarmup,
      repsOrHold: materialized.repsOrHold,
      addedWeight: materialized.addedWeight,
      done: true,
      completed: true
    });

    setCardRows(prev => {
      const currentRows = [...(prev[exerciseKey] || [])];
      if (!currentRows[setIdx]) return prev;
      currentRows[setIdx] = {
        ...currentRows[setIdx],
        repsOrHold: materialized.repsOrHold,
        addedWeight: materialized.addedWeight,
        done: true,
        completed: true,
        loggedSetId: payload.id
      };
      return { ...prev, [exerciseKey]: currentRows };
    });

    upsertLoggedSet(payload, wasAlreadyLogged);

    if (startTimer && shouldStartSupersetTimer(itemIndex, setIdx, { [`${exerciseKey}-${setIdx}`]: true })) {
      startTimer(restDuration);
    }
  };

  const handleToggleFailure = (item, itemIndex, setIdx) => {
    const exerciseKey = getExerciseKey(item, itemIndex);
    const exerciseName = item?.levelData?.name || item?.name || 'Unknown Exercise';
    const rows = cardRows[exerciseKey] || [];
    const row = rows[setIdx];
    if (!row) return;

    const currentlyFailure = Boolean(row.isFailure);
    let nextRow;

    if (currentlyFailure) {
      const isWarmup = row.setType === 'warmup' || row.isWarmup === true;
      const setTypeIdx = getSetTypeIndex(rows, setIdx, isWarmup);
      const restoredRpe = row.previousRpe !== undefined && row.previousRpe !== null && Number(row.previousRpe) !== 10
        ? Number(row.previousRpe)
        : 7;
      nextRow = {
        ...row,
        isFailure: false,
        rpe: restoredRpe
      };

      setCardRows(prev => {
        const currentRows = [...(prev[exerciseKey] || [])];
        if (!currentRows[setIdx]) return prev;
        currentRows[setIdx] = nextRow;
        return { ...prev, [exerciseKey]: currentRows };
      });

      if (nextRow.completed || nextRow.done) {
        const payload = buildSetPayload(item, itemIndex, setTypeIdx, nextRow, {
          done: true,
          completed: true
        });
        upsertLoggedSet(payload, Boolean(nextRow.loggedSetId));
      }
    } else {
      // Failure (F) automatically exits warm-up (W) and converts row to a working set
      const setTypeIdx = getSetTypeIndex(rows, setIdx, false);
      const priorRpe = row.rpe !== undefined && row.rpe !== null && Number(row.rpe) !== 10
        ? Number(row.rpe)
        : (row.previousRpe ?? 7);

      const materialized = materializeRowForCommit(exerciseName, setTypeIdx, row, false);
      const wasAlreadyLogged = Boolean(row.loggedSetId);
      const payload = buildSetPayload(item, itemIndex, setTypeIdx, row, {
        setType: 'working',
        isWarmup: false,
        repsOrHold: materialized.repsOrHold,
        addedWeight: materialized.addedWeight,
        isFailure: true,
        previousRpe: priorRpe,
        rpe: 10,
        done: true,
        completed: true
      });

      nextRow = {
        ...row,
        setType: 'working',
        isWarmup: false,
        repsOrHold: materialized.repsOrHold,
        addedWeight: materialized.addedWeight,
        isFailure: true,
        previousRpe: priorRpe,
        rpe: 10,
        done: true,
        completed: true,
        loggedSetId: payload.id
      };

      setCardRows(prev => {
        const currentRows = [...(prev[exerciseKey] || [])];
        if (!currentRows[setIdx]) return prev;
        currentRows[setIdx] = nextRow;
        return { ...prev, [exerciseKey]: currentRows };
      });

      upsertLoggedSet(payload, wasAlreadyLogged);
    }
  };

  const formatFriendlyDate = (dateString) => {
    if (!dateString) return '';
    const [year, month, day] = dateString.split('-').map(Number);
    if (!year || !month || !day) return dateString;
    const date = new Date(year, month - 1, day);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatFriendlyTime = (timeString) => {
    if (!timeString) return 'Select Time';
    const [hStr, mStr] = timeString.split(':');
    let hours = parseInt(hStr, 10);
    const minutes = mStr || '00';
    if (isNaN(hours)) return timeString;
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${hours}:${minutes} ${ampm}`;
  };

  const formatSecondsToMSS = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const sanitizeForFirebase = (data) => {
    if (data === undefined) return null;
    if (data === null || typeof data !== 'object') return data;
    if (Array.isArray(data)) return data.map(item => sanitizeForFirebase(item));
    const sanitized = {};
    for (const key of Object.keys(data)) {
      const val = data[key];
      sanitized[key] = val === undefined ? null : sanitizeForFirebase(val);
    }
    return sanitized;
  };

  // Single source of truth for display: activeWorkout.sets (completed !== false) + optimistic inline-completed rows
  const completedSets = useMemo(() => {
    const rawSets = Array.isArray(activeWorkout?.sets) ? activeWorkout.sets : [];
    const hydratedSets = rawSets.filter(s => s && s.completed !== false);
    const byId = new Map();

    hydratedSets.forEach((s, i) => {
      const key = s.id || `hydrated-${i}`;
      const isWarmup = isWarmupSetRecord(s);
      byId.set(key, {
        ...s,
        setType: isWarmup ? 'warmup' : 'working',
        isWarmup,
        completed: true
      });
    });

    plannedItems.forEach((item, itemIdx) => {
      const exerciseKey = getExerciseKey(item, itemIdx);
      const rows = cardRows[exerciseKey] || [];
      let workingSetIdx = 0;
      let warmupSetIdx = 0;
      rows.forEach((row) => {
        const isWarmup = row?.setType === 'warmup' || row?.isWarmup === true;
        const setTypeIdx = isWarmup ? warmupSetIdx : workingSetIdx;
        if (row && (row.completed === true || row.done === true)) {
          const payload = buildSetPayload(item, itemIdx, setTypeIdx, row, {
            setType: isWarmup ? 'warmup' : 'working',
            isWarmup,
            done: true,
            completed: true
          });
          if (!byId.has(payload.id)) {
            byId.set(payload.id, payload);
          }
        }
        if (isWarmup) {
          warmupSetIdx += 1;
        } else {
          workingSetIdx += 1;
        }
      });
    });

    return Array.from(byId.values());
  }, [activeWorkout?.sets, cardRows, plannedItems]);

  const completedSetsCount = completedSets.length;
  const workingSetsCount = useMemo(
    () => completedSets.filter(s => !isWarmupSetRecord(s)).length,
    [completedSets]
  );
  const countedSetsCount = countWarmupsInVolume ? completedSetsCount : workingSetsCount;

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

    const filteredSets = completedSets.filter(s => s && s.completed !== false);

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

  const canFinishSession = completedSetsCount > 0 || roundTally > 0;

  const renderExerciseCard = (item, idx) => {
    const exerciseKey = getExerciseKey(item, idx);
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

    const rows = cardRows[exerciseKey] || [createBlankRow(exerciseName, 0, currentRest, 'working')];
    const isInSuperset = Boolean(item?.supersetGroupId);
    const nextItem = plannedItems[idx + 1];
    const canPairWithNext = idx < plannedItems.length - 1;
    const isPairedWithNext =
      canPairWithNext &&
      item?.supersetGroupId &&
      nextItem?.supersetGroupId &&
      item.supersetGroupId === nextItem.supersetGroupId;

    const pinnedCue = (exerciseNotes && exerciseNotes[exerciseName]) || '';
    const isEditingCue = editingCueKey === exerciseKey;

    let runningWorkingSetNumber = 0;
    let runningWarmupSetIndex = 0;

    return (
      <div key={exerciseKey} className="space-y-2">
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
                  onChange={(e) => setCueDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      commitExerciseCue(exerciseName, e.currentTarget.value);
                    } else if (e.key === 'Escape') {
                      e.preventDefault();
                      cancelEditingCue();
                    }
                  }}
                  onBlur={(e) => commitExerciseCue(exerciseName, e.currentTarget.value)}
                  placeholder="Hollow body, depressed scapula..."
                  className="flex-1 bg-slate-950/90 border border-amber-500/40 focus:border-amber-400 rounded-md px-2 py-1 text-xs text-slate-100 focus:outline-none"
                />
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    commitExerciseCue(exerciseName, cueDraft);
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
                onClick={() => startEditingCue(exerciseKey, pinnedCue)}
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
                onClick={() => startEditingCue(exerciseKey, '')}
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

              {rows.map((row, sIdx) => {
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
                const currentRpe = row.rpe ?? 7;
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
                  <div key={row.id || sIdx} className="space-y-1.5">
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
                          onClick={() => handleToggleSetType(item, idx, exerciseKey, sIdx)}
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

                      <div className={`text-xs truncate ${isWarmup && !prevSet ? 'text-amber-400/70 italic' : 'text-slate-500'}`} title={prevLabel}>
                        {prevLabel}
                      </div>

                      <input
                        type="text"
                        inputMode="numeric"
                        value={row.repsOrHold}
                        placeholder={prevRepsPlaceholder}
                        title={row.repsOrHold || prevRepsPlaceholder}
                        onChange={(e) => syncRowField(item, idx, exerciseKey, sIdx, 'repsOrHold', e.target.value)}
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
                        onChange={(e) => syncRowField(item, idx, exerciseKey, sIdx, 'addedWeight', e.target.value)}
                        className={`w-full bg-slate-950 border rounded-lg px-2 py-1.5 text-xs font-mono text-center focus:outline-none transition ${
                          isDone && String(row.addedWeight ?? '').trim().length > 0
                            ? 'border-emerald-500/40 text-slate-100 font-semibold focus:border-emerald-400'
                            : 'border-slate-800 text-slate-100 placeholder:text-slate-600 focus:border-emerald-500'
                        }`}
                      />

                      <div className="flex justify-center">
                        <button
                          type="button"
                          onClick={() => handleToggleFailure(item, idx, sIdx)}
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
                          onClick={() => handleToggleDone(item, idx, sIdx)}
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
                          onClick={() => toggleDrawer(drawerKey)}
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
                                  onClick={() => syncRowField(item, idx, exerciseKey, sIdx, 'rpe', n)}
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
                                  onClick={() => syncRowField(item, idx, exerciseKey, sIdx, 'formRating', rating)}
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
                              onClick={() => handleToggleAssisted(item, idx, exerciseKey, sIdx)}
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
                          <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-2.5 space-y-2">
                            <div className="flex items-center gap-1.5">
                              {['Band', 'Machine'].map((mode) => (
                                <button
                                  key={mode}
                                  type="button"
                                  onClick={() => handleChangeAssistanceType(item, idx, exerciseKey, sIdx, mode)}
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
                                onChange={(e) => syncRowField(item, idx, exerciseKey, sIdx, 'assistanceDetails', e.target.value)}
                                placeholder="Counterweight assistance (lbs)"
                                className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-200 focus:outline-none"
                              />
                            ) : (
                              <select
                                value={row.assistanceDetails || BAND_RESISTANCE_RANGES[0]}
                                onChange={(e) => syncRowField(item, idx, exerciseKey, sIdx, 'assistanceDetails', e.target.value)}
                                className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none"
                              >
                                {BAND_RESISTANCE_RANGES.map((range) => (
                                  <option key={range} value={range}>
                                    {range}
                                  </option>
                                ))}
                              </select>
                            )}
                          </div>
                        )}

                        {/* Set Note (tied to this specific set) */}
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                            Set Note ({isWarmup ? 'Warm-up W' : `Working Set #${workingSetNumber}`})
                          </span>
                          <input
                            type="text"
                            value={row.notes}
                            onChange={(e) => syncRowField(item, idx, exerciseKey, sIdx, 'notes', e.target.value)}
                            placeholder="Set note (cues, elbow/wrist feedback, tempo)..."
                            className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Add Set Button + Manual Modal Link */}
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => handleAddSetRow(exerciseKey, exerciseName, currentRest)}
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
        const groupIndices = [i];
        let j = i + 1;
        while (j < plannedItems.length && plannedItems[j]?.supersetGroupId === groupId) {
          groupIndices.push(j);
          j++;
        }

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

        i = j;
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

        <div className="flex items-center gap-2">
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

      {activeCircuit && activeCircuit.items && (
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
      )}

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

          {plannedItems.length === 0 ? (
            <div className="p-8 text-center bg-slate-950/50 rounded-xl border border-slate-800/80 mt-2">
              <CheckSquare className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-slate-300 font-medium text-xs">Your workout cart is empty.</p>
              <p className="text-[11px] text-slate-500 mt-1 mb-4">Go to the Skills Pathway to add exercises!</p>
              <button
                type="button"
                onClick={() => setActiveTab && setActiveTab('roadmap')}
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-xl border border-emerald-500/30 transition"
              >
                View Skill Pathways <ChevronRight className="w-3.5 h-3.5" />
              </button>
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
    </div>
  );
}
