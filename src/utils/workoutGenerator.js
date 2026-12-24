export const EQUIPMENT_OPTIONS = [
  { id: 'pullup_bar', label: 'Pull-Up Bar' },
  { id: 'dip_bars', label: 'Parallel Bars / Dip Station' },
  { id: 'bench', label: 'Bench / Couch / Chair' },
  { id: 'rings', label: 'Gymnastic Rings' },
  { id: 'wall', label: 'Wall Space' },
  { id: 'bands', label: 'Resistance Bands' },
  // Floor is always assumed available.
];

const CATEGORIES = ['Push', 'Pull', 'Legs', 'Core'];

const FLOOR_FALLBACK_POOL = {
  Push: [
    {
      trackId: 'fallback_push_pike',
      level: 1,
      name: 'Pike Push-Ups',
      target: '3 x 8-12 reps',
      category: 'Push',
      defaultRest: 90,
      equipment: [],
      isStraightArm: false,
      usesGrip: false,
    },
    {
      trackId: 'fallback_push_diamond',
      level: 1,
      name: 'Diamond Push-Ups',
      target: '3 x 8-15 reps',
      category: 'Push',
      defaultRest: 75,
      equipment: [],
      isStraightArm: false,
      usesGrip: false,
    },
  ],
  Pull: [
    {
      trackId: 'fallback_pull_snow_angels',
      level: 1,
      name: 'Prone Reverse Snow Angels',
      target: '3 x 12-15 reps',
      category: 'Pull',
      defaultRest: 60,
      equipment: [],
      isStraightArm: true,
      usesGrip: false,
    },
    {
      trackId: 'fallback_pull_superman',
      level: 1,
      name: 'Floor Superman Pulls',
      target: '3 x 12-15 reps',
      category: 'Pull',
      defaultRest: 60,
      equipment: [],
      isStraightArm: false,
      usesGrip: false,
    },
  ],
  Legs: [
    {
      trackId: 'fallback_legs_split_squat',
      level: 1,
      name: 'Bodyweight Split Squats',
      target: '3 x 10/side',
      category: 'Legs',
      defaultRest: 75,
      equipment: [],
      isStraightArm: false,
      usesGrip: false,
    },
    {
      trackId: 'fallback_legs_glute_bridge',
      level: 1,
      name: 'Single-Leg Glute Bridges',
      target: '3 x 12/side',
      category: 'Legs',
      defaultRest: 60,
      equipment: [],
      isStraightArm: false,
      usesGrip: false,
    },
  ],
  Core: [
    {
      trackId: 'fallback_core_hollow',
      level: 1,
      name: 'Hollow Body Hold',
      target: '3 x 20-40s',
      category: 'Core',
      defaultRest: 60,
      equipment: [],
      isStraightArm: false,
      usesGrip: false,
    },
    {
      trackId: 'fallback_core_dead_bug',
      level: 1,
      name: 'Slow Dead Bugs',
      target: '3 x 10/side',
      category: 'Core',
      defaultRest: 60,
      equipment: [],
      isStraightArm: false,
      usesGrip: false,
    },
  ],
};

const EQUIPMENT_RULES = [
  { id: 'pullup_bar', pattern: /\b(pull-?up|chin-?up|hang|lever|muscle-?up|bar\s*row)\b/i },
  { id: 'dip_bars', pattern: /\b(dip|parallel|l-?sit\s*support|support\s*hold)\b/i },
  { id: 'rings', pattern: /\b(ring|rto|iron\s*cross|pelican|ring\s*row)\b/i },
  { id: 'wall', pattern: /\b(handstand|wall|chest-?to-?wall|back-?to-?wall|hspu)\b/i },
  {
    id: 'bench',
    pattern: /\b(bench|step-?up|elevated|bulgarian|couch|chair|australian|incline|decline)\b/i,
  },
  { id: 'bands', pattern: /\b(band|banded|assisted)\b/i },
];

const STRAIGHT_ARM_PATTERN = /\b(planche|lever|iron\s*cross|maltese|skin\s*the\s*cat|german\s*hang|support|l-?sit|v-?sit|snow\s*angel)\b/i;
const GRIP_PATTERN = /\b(pull-?up|chin-?up|hang|muscle-?up|row|lever|ring)\b/i;

