import React, { useEffect, useMemo } from 'react';
import { EXERCISE_GUIDES } from '../../data/exerciseGuides';

function normalizeKey(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

function resolveGuide(exercise, guidesMap) {
  if (!exercise || typeof exercise !== 'object') return {};
  if (!guidesMap || typeof guidesMap !== 'object') {
    return exercise.guide || exercise || {};
  }

  const candidateNames = [
    exercise.name,
    exercise.guideKey,
    exercise.slug,
    exercise.id,
  ].filter((v) => typeof v === 'string' && v.trim().length > 0);

  for (const key of candidateNames) {
    if (Object.prototype.hasOwnProperty.call(guidesMap, key) && guidesMap[key]) {
      return guidesMap[key];
    }
  }

  const normalizedCandidates = new Set(candidateNames.map(normalizeKey));
  for (const [entryKey, entryValue] of Object.entries(guidesMap)) {
    if (normalizedCandidates.has(normalizeKey(entryKey)) && entryValue) {
      return entryValue;
    }
    if (
      entryValue &&
      typeof entryValue === 'object' &&
      normalizedCandidates.has(normalizeKey(entryValue.name))
    ) {
      return entryValue;
    }
  }

  return exercise.guide || exercise || {};
}

function toStringList(value) {
  if (!value) return [];
  const arr = Array.isArray(value) ? value : [value];
  return arr
    .map((item) => {
      if (typeof item === 'string') return item.trim();
      if (item && typeof item === 'object') {
        return (
          item.text ||
          item.cue ||
          item.pitfall ||
          item.description ||
          item.label ||
          item.name ||
          ''
        )
          .toString()
          .trim();
      }
      return '';
    })
    .filter(Boolean);
}

function toMuscleLabels(value) {
  if (!value) return [];
  const arr = Array.isArray(value) ? value : [value];
  return arr
    .map((item) => {
      if (typeof item === 'string') return item.trim();
      if (item && typeof item === 'object') {
        const label = (item.name || item.muscle || item.label || '').toString().trim();
        const role = item.role ? ` (${item.role})` : '';
        return label ? `${label}${role}` : '';
      }
      return '';
    })
    .filter(Boolean);
}

function toExecutionSteps(value) {
  if (!value) return [];
  const arr = Array.isArray(value) ? value : [value];
  return arr
    .map((step, index) => {
      if (typeof step === 'string') {
        const trimmed = step.trim();
        if (!trimmed) return null;
        return { title: `Step ${index + 1}`, description: trimmed };
      }
      if (step && typeof step === 'object') {
        const title = (step.phase || step.title || step.name || `Step ${index + 1}`)
          .toString()
          .trim();
        const description = (
          step.instruction ||
          step.text ||
          step.description ||
          step.cue ||
          ''
        )
          .toString()
          .trim();
        if (!description && !title) return null;
        return { title, description };
      }
      return null;
    })
    .filter(Boolean);
}

function formatSetupText(value) {
  if (!value) return '';
  if (typeof value === 'string') return value.trim();
  if (Array.isArray(value)) return toStringList(value).join(' ');
  if (typeof value === 'object') {
    return (value.summary || value.text || value.description || '').toString().trim();
  }
  return '';
}

function formatTendonFlags(guide, exercise) {
  const raw =
    guide.tendonIntensity ??
    guide.tendonFlags ??
    guide.tendonLoad ??
    guide.jointStress ??
    exercise.tendonIntensity ??
    exercise.tendonFlags ??
    exercise.tendonLoad ??
    exercise.jointStress;

  if (!raw) return [];
  if (typeof raw === 'string') {
    return raw.trim() ? [raw.trim()] : [];
  }
  if (Array.isArray(raw)) {
    return toStringList(raw);
  }
  if (typeof raw === 'object') {
    return Object.entries(raw)
      .filter(([, level]) => Boolean(level))
      .map(([area, level]) => `${area}: ${level}`);
  }
  return [];
}

export default function ExerciseGuideModal({ exercise, onClose }) {
  useEffect(() => {
    if (!exercise) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [exercise, onClose]);

  const guide = useMemo(
    () => resolveGuide(exercise, EXERCISE_GUIDES),
    [exercise]
  );

  if (!exercise) return null;

  const level = exercise.level ?? guide.level;
  const name = (exercise.name || guide.name || 'Exercise Guide').toString().trim();
  const target = (exercise.target || guide.target || 'Standard').toString().trim();
  const isIsometric = Boolean(exercise.isIsometric ?? guide.isIsometric);
  const defaultRest = exercise.defaultRest ?? guide.defaultRest ?? 90;
  const focus = (exercise.focus || guide.focus || '').toString().trim();

  const equipmentList = toStringList(
    guide.equipment ?? exercise.equipment ?? guide.gear ?? exercise.gear
  );
  const tendonFlags = formatTendonFlags(guide, exercise);

  const primaryMuscles = toMuscleLabels(
    guide.engagement ?? guide.primaryMuscles ?? exercise.primaryMuscles ?? exercise.muscles
  );

  const setupText =
    formatSetupText(guide.setup) ||
    formatSetupText(exercise.setup) ||
    formatSetupText(guide.summary) ||
    formatSetupText(exercise.summary);

  const executionSteps = toExecutionSteps(
    guide.execution?.length ? guide.execution : exercise.execution
  );

  const cues = toStringList(
    guide.cues?.length ? guide.cues : exercise.cues
  );
  const pitfalls = toStringList(
    guide.pitfalls?.length ? guide.pitfalls : exercise.pitfalls
  );

  const fallbackSummary =
    !setupText && executionSteps.length === 0 && cues.length === 0 && pitfalls.length === 0
      ? `Perform ${name} with controlled tempo, full range of motion, and braced core tension targeting ${target.toLowerCase()}.`
      : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${name} guide`}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl text-zinc-100 p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white bg-zinc-800/60 hover:bg-zinc-800 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header Badge & Title */}
        <div className="mb-6 pr-8">
          {level && (
            <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider text-amber-400 uppercase bg-amber-400/10 rounded-full border border-amber-400/20">
              Level {level} Movement
            </span>
          )}
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
            {name}
          </h2>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6 p-4 bg-zinc-800/40 rounded-xl border border-zinc-800">
          <div>
            <span className="block text-xs font-medium text-zinc-400 uppercase">Target</span>
            <span className="text-sm font-bold text-amber-400">{target}</span>
          </div>
          <div>
            <span className="block text-xs font-medium text-zinc-400 uppercase">Type</span>
            <span className="text-sm font-semibold text-zinc-200">
              {isIsometric ? 'Isometric Hold' : 'Dynamic Reps'}
            </span>
          </div>
          <div>
            <span className="block text-xs font-medium text-zinc-400 uppercase">Default Rest</span>
            <span className="text-sm font-semibold text-zinc-200">{defaultRest}s</span>
          </div>
        </div>

        {/* Equipment & Tendon Intensity Flags */}
        {(equipmentList.length > 0 || tendonFlags.length > 0) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {equipmentList.length > 0 && (
              <div className="p-3.5 bg-zinc-800/30 rounded-xl border border-zinc-800/80">
                <span className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                  Equipment
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {equipmentList.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-xs font-medium bg-zinc-800 text-zinc-200 rounded-lg border border-zinc-700/60"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {tendonFlags.length > 0 && (
              <div className="p-3.5 bg-amber-950/20 rounded-xl border border-amber-800/40">
                <span className="block text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">
                  Tendon Intensity
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {tendonFlags.map((flag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-xs font-medium bg-amber-500/10 text-amber-200 rounded-lg border border-amber-500/25"
                    >
                      {flag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Primary Muscles / Engagement / Focus Area */}
        {(primaryMuscles.length > 0 || focus) && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-2">
              Primary Engagement
            </h3>
            <div className="flex flex-wrap gap-2">
              {primaryMuscles.map((label, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-xs font-medium bg-zinc-800 text-zinc-300 rounded-lg border border-zinc-700/50"
                >
                  {label}
                </span>
              ))}
              {focus && (
                <span className="px-3 py-1 text-xs font-medium bg-amber-950/40 text-amber-300 rounded-lg border border-amber-800/40">
                  {focus}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Setup & Positioning */}
        {setupText && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-amber-400 uppercase tracking-wider mb-2">
              1. Setup &amp; Positioning
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed bg-zinc-800/30 p-3.5 rounded-xl border border-zinc-800/80">
              {setupText}
            </p>
          </div>
        )}

        {/* Step-by-Step Execution */}
        {executionSteps.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-amber-400 uppercase tracking-wider mb-2">
              2. Step-by-Step Execution
            </h3>
            <ol className="space-y-2.5 text-sm text-zinc-300">
              {executionSteps.map((step, index) => (
                <li
                  key={index}
                  className="flex items-start bg-zinc-800/30 p-3 rounded-xl border border-zinc-800/80"
                >
                  <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-zinc-800 text-amber-400 font-bold text-xs rounded-full mr-3 mt-0.5">
                    {index + 1}
                  </span>
                  <span>
                    <strong className="text-white">{step.title}:</strong>{' '}
                    {step.description}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Concise Fallback Summary */}
        {fallbackSummary && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-amber-400 uppercase tracking-wider mb-2">
              Movement Overview
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed bg-zinc-800/30 p-3.5 rounded-xl border border-zinc-800/80">
              {fallbackSummary}
            </p>
          </div>
        )}

        {/* Form Cues & Common Pitfalls Grid */}
        {(cues.length > 0 || pitfalls.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {cues.length > 0 && (
              <div className="bg-emerald-950/20 border border-emerald-900/30 rounded-xl p-4">
                <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider mb-3 flex items-center">
                  <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  Key Form Cues
                </h3>
                <ul className="space-y-2 text-sm text-zinc-300">
                  {cues.map((cue, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-emerald-500 mr-2">•</span>
                      <span>{cue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {pitfalls.length > 0 && (
              <div className="bg-rose-950/20 border border-rose-900/30 rounded-xl p-4">
                <h3 className="text-sm font-semibold text-rose-400 uppercase tracking-wider mb-3 flex items-center">
                  <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Common Pitfalls
                </h3>
                <ul className="space-y-2 text-sm text-zinc-300">
                  {pitfalls.map((pitfall, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-rose-500 mr-2">•</span>
                      <span>{pitfall}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Footer Action */}
        <div className="flex justify-end pt-4 border-t border-zinc-800">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm rounded-xl transition-colors shadow-lg shadow-amber-500/10"
          >
            Got It, Let&apos;s Train
          </button>
        </div>
      </div>
    </div>
  );
}
