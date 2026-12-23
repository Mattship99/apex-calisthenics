export const isWarmupSetRecord = (set) =>
  Boolean(set?.setType === 'warmup' || set?.isWarmup === true);

export const isCompletedSet = (set) =>
  Boolean(set && set.completed !== false);

export const filterCompletedSets = (sets) => {
  if (!Array.isArray(sets)) return [];
  return sets.filter(isCompletedSet);
};

export const normalizeRepsBenchmark = (rawValue) => {
  if (rawValue === null || rawValue === undefined) return '';
  return String(rawValue)
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\b(reps?|seconds?|secs?|attempts?)\s+(reps?|seconds?|secs?|attempts?)\b/gi, '$1');
};

export const extractNumericReps = (value) => {
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
  const match = String(value ?? '').match(/-?\d+(\.\d+)?/);
  return match ? Number(match[0]) : 0;
};

export const getPreviousSetForExercise = (historySource, exerciseName, setIdx = 0, isWarmup = false) => {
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

export const formatPreviousLabel = (prevSet, isWarmup = false) => {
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

export const getSetTypeIndex = (rows, targetIdx, isWarmup) => {
  let count = 0;
  for (let i = 0; i < targetIdx; i++) {
    const r = rows[i];
    if (isWarmupSetRecord(r) === isWarmup) {
      count += 1;
    }
  }
  return count;
};

export const getExerciseKey = (item, idx) => {
  const baseName = item?.levelData?.name || item?.name || 'exercise';
  return item?.cartId || `${item?.trackId || item?.id || baseName}-${idx}`;
};

export const getSupersetGroupIndices = (items, groupId) => {
  if (!Array.isArray(items) || !groupId) return [];
  return items
    .map((item, idx) => (item?.supersetGroupId === groupId ? idx : -1))
    .filter((idx) => idx !== -1);
};

export const isFinalExerciseInSupersetGroup = (items, itemIndex) => {
  const groupId = items?.[itemIndex]?.supersetGroupId;
  if (!groupId) return true;
  const groupIndices = getSupersetGroupIndices(items, groupId);
  return itemIndex === groupIndices[groupIndices.length - 1];
};

export const shouldStartSupersetTimer = (
  items,
  cardRows,
  itemIndex,
  setIdx,
  completedOverrides = {}
) => {
  const item = items?.[itemIndex];
  const groupId = item?.supersetGroupId;
  if (!groupId) return true;

  const groupIndices = getSupersetGroupIndices(items, groupId);
  const lastIndexInGroup = groupIndices[groupIndices.length - 1];
  if (itemIndex !== lastIndexInGroup) {
    return false;
  }

  return groupIndices.slice(0, -1).every((gIdx) => {
    const gItem = items[gIdx];
    const gKey = getExerciseKey(gItem, gIdx);
    const gRows = cardRows?.[gKey] || [];
    const completedCount = gRows.filter((r, rIdx) => {
      const overrideKey = `${gKey}-${rIdx}`;
      if (overrideKey in completedOverrides) return completedOverrides[overrideKey];
      return Boolean(r.completed ?? r.done);
    }).length;
    return completedCount > setIdx;
  });
};

export const formatFriendlyDate = (dateString) => {
  if (!dateString) return '';
  const [year, month, day] = dateString.split('-').map(Number);
  if (!year || !month || !day) return dateString;
  const date = new Date(year, month - 1, day);
  if (isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const formatFriendlyTime = (timeString) => {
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

export const formatSecondsToMSS = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

export const sanitizeForFirebase = (data) => {
  if (data === undefined) return null;
  if (data === null || typeof data !== 'object') return data;
  if (Array.isArray(data)) return data.map((item) => sanitizeForFirebase(item));
  const sanitized = {};
  for (const key of Object.keys(data)) {
    const val = data[key];
    sanitized[key] = val === undefined ? null : sanitizeForFirebase(val);
  }
  return sanitized;
};
