import React, { useEffect } from 'react';
import { AlertTriangle, Calendar, Dumbbell, Layers, Trash2, X } from 'lucide-react';

/**
 * Safely converts Firestore Timestamps, Date instances, ISO strings, or epoch values
 * into a Date instance (or null if invalid/missing).
 */
function parseDateValue(rawDate) {
  if (!rawDate) return null;

  let parsedDate = null;

  if (typeof rawDate?.toDate === 'function') {
    parsedDate = rawDate.toDate();
  } else if (rawDate instanceof Date) {
    parsedDate = rawDate;
  } else if (typeof rawDate === 'number') {
    parsedDate = new Date(rawDate);
  } else if (typeof rawDate === 'string') {
    const trimmed = rawDate.trim();
    if (!trimmed) return null;

    // Handle YYYY-MM-DD date-only strings in local time so they do not shift by a day
    const isoDateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
    if (isoDateOnlyMatch) {
      const year = Number(isoDateOnlyMatch[1]);
      const month = Number(isoDateOnlyMatch[2]) - 1;
      const day = Number(isoDateOnlyMatch[3]);
      parsedDate = new Date(year, month, day);
    } else {
      parsedDate = new Date(trimmed);
    }
  }

  if (!parsedDate || Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  return parsedDate;
}

/**
 * Checks whether a raw date value carries explicit time information.
 */
function hasExplicitTime(rawDate) {
  if (!rawDate) return false;
  if (typeof rawDate?.toDate === 'function' || rawDate instanceof Date || typeof rawDate === 'number') {
    return true;
  }
  if (typeof rawDate === 'string') {
    const trimmed = rawDate.trim();
    if (!trimmed || /^(\d{4})-(\d{2})-(\d{2})$/.test(trimmed)) {
      return false;
    }
    return /[T\s]\d{1,2}:\d{2}/.test(trimmed);
  }
  return false;
}

/**
 * Formats a workout date (such as "Dec 11, 2026") and appends time when available
 * from workout.date or workout.createdAt (such as "Dec 11, 2026 • 1:14 PM").
 */
function formatWorkoutDate(rawDate, fallbackCreatedAt) {
  const parsedDate = parseDateValue(rawDate) ?? parseDateValue(fallbackCreatedAt);
  if (!parsedDate) return 'Date unavailable';

  const dateLabel = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsedDate);

  const shouldIncludeTime = hasExplicitTime(rawDate) || hasExplicitTime(fallbackCreatedAt);
  if (!shouldIncludeTime) {
    return dateLabel;
  }

  const timeSource = hasExplicitTime(rawDate) ? parseDateValue(rawDate) : parseDateValue(fallbackCreatedAt);
  if (!timeSource) return dateLabel;

  const timeLabel = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(timeSource);

  return `${dateLabel} • ${timeLabel}`;
}

/**
 * Computes total completed sets including any circuit round tallies.
 */
function getCompletedSetCount(workout) {
  const baseSets = Array.isArray(workout?.sets) ? workout.sets.length : 0;
  const roundTally =
    typeof workout?.roundTally === 'number' && Number.isFinite(workout.roundTally) && workout.roundTally > 0
      ? workout.roundTally
      : 0;

  return baseSets + roundTally;
}

/**
 * Extracts a summary list of exercises and set counts from `workout.sets`
 * (or falls back to `workout.exercises` when `workout.sets` is absent).
 */
function getExerciseSummary(workout) {
  if (Array.isArray(workout?.sets) && workout.sets.length > 0) {
    const countsByName = new Map();

    for (const setEntry of workout.sets) {
      const rawName = setEntry?.exerciseName ?? setEntry?.name;
      const exerciseName = typeof rawName === 'string' ? rawName.trim() : '';
      if (!exerciseName) continue;

      countsByName.set(exerciseName, (countsByName.get(exerciseName) ?? 0) + 1);
    }

    return Array.from(countsByName.entries()).map(([name, count]) => ({
      name,
      count,
    }));
  }

  if (Array.isArray(workout?.exercises) && workout.exercises.length > 0) {
    return workout.exercises
      .map((exercise) => {
        const rawName = exercise?.name ?? exercise?.exerciseName;
        const name = typeof rawName === 'string' ? rawName.trim() : '';
        if (!name) return null;

        const count = Array.isArray(exercise?.sets)
          ? exercise.sets.length
          : typeof exercise?.setCount === 'number' && Number.isFinite(exercise.setCount) && exercise.setCount > 0
            ? exercise.setCount
            : 0;

        return { name, count };
      })
      .filter(Boolean);
  }

  return [];
}