function normalizeCategory(rawCategory) {
  if (!rawCategory) return null;
  const val = String(rawCategory).trim().toLowerCase();
  if (val === 'push' || val.includes('push') || val.includes('chest') || val.includes('tricep')) {
    return 'Push';
  }
  if (val === 'pull' || val.includes('pull') || val.includes('back') || val.includes('bicep')) {
    return 'Pull';
  }
  if (val === 'legs' || val.includes('leg') || val.includes('lower') || val.includes('squat')) {
    return 'Legs';
  }
  if (val === 'core' || val.includes('core') || val.includes('abs') || val.includes('abdom')) {
    return 'Core';
  }
  return null;
}

function toDateKey(input) {
  if (!input) return null;
  let date;

  if (typeof input === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(input.trim())) {
    return input.trim();
  }
  if (typeof input?.toDate === 'function') {
    date = input.toDate();
  } else if (typeof input?.seconds === 'number') {
    date = new Date(input.seconds * 1000);
  } else if (input instanceof Date) {
    date = input;
  } else {
    date = new Date(input);
  }

  if (Number.isNaN(date.getTime())) return null;

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isWarmupSet(setOrEntry) {
  if (!setOrEntry) return false;
  return setOrEntry.setType === 'warmup' || setOrEntry.isWarmup === true;
}

function inferStraightArm(exercise, pathway) {
  if (typeof exercise?.isStraightArm === 'boolean') return exercise.isStraightArm;
  if (typeof pathway?.isStraightArm === 'boolean') return pathway.isStraightArm;
  const text = `${exercise?.name || ''} ${pathway?.name || ''} ${pathway?.id || ''}`;
  return STRAIGHT_ARM_PATTERN.test(text);
}

function inferUsesGrip(exercise, pathway) {
  if (typeof exercise?.usesGrip === 'boolean') return exercise.usesGrip;
  if (typeof pathway?.usesGrip === 'boolean') return pathway.usesGrip;
  const text = `${exercise?.name || ''} ${pathway?.name || ''} ${pathway?.id || ''}`;
  return GRIP_PATTERN.test(text);
}

function getWorkingSetCount(entry) {
  if (Array.isArray(entry?.sets) && entry.sets.length > 0) {
    return entry.sets.filter((s) => !isWarmupSet(s)).length;
  }
  if (isWarmupSet(entry)) return 0;
  if (typeof entry?.workingSets === 'number') return Math.max(0, entry.workingSets);
  if (typeof entry?.setsCount === 'number') return Math.max(0, entry.setsCount);
  return 1;
}

function hasPhaseUnlockEntry(unlockedPhases, key) {
  if (!key || !unlockedPhases) return false;
  if (unlockedPhases instanceof Set) {
    return unlockedPhases.has(key);
  }
  if (Array.isArray(unlockedPhases)) {
    return unlockedPhases.includes(key);
  }
  if (typeof unlockedPhases === 'object') {
    const val = unlockedPhases[key];
    if (typeof val === 'boolean') return val;
    if (typeof val === 'number') return val > 0;
    return Boolean(val);
  }
  return false;
}

function getPhaseUnlockCap(unlockedPhases, keys = []) {
  if (!unlockedPhases || typeof unlockedPhases !== 'object') return null;
  if (Array.isArray(unlockedPhases) || unlockedPhases instanceof Set) return null;

  for (const key of keys) {
    if (!key) continue;
    const val = unlockedPhases[key];
    if (typeof val === 'number' && Number.isFinite(val)) {
      return Math.max(1, val);
    }
    if (typeof val === 'string' && val.trim() !== '' && Number.isFinite(Number(val))) {
      return Math.max(1, Number(val));
    }
  }
  return null;
}

/**
 * Pure helper mapping an exercise or pathway to required equipment IDs.
 * Checks an explicit `equipment` array on `exercise` or `pathway` first,
 * then falls back to keyword matching. Returns [] for pure floor exercises.
 */
export function inferRequiredEquipment(exerciseName, pathway = null) {
  const explicitEquip =
    (Array.isArray(exerciseName?.equipment) && exerciseName.equipment) ||
    (Array.isArray(pathway?.equipment) && pathway.equipment);

  if (explicitEquip) {
    return [...new Set(explicitEquip.filter(Boolean))];
  }

  const nameStr =
    typeof exerciseName === 'string'
      ? exerciseName
      : exerciseName?.name || exerciseName?.title || '';

  const pathwayStr =
    typeof pathway === 'string'
      ? pathway
      : [pathway?.id, pathway?.trackId, pathway?.name, pathway?.category]
          .filter(Boolean)
          .join(' ');

  const combined = `${nameStr} ${pathwayStr}`.trim();
  if (!combined) return [];

  const matched = [];
  for (const rule of EQUIPMENT_RULES) {
    if (rule.pattern.test(combined)) {
      matched.push(rule.id);
    }
  }

  return [...new Set(matched)];
}

/**
 * Returns true if every required equipment ID for the exercise/pathway is present in availableGear.
 */
export function isExerciseEquipmentCompatible(exercise, pathway = null, availableGear = []) {
  const gearSet = new Set(Array.isArray(availableGear) ? availableGear : []);
  const required = inferRequiredEquipment(exercise, pathway);
  return required.every((gearId) => gearSet.has(gearId));
}

function extractPathwaysList(masterPathways) {
  if (!masterPathways) return [];
  if (Array.isArray(masterPathways)) return masterPathways;
  if (typeof masterPathways === 'object') {
    return Object.entries(masterPathways).map(([id, value]) => ({
      id,
      trackId: value?.trackId || id,
      ...value,
    }));
  }
  return [];
}

function getUnlockedLevelForPathway(pathway, userLevels = {}, unlockedPhases = {}) {
  const trackId = pathway.trackId || pathway.id;
  const catKey = normalizeCategory(pathway.category)?.toLowerCase();

  const rawLevel =
    userLevels?.[trackId] ??
    userLevels?.[pathway.id] ??
    (catKey ? userLevels?.[catKey] : undefined) ??
    1;

  const numericLevel = Number.isFinite(Number(rawLevel)) ? Number(rawLevel) : 1;
  const phaseLimit = getPhaseUnlockCap(unlockedPhases, [trackId, pathway.id, catKey]);

  if (phaseLimit !== null) {
    return Math.max(1, Math.min(numericLevel, phaseLimit));
  }
  return Math.max(1, numericLevel);
}

/**
 * Checks whether a branch pathway is locked under trunk-to-branch gating rules
 * (`isBranch`, `parentTrackId`, `requiredParentLevel`, and `unlockedPhases`).
 */
export function isBranchPathwayLocked(pathway, userLevels = {}, unlockedPhases = {}) {
  if (!pathway) return false;

  const hasParent = Boolean(pathway.parentTrackId);
  const isBranch = Boolean(pathway.isBranch || hasParent);
  if (!isBranch || !hasParent) return false;

  const branchId = pathway.id;
  const branchTrackId = pathway.trackId;
  const explicitlyUnlocked =
    hasPhaseUnlockEntry(unlockedPhases, branchId) ||
    hasPhaseUnlockEntry(unlockedPhases, branchTrackId);

  if (explicitlyUnlocked) return false;

  const parentTrackId = pathway.parentTrackId;
  const rawParentLevel = userLevels?.[parentTrackId] ?? 1;
  const parentLevel = Number.isFinite(Number(rawParentLevel)) ? Number(rawParentLevel) : 1;

  const rawRequiredLevel = pathway.requiredParentLevel ?? 5;
  const requiredParentLevel = Number.isFinite(Number(rawRequiredLevel))
    ? Number(rawRequiredLevel)
    : 5;

  return parentLevel < requiredParentLevel;
}

function collectCandidateExercises(pathway, maxLevel, availableGear) {
  const rawExercises = Array.isArray(pathway.exercises)
    ? pathway.exercises
    : Array.isArray(pathway.progressions)
      ? pathway.progressions
      : [];

  const category = normalizeCategory(pathway.category || pathway.trackId || pathway.id) || 'Core';
  const trackId = pathway.trackId || pathway.id || category.toLowerCase();

  return rawExercises
    .map((ex, idx) => {
      const item = typeof ex === 'string' ? { name: ex, level: 1 } : ex;
      const level = Number.isFinite(Number(item.level)) ? Number(item.level) : idx + 1;
      return {
        trackId,
        level,
        name: item.name || item.title || `${category} Progression ${idx + 1}`,
        target: item.target || item.prescription || '3 x 8-12 reps',
        category,
        defaultRest: item.defaultRest ?? pathway.defaultRest ?? 75,
        restDuration: item.restDuration ?? item.defaultRest ?? pathway.defaultRest ?? 75,
        equipment: item.equipment,
        isStraightArm: inferStraightArm(item, pathway),
        usesGrip: inferUsesGrip(item, pathway),
        isAccessory: false,
        pathway,
      };
    })
    .filter((item) => item.level <= maxLevel)
    .filter((item) => isExerciseEquipmentCompatible(item, pathway, availableGear))
    .sort((a, b) => b.level - a.level); // Prefer highest unlocked level first
}

function collectAccessoryConditioningCandidates(pool, availableGear) {
  if (!pool) return [];

  const entries = [];
  if (Array.isArray(pool)) {
    pool.forEach((item, idx) => {
      if (!item) return;
      if (typeof item === 'string') {
        entries.push({ category: 'Core', name: item, level: 0, idx });
      } else {
        entries.push({ ...item, idx });
      }
    });
  } else if (typeof pool === 'object') {
    for (const [rawCat, list] of Object.entries(pool)) {
      if (!Array.isArray(list)) continue;
      list.forEach((item, idx) => {
        if (!item) return;
        if (typeof item === 'string') {
          entries.push({ category: rawCat, name: item, level: 0, idx });
        } else {
          entries.push({ category: item.category || rawCat, ...item, idx });
        }
      });
    }
  }

  const byCategory = { Push: [], Pull: [], Legs: [], Core: [] };

  for (const item of entries) {
    const category =
      normalizeCategory(item.category) ||
      normalizeCategory(item.trackId) ||
      normalizeCategory(item.name) ||
      'Core';

    const candidate = {
      trackId: item.trackId || item.id || `accessory_${category.toLowerCase()}_${item.idx}`,
      level: Number.isFinite(Number(item.level)) ? Number(item.level) : 0,
      name: item.name || item.title || `${category} Conditioning`,
      target: item.target || item.prescription || '3 x 12-15 reps',
      category,
      defaultRest: item.defaultRest ?? 60,
      restDuration: item.restDuration ?? item.defaultRest ?? 60,
      equipment: item.equipment,
      isStraightArm: inferStraightArm(item, null),
      usesGrip: inferUsesGrip(item, null),
      isAccessory: true,
      pathway: null,
    };

    if (isExerciseEquipmentCompatible(candidate, null, availableGear)) {
      byCategory[category].push(candidate);
    }
  }

  return byCategory;
}

function toCartItem(candidate, index) {
  const now = Date.now();
  return {
    trackId: candidate.trackId,
    level: candidate.level,
    name: candidate.name,
    target: candidate.target,
    category: candidate.category,
    defaultRest: candidate.defaultRest ?? 75,
    restDuration: candidate.restDuration ?? candidate.defaultRest ?? 75,
    addedAt: now + index,
    cartId: `auto_${now}_${index}_${Math.random().toString(36).slice(2, 7)}`,
  };
}

/**
 * Generates a balanced 4-5 exercise session based on the last 7 unique logged workout days,
 * recent straight-arm/grip tendon fatigue, unlocked levels/phases, trunk-to-branch gating,
 * accessory/conditioning pool fallbacks, and available equipment.
 */
export function generateBalancedWorkout({
  workoutHistory = [],
  userLevels = {},
  unlockedPhases = {},
  masterPathways = [],
  accessoryConditioningPool = [],
  availableGear = [],
  targetCount = 5,
} = {}) {
  const clampedTarget = Math.max(4, Math.min(5, Number(targetCount) || 5));

  // 1. Group workoutHistory by YYYY-MM-DD, sort newest-first, keep up to 7 unique dates.
  const entriesByDate = new Map();
  for (const entry of Array.isArray(workoutHistory) ? workoutHistory : []) {
    const dateKey =
      toDateKey(entry?.dateKey) ||
      toDateKey(entry?.date) ||
      toDateKey(entry?.createdAt) ||
      toDateKey(entry?.timestamp);
    if (!dateKey) continue;
    if (!entriesByDate.has(dateKey)) {
      entriesByDate.set(dateKey, []);
    }
    entriesByDate.get(dateKey).push(entry);
  }

  const sortedDates = [...entriesByDate.keys()].sort((a, b) => b.localeCompare(a));
  const recentDates = sortedDates.slice(0, 7);
  const mostRecentDate = recentDates[0] || null;

  // 2. Count working sets across Push, Pull, Legs, Core & track most recent day's tendon/grip load.
  const categorySets = { Push: 0, Pull: 0, Legs: 0, Core: 0 };
  let lastDayStraightArmSets = 0;
  let lastDayGripSets = 0;
  const recentExerciseNames = new Set();

  for (const dateKey of recentDates) {
    const dayEntries = entriesByDate.get(dateKey) || [];
    for (const entry of dayEntries) {
      const workingSets = getWorkingSetCount(entry);
      if (workingSets <= 0) continue;

      const cat =
        normalizeCategory(entry?.category) ||
        normalizeCategory(entry?.trackId) ||
        normalizeCategory(entry?.pathwayId);

      if (cat && categorySets[cat] !== undefined) {
        categorySets[cat] += workingSets;
      }

      if (entry?.name) {
        recentExerciseNames.add(String(entry.name).toLowerCase().trim());
      }

      if (dateKey === mostRecentDate) {
        if (inferStraightArm(entry, null)) lastDayStraightArmSets += workingSets;
        if (inferUsesGrip(entry, null)) lastDayGripSets += workingSets;
      }
    }
  }

  const avoidStraightArm = lastDayStraightArmSets >= 4;
  const avoidGrip = lastDayGripSets >= 6;

  // 3. Build compatible candidate pools per category from unlocked masterPathways.
  const pathways = extractPathwaysList(masterPathways);
  const primaryPoolsByCategory = { Push: [], Pull: [], Legs: [], Core: [] };

  for (const pathway of pathways) {
    if (isBranchPathwayLocked(pathway, userLevels, unlockedPhases)) {
      continue;
    }

    const cat =
      normalizeCategory(pathway.category) ||
      normalizeCategory(pathway.trackId) ||
      normalizeCategory(pathway.id);
    if (!cat) continue;

    const maxLevel = getUnlockedLevelForPathway(pathway, userLevels, unlockedPhases);
    const candidates = collectCandidateExercises(pathway, maxLevel, availableGear);
    primaryPoolsByCategory[cat].push(...candidates);
  }

  const accessoryByCategory = collectAccessoryConditioningCandidates(
    accessoryConditioningPool,
    availableGear
  );

  // Build ordered pools: primary pathway candidates -> accessory/conditioning -> floor fallbacks.
  const poolsByCategory = { Push: [], Pull: [], Legs: [], Core: [] };
  for (const cat of CATEGORIES) {
    const fallbacks = FLOOR_FALLBACK_POOL[cat]
      .filter((fb) => isExerciseEquipmentCompatible(fb, null, availableGear))
      .map((fb) => ({ ...fb, isAccessory: true, restDuration: fb.defaultRest }));

    poolsByCategory[cat].push(
      ...primaryPoolsByCategory[cat],
      ...(accessoryByCategory[cat] || []),
      ...fallbacks
    );
  }

  // 4. Rank categories from most under-trained (fewest working sets) to most trained.
  const rankedCategories = [...CATEGORIES].sort((a, b) => {
    if (categorySets[a] !== categorySets[b]) return categorySets[a] - categorySets[b];
    return CATEGORIES.indexOf(a) - CATEGORIES.indexOf(b);
  });

  // 5. Select exercises: 1 per category first, then fill remaining slot from the most under-trained category.
  const selectionOrder = [...rankedCategories];
  if (clampedTarget > rankedCategories.length) {
    selectionOrder.push(rankedCategories[0]);
  }

  const selected = [];
  const usedNames = new Set();

  const pickFromCategory = (cat, allowFatigueFallback, preferAccessory = false) => {
    const pool = poolsByCategory[cat] || [];
    const scored = pool
      .filter((item) => !usedNames.has(item.name.toLowerCase()))
      .map((item) => {
        let penalty = 0;
        if (recentExerciseNames.has(item.name.toLowerCase())) penalty += 2;
        if (!allowFatigueFallback && avoidStraightArm && item.isStraightArm) penalty += 10;
        if (!allowFatigueFallback && avoidGrip && item.usesGrip) penalty += 6;
        if (preferAccessory && !item.isAccessory) penalty += 3;
        if (!preferAccessory && item.isAccessory) penalty += 4;
        return { item, penalty };
      })
      .sort((a, b) => {
        if (a.penalty !== b.penalty) return a.penalty - b.penalty;
        return b.item.level - a.item.level;
      });

    if (scored.length > 0) {
      const chosen = scored[0].item;
      usedNames.add(chosen.name.toLowerCase());
      selected.push(chosen);
      return true;
    }
    return false;
  };

  for (let i = 0; i < selectionOrder.length; i++) {
    if (selected.length >= clampedTarget) break;
    const cat = selectionOrder[i];
    const isExtraSlot = i >= CATEGORIES.length;

    if (isExtraSlot && (avoidStraightArm || avoidGrip)) {
      if (
        !pickFromCategory(cat, false, true) &&
        !pickFromCategory(cat, false, false) &&
        !pickFromCategory(cat, true, true)
      ) {
        pickFromCategory(cat, true, false);
      }
      continue;
    }

    if (!pickFromCategory(cat, false, false)) {
      pickFromCategory(cat, true, false);
    }
  }

  // Final safety pass across all categories if any slot is still unfilled.
  for (const cat of rankedCategories) {
    if (selected.length >= clampedTarget) break;
    pickFromCategory(cat, true, false);
  }

  return selected.slice(0, clampedTarget).map((item, idx) => toCartItem(item, idx));
}
