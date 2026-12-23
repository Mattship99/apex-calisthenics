const isWarmupSet = (set) =>
  Boolean(set && (set.setType === 'warmup' || set.isWarmup === true));

const toFiniteNumber = (value) => {
  if (value === null || value === undefined || value === '') return null;
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
};

/**
 * Classifies a set into its load tracking bucket so assisted, weighted,
 * and bodyweight PRs never contaminate one another.
 *
 * @param {Object} set
 * @returns {'assisted' | 'weighted' | 'bodyweight'}
 */
export const getLoadCategory = (set) => {
  if (!set) return 'bodyweight';

  const hasBandAssistance =
    typeof set.bandAssistance === 'string' &&
    set.bandAssistance.trim() !== '' &&
    set.bandAssistance.trim().toLowerCase() !== 'none';

  if (set.isAssisted === true || hasBandAssistance) {
    return 'assisted';
  }

  const addedWeight = Number(set.addedWeight) || 0;
  if (addedWeight > 0) {
    return 'weighted';
  }

  return 'bodyweight';
};

const parseRangeStringMidpoint = (rangeStr) => {
  if (typeof rangeStr !== 'string') return null;
  const matches = rangeStr.match(/\d+(?:\.\d+)?/g);
  if (!matches || matches.length === 0) return null;

  const nums = matches.map(Number).filter(Number.isFinite);
  if (nums.length === 0) return null;
  if (nums.length === 1) return nums[0];

  return (nums[0] + nums[1]) / 2;
};

/**
 * Calculates effective assistance in lbs for an assisted set.
 * Priority:
 * 1. Explicit `set.effectiveAssistanceLbs`
 * 2. Band min/max midpoint (`bandMinLbs` / `bandMaxLbs`) or preset range string (`bandAssistance`)
 * 3. Machine numeric `assistanceDetails`
 *
 * @param {Object} set
 * @returns {number}
 */
export const getEffectiveAssistanceLbs = (set) => {
  if (!set) return 0;

  const explicit = toFiniteNumber(set.effectiveAssistanceLbs);
  if (explicit !== null && explicit > 0) {
    return explicit;
  }

  const bandMin = toFiniteNumber(set.bandMinLbs);
  const bandMax = toFiniteNumber(set.bandMaxLbs);
  if (bandMin !== null && bandMax !== null) {
    return (bandMin + bandMax) / 2;
  }
  if (bandMin !== null) return bandMin;
  if (bandMax !== null) return bandMax;

  const presetMidpoint = parseRangeStringMidpoint(set.bandAssistance);
  if (presetMidpoint !== null && presetMidpoint > 0) {
    return presetMidpoint;
  }

  const machineAssistance = toFiniteNumber(set.assistanceDetails);
  if (machineAssistance !== null && machineAssistance > 0) {
    return machineAssistance;
  }

  return 0;
};

/**
 * Checks if a newly logged set is a Personal Record (PR) for reps, added weight,
 * or lowest assistance (for assisted sets).
 * Warm-up sets (`setType === 'warmup'` or `isWarmup === true`) never trigger or
 * count toward PR benchmarks.
 *
 * @param {string} exerciseName - The name of the exercise being performed.
 * @param {Object} newSet - The newly logged set.
 * @param {Array} workoutHistory - Array of past workout objects from Firebase.
 * @returns {{ isRepsPR: boolean, isWeightPR: boolean, isAssistancePR: boolean }}
 */
export const checkIsPR = (exerciseName, newSet, workoutHistory = []) => {
  if (isWarmupSet(newSet)) {
    return { isRepsPR: false, isWeightPR: false, isAssistancePR: false };
  }

  const newCategory = getLoadCategory(newSet);
  const newReps = Number(newSet?.reps) || 0;
  const newWeight = Number(newSet?.addedWeight) || 0;
  const newAssistance = newCategory === 'assisted' ? getEffectiveAssistanceLbs(newSet) : 0;

  const pastSetsInCategory = [];

  const appendMatchingWorkingSets = (sets) => {
    if (!Array.isArray(sets)) return;
    sets.forEach((set) => {
      if (set && !isWarmupSet(set) && getLoadCategory(set) === newCategory) {
        pastSetsInCategory.push(set);
      }
    });
  };

  // Extract past working sets for the specific exercise in the same load category
  (workoutHistory || []).forEach((workout) => {
    if (!workout) return;

    // Schema A: workout.sets is an object keyed by exerciseName (e.g., { pullups: [set1, set2] })
    if (workout.sets && typeof workout.sets === 'object' && !Array.isArray(workout.sets)) {
      if (Array.isArray(workout.sets[exerciseName])) {
        appendMatchingWorkingSets(workout.sets[exerciseName]);
      }
    }

    // Schema B: workout.exercises is an array of exercise objects containing sets
    if (Array.isArray(workout.exercises)) {
      workout.exercises.forEach((ex) => {
        if (ex && (ex.exerciseName === exerciseName || ex.name === exerciseName)) {
          appendMatchingWorkingSets(ex.sets);
        }
      });
    }

    // Schema C: workout is a single exercise session log with a sets array
    if (
      Array.isArray(workout.sets) &&
      (workout.exerciseName === exerciseName || workout.name === exerciseName)
    ) {
      appendMatchingWorkingSets(workout.sets);
    }
  });

  // Initial baseline PRs when no prior sets exist in this category
  if (pastSetsInCategory.length === 0) {
    if (newCategory === 'assisted') {
      return {
        isRepsPR: newReps > 0,
        isWeightPR: false,
        isAssistancePR: newAssistance > 0,
      };
    }

    return {
      isRepsPR: newReps > 0,
      isWeightPR: newWeight > 0,
      isAssistancePR: false,
    };
  }

  const maxHistoricalReps = Math.max(
    ...pastSetsInCategory.map((s) => Number(s.reps) || 0),
    0
  );

  if (newCategory === 'assisted') {
    const historicalAssistances = pastSetsInCategory
      .map((s) => getEffectiveAssistanceLbs(s))
      .filter((val) => val > 0);

    const minHistoricalAssistance =
      historicalAssistances.length > 0 ? Math.min(...historicalAssistances) : null;

    const isRepsPR = newReps > maxHistoricalReps && newReps > 0;
    const isAssistancePR =
      newAssistance > 0 &&
      (minHistoricalAssistance === null || newAssistance < minHistoricalAssistance);

    return {
      isRepsPR,
      isWeightPR: false,
      isAssistancePR,
    };
  }

  // Weighted and bodyweight buckets retain existing max-reps / max-addedWeight behavior
  const maxHistoricalWeight = Math.max(
    ...pastSetsInCategory.map((s) => Number(s.addedWeight) || 0),
    0
  );

  const isRepsPR = newReps > maxHistoricalReps && newReps > 0;
  const isWeightPR = newWeight > maxHistoricalWeight && newWeight > 0;

  return {
    isRepsPR,
    isWeightPR,
    isAssistancePR: false,
  };
};