export default function DeleteWorkoutModal({
  isOpen,
  workout,
  onConfirm,
  onCancel,
  isDeleting = false,
}) {
  useEffect(() => {
    if (!isOpen || !workout) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isDeleting) {
        onCancel?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, workout, onCancel, isDeleting]);

  if (!isOpen || !workout) {
    return null;
  }

  const title =
    typeof workout.title === 'string' && workout.title.trim().length > 0
      ? workout.title.trim()
      : 'Completed Workout Session';

  const formattedDate = formatWorkoutDate(workout.date, workout.createdAt);
  const totalSets = getCompletedSetCount(workout);
  const baseSetCount = Array.isArray(workout.sets) ? workout.sets.length : 0;
  const hasCircuitRounds =
    typeof workout.roundTally === 'number' && Number.isFinite(workout.roundTally) && workout.roundTally > 0;
  const exercises = getExerciseSummary(workout);

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget && !isDeleting) {
      onCancel?.();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-workout-modal-title"
      aria-describedby="delete-workout-modal-description"
      onClick={handleBackdropClick}
    >
      <div className="bg-slate-900 border border-rose-500/30 rounded-2xl max-w-md w-full p-6 shadow-2xl text-slate-100">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 border border-rose-500/30">
              <AlertTriangle className="h-5 w-5 text-rose-400" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="delete-workout-modal-title"
                className="text-lg font-bold tracking-tight text-white"
              >
                Delete Workout Entry?
              </h2>
              <p className="text-xs font-medium text-rose-400">
                Permanent action &bull; Cannot be undone
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors disabled:opacity-50 disabled:pointer-events-none"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Warning Copy */}
        <p
          id="delete-workout-modal-description"
          className="mt-4 text-sm leading-relaxed text-slate-300"
        >
          This will permanently remove this session and its logged sets from your lifetime calisthenics history.
        </p>

        {/* Workout Summary Box */}
        <div className="mt-4 rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-3">
          <div className="flex items-start gap-2.5">
            <Dumbbell className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Workout Title
              </span>
              <span className="block text-sm font-semibold text-white break-words">
                {title}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-800/80">
            <div className="flex items-start gap-2">
              <Calendar className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Date
                </span>
                <span className="block text-sm font-medium text-slate-200">
                  {formattedDate}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Layers className="h-4 w-4 text-rose-400 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Completed Sets
                </span>
                <span className="block text-sm font-semibold text-white">
                  {totalSets} {totalSets === 1 ? 'set' : 'sets'}
                </span>
                {hasCircuitRounds && (
                  <span className="block text-[11px] text-amber-300/90">
                    {baseSetCount} logged + {workout.roundTally} rounds
                  </span>
                )}
              </div>
            </div>
          </div>

          {exercises.length > 0 && (
            <div className="pt-2 border-t border-slate-800/80">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                EXERCISES PERFORMED
              </span>
              <div className="flex flex-wrap gap-1.5">
                {exercises.map((exercise) => (
                  <span
                    key={exercise.name}
                    className="bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold px-2.5 py-1 rounded-lg"
                  >
                    {exercise.count > 0 ? `${exercise.count}x ${exercise.name}` : exercise.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors disabled:opacity-50 disabled:pointer-events-none"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => onConfirm?.(workout)}
            disabled={isDeleting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-bold shadow-lg shadow-rose-950/50 transition-colors disabled:opacity-60 disabled:pointer-events-none"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>{isDeleting ? 'Deleting...' : 'Permanently Delete'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
