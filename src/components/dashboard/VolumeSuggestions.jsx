import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import {
  BarChart3,
  CheckCircle2,
  Dumbbell,
  ArrowRight,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  RotateCcw
} from 'lucide-react';
import { auth, db } from '../../services/firebase';
import { MASTER_PATHWAYS, PILLAR_MAPPINGS } from '../../data/constants';
import {
  EQUIPMENT_OPTIONS,
  isExerciseEquipmentCompatible
} from '../../utils/workoutGenerator';

const PILLARS = [
  'Vertical Pull',
  'Horizontal Pull',
  'Vertical Push',
  'Horizontal Push',
  'Leg Power',
  'Core'
];

const MAX_RECENT_WORKOUT_DAYS = 7;
const PATHWAYS_TAB_KEY = 'roadmap';
const DEEP_LINK_STORAGE_KEY = 'calisthenics_pathway_deeplink';
const ACTIVE_TAB_STORAGE_KEY = 'calisthenics_active_tab';

const EXPLICIT_PILLAR_PATHWAYS = {
  'Vertical Push': 'inversion-master'
};

const FALLBACK_BODYWEIGHT_EXERCISES = {
  'Vertical Pull': { name: 'Towel Door Pull-Ups / Scapular Hangs', target: '3 x 8-12 reps', level: 1 },
  'Horizontal Pull': { name: 'Floor Reverse Snow Angels / Prone Y-T-W', target: '3 x 12-15 reps', level: 1 },
  'Vertical Push': { name: 'Pike Push-Ups', target: '3 x 8-12 reps', level: 1 },
  'Horizontal Push': { name: 'Standard Push-Ups', target: '3 x 10-15 reps', level: 1 },
  'Leg Power': { name: 'Bodyweight Squats / Split Squats', target: '3 x 12-15 reps', level: 1 },
  Core: { name: 'Hollow Body Hold / Plank', target: '3 x 30-45 sec', level: 1 }
};

const categorizeExercise = (name) => {
  const n = (name || '').toLowerCase();
  if (/pull[\s-]?up|chin[\s-]?up|muscle[\s-]?up|front lever|pulldown|rope climb/.test(n)) return 'Vertical Pull';
  if (/row|inverted|face pull|back lever|australian/.test(n)) return 'Horizontal Pull';
  if (/dip|handstand|pike push|hspu|overhead press|ohp/.test(n)) return 'Vertical Push';
  if (/push[\s-]?up|pushup|planche|bench press|chest fly/.test(n)) return 'Horizontal Push';
  if (/squat|lunge|jump|leg|calf|nordic|step[\s-]?up|extension|curl|pistol/.test(n)) return 'Leg Power';
  if (/plank|hollow|leg raise|l-sit|wiper|toes to bar|crunch|sit[\s-]?up|ab wheel|v-up|flag/.test(n)) return 'Core';

  if (/pull|chin/.test(n)) return 'Vertical Pull';
  if (/push/.test(n)) return 'Horizontal Push';
  if (/leg|squat|calf|jump/.test(n)) return 'Leg Power';
  if (/core|ab|plank/.test(n)) return 'Core';

  return 'Horizontal Push';
};

const isWarmupSet = (set) => {
  if (!set || typeof set !== 'object') return false;
  const tag = String(set.type ?? set.setType ?? set.tag ?? '').toUpperCase();
  return Boolean(set.isWarmup || set.warmup || tag === 'W' || tag === 'WARMUP' || tag === 'WARM-UP');
};

const isFailureOrMaxRpeSet = (set) => {
  if (!set || typeof set !== 'object') return false;
  const tag = String(set.type ?? set.setType ?? set.tag ?? '').toUpperCase();
  const rpe = Number(set.rpe ?? set.RPE);
  return tag === 'F' || tag === 'FAILURE' || (!Number.isNaN(rpe) && rpe >= 10);
};

const getWorkoutDate = (w) => {
  const raw = w?.date ?? w?.timestamp ?? w?.createdAt;
  if (!raw) return new Date(0);
  if (typeof raw?.toDate === 'function') return raw.toDate();
  if (raw instanceof Date) return raw;
  if (typeof raw === 'number') return new Date(raw);
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? new Date(0) : parsed;
};

const toLocalDayKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getGearOptionId = (option, index) => {
  if (typeof option === 'string') return option;
  return option?.id ?? option?.value ?? option?.key ?? `gear-${index}`;
};

const getGearOptionLabel = (option) => {
  if (typeof option === 'string') return option;
  return option?.label ?? option?.name ?? option?.id ?? 'Gear';
};

const normalizeGearIds = (rawGear) => {
  if (!rawGear) return null;
  if (Array.isArray(rawGear)) {
    return rawGear
      .map((item) => {
        if (typeof item === 'string') return item;
        if (item && typeof item === 'object') {
          if (item.enabled === false || item.active === false) return null;
          return item.id ?? item.value ?? item.key ?? null;
        }
        return null;
      })
      .filter(Boolean);
  }
  if (typeof rawGear === 'object') {
    return Object.entries(rawGear)
      .filter(([, enabled]) => Boolean(enabled))
      .map(([key]) => key);
  }
  return null;
};

const getDefaultGearIds = () =>
  (Array.isArray(EQUIPMENT_OPTIONS) ? EQUIPMENT_OPTIONS : []).map((opt, idx) =>
    getGearOptionId(opt, idx)
  );

const extractProfileGearIds = (userData = {}) => {
  const candidates = [
    userData.availableGear,
    userData.gear,
    userData.equipment,
    userData.userGear
  ];
  for (const candidate of candidates) {
    const normalized = normalizeGearIds(candidate);
    if (normalized && normalized.length > 0) return normalized;
  }
  return getDefaultGearIds();
};

const getPathwayLevels = (pathway) => {
  if (!pathway) return [];
  return [...(pathway.levels1to5 || []), ...(pathway.levels6to10 || [])].sort(
    (a, b) => Number(a.level || 0) - Number(b.level || 0)
  );
};

const normalizePathwayIdFromMapping = (mappedValue) => {
  if (!mappedValue) return null;
  if (typeof mappedValue === 'string') {
    const byId = MASTER_PATHWAYS.find((p) => p.id === mappedValue);
    if (byId) return byId.id;
    const byTitle = MASTER_PATHWAYS.find(
      (p) => (p.title || p.name || '').toLowerCase() === mappedValue.toLowerCase()
    );
    return byTitle ? byTitle.id : mappedValue;
  }
  if (typeof mappedValue === 'object') {
    return mappedValue.pathwayId || mappedValue.id || mappedValue.trackId || null;
  }
  return null;
};

const resolvePathwayIdForPillar = (pillar, preferredTrackId = null) => {
  if (preferredTrackId && MASTER_PATHWAYS.some((p) => p.id === preferredTrackId)) {
    if (pillar === 'Vertical Push' && EXPLICIT_PILLAR_PATHWAYS['Vertical Push']) {
      return EXPLICIT_PILLAR_PATHWAYS['Vertical Push'];
    }
    return preferredTrackId;
  }

  if (pillar && EXPLICIT_PILLAR_PATHWAYS[pillar]) {
    return EXPLICIT_PILLAR_PATHWAYS[pillar];
  }

  const mappingSource = PILLAR_MAPPINGS || {};
  const mappedId = normalizePathwayIdFromMapping(
    mappingSource[pillar] || mappingSource[(pillar || '').toLowerCase()]
  );
  if (mappedId) {
    return mappedId;
  }

  const pathwayWithPillar = MASTER_PATHWAYS.find((pathway) =>
    getPathwayLevels(pathway).some((ex) => ex.pillar === pillar)
  );
  if (pathwayWithPillar) {
    return pathwayWithPillar.id;
  }

  return MASTER_PATHWAYS[0]?.id || 'inversion-master';
};

const resolveTargetLevelForPathway = (pathwayId, pillar, userData = {}, fallbackLevel = 1) => {
  const pathway = MASTER_PATHWAYS.find((p) => p.id === pathwayId);
  const levels = getPathwayLevels(pathway);
  const minLevel = levels.length > 0 ? Number(levels[0].level || 1) : 1;
  const maxLevel = levels.length > 0 ? Number(levels[levels.length - 1].level || minLevel) : fallbackLevel;

  const userLevels = userData.userLevels || userData.levels || userData.pathways || {};
  const completedByPathway =
    userData.completedLevels?.[pathwayId] ||
    userData.pathwayProgress?.[pathwayId]?.completedLevels ||
    [];

  if (Array.isArray(completedByPathway) && completedByPathway.length > 0) {
    const completedSet = new Set(completedByPathway.map((lvl) => Number(lvl)));
    const nextUncompleted = levels.find((lvlObj) => !completedSet.has(Number(lvlObj.level)));
    if (nextUncompleted) {
      return Number(nextUncompleted.level);
    }
    return maxLevel;
  }

  const rawStoredLevel =
    userLevels[pathwayId] ??
    userLevels[pillar] ??
    userLevels[(pillar || '').toLowerCase()];

  if (rawStoredLevel !== undefined && rawStoredLevel !== null) {
    const numericStored = Number(
      typeof rawStoredLevel === 'object'
        ? rawStoredLevel.level || rawStoredLevel.currentLevel || 1
        : rawStoredLevel
    );
    if (!Number.isNaN(numericStored) && numericStored > 0) {
      return Math.min(Math.max(numericStored, minLevel), maxLevel);
    }
  }

  const safeFallback = Number(fallbackLevel) || 1;
  return Math.min(Math.max(safeFallback, minLevel), maxLevel);
};

const isCompatibleWithGear = (exercise, gearIds) => {
  if (!exercise) return false;
  try {
    return Boolean(isExerciseEquipmentCompatible(exercise, gearIds));
  } catch {
    return true;
  }
};

const pickCompatibleExerciseForPillar = ({
  pillar,
  pathwayId,
  targetLevel,
  primaryExercise,
  gearIds
}) => {
  if (isCompatibleWithGear(primaryExercise, gearIds)) {
    return {
      exercise: {
        name: primaryExercise.name || pillar,
        target: primaryExercise.target || '3 x 10 reps',
        level: Number(primaryExercise.level) || targetLevel || 1
      },
      pathwayId,
      substituted: false
    };
  }

  const candidates = [];

  MASTER_PATHWAYS.forEach((track) => {
    const levels = getPathwayLevels(track);
    levels.forEach((ex) => {
      const matchesPillar = ex.pillar === pillar || categorizeExercise(ex.name) === pillar;
      if (!matchesPillar) return;
      if (!isCompatibleWithGear(ex, gearIds)) return;

      const sameTrackBonus = track.id === pathwayId ? 0 : 100;
      const levelDistance = Math.abs((Number(ex.level) || 1) - (Number(targetLevel) || 1));
      candidates.push({
        ex,
        trackId: track.id,
        score: sameTrackBonus + levelDistance
      });
    });
  });

  candidates.sort((a, b) => a.score - b.score);

  if (candidates.length > 0) {
    const best = candidates[0];
    return {
      exercise: {
        name: best.ex.name || pillar,
        target: best.ex.target || '3 x 10 reps',
        level: Number(best.ex.level) || targetLevel || 1
      },
      pathwayId: best.trackId,
      substituted: true
    };
  }

  const fallback = FALLBACK_BODYWEIGHT_EXERCISES[pillar] || {
    name: pillar,
    target: '3 x 10 reps',
    level: targetLevel || 1
  };

  return {
    exercise: fallback,
    pathwayId,
    substituted: true
  };
};

const resolvePathwayDeepLink = (
  pillar,
  userData = {},
  preferredTrackId = null,
  fallbackLevel = 1,
  gearIds = null
) => {
  const pathwayId = resolvePathwayIdForPillar(pillar, preferredTrackId);
  const level = resolveTargetLevelForPathway(pathwayId, pillar, userData, fallbackLevel);
  const pathway = MASTER_PATHWAYS.find((p) => p.id === pathwayId);
  const levels = getPathwayLevels(pathway);
  const baseExercise =
    levels.find((ex) => Number(ex.level) === Number(level)) ||
    levels.find((ex) => ex.pillar === pillar) ||
    levels[0] || {
      name: pillar,
      target: '3 x 10 reps',
      level
    };

  const activeGear = Array.isArray(gearIds) ? gearIds : getDefaultGearIds();
  const picked = pickCompatibleExerciseForPillar({
    pillar,
    pathwayId,
    targetLevel: level,
    primaryExercise: baseExercise,
    gearIds: activeGear
  });

  return {
    tab: PATHWAYS_TAB_KEY,
    pathwayId: picked.pathwayId,
    level: picked.exercise.level || level,
    pillar,
    exercise: picked.exercise,
    substituted: picked.substituted
  };
};

const persistPathwayNavigation = (payload) => {
  const serialized = JSON.stringify({
    ...payload,
    updatedAt: Date.now()
  });

  try {
    sessionStorage.setItem(DEEP_LINK_STORAGE_KEY, serialized);
    sessionStorage.setItem(ACTIVE_TAB_STORAGE_KEY, PATHWAYS_TAB_KEY);
  } catch (err) {
    console.warn('[VolumeSuggestions] Unable to write sessionStorage:', err);
  }

  try {
    localStorage.setItem(DEEP_LINK_STORAGE_KEY, serialized);
    localStorage.setItem(ACTIVE_TAB_STORAGE_KEY, PATHWAYS_TAB_KEY);
  } catch (err) {
    console.warn('[VolumeSuggestions] Unable to write localStorage:', err);
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('calisthenics:pathway-navigate', {
        detail: payload
      })
    );
  }
};

export default function VolumeSuggestions({
  onJumpToPathway,
  availableGear,
  onToggleGear
}) {
  const [rawSuggestions, setRawSuggestions] = useState([]);
  const [activeWorkoutDaysCount, setActiveWorkoutDaysCount] = useState(0);
  const [userProfileData, setUserProfileData] = useState({});
  const [localGearOverride, setLocalGearOverride] = useState(null);
  const [gearDrawerOpen, setGearDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const profileGearIds = useMemo(
    () => extractProfileGearIds(userProfileData),
    [userProfileData]
  );

  const propGearIds = useMemo(() => {
    const normalized = normalizeGearIds(availableGear);
    return normalized ?? null;
  }, [availableGear]);

  const effectiveGearIds = useMemo(() => {
    if (localGearOverride !== null) return localGearOverride;
    if (propGearIds !== null) return propGearIds;
    return profileGearIds;
  }, [localGearOverride, propGearIds, profileGearIds]);

  const effectiveGearSet = useMemo(
    () => new Set(effectiveGearIds),
    [effectiveGearIds]
  );

  const hasSessionOverride = localGearOverride !== null;

  const handleGearToggle = useCallback(
    (gearId) => {
      const currentSet = new Set(effectiveGearIds);
      if (currentSet.has(gearId)) {
        currentSet.delete(gearId);
      } else {
        currentSet.add(gearId);
      }
      const nextGear = Array.from(currentSet);

      if (typeof onToggleGear === 'function') {
        onToggleGear(gearId, nextGear);
        if (localGearOverride !== null) {
          setLocalGearOverride(nextGear);
        }
      } else {
        setLocalGearOverride(nextGear);
      }
    },
    [effectiveGearIds, localGearOverride, onToggleGear]
  );

  const handleResetGearOverride = useCallback(() => {
    setLocalGearOverride(null);
  }, []);

  useEffect(() => {
    const fetchVolumeData = async (user) => {
      if (!user) {
        setActiveWorkoutDaysCount(0);
        setLoading(false);
        return;
      }

      try {
        const sessionsRef = collection(db, 'users', user.uid, 'sessions');
        const userDocRef = doc(db, 'users', user.uid);

        const [snapshot, userDocSnap] = await Promise.all([
          getDocs(sessionsRef),
          getDoc(userDocRef)
        ]);

        const rawWorkouts = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        const userData = userDocSnap.exists() ? userDocSnap.data() : {};
        setUserProfileData(userData);

        if (rawWorkouts.length === 0) {
          setActiveWorkoutDaysCount(0);
          setRawSuggestions([]);
          setLoading(false);
          return;
        }

        // Sort newest-first, then keep workouts from the 7 most recent unique logged days.
        const sortedWorkouts = [...rawWorkouts].sort(
          (a, b) => getWorkoutDate(b).getTime() - getWorkoutDate(a).getTime()
        );

        const recentDayKeys = [];
        const recentDaySet = new Set();

        for (const workout of sortedWorkouts) {
          const dayKey = toLocalDayKey(getWorkoutDate(workout));
          if (!recentDaySet.has(dayKey)) {
            recentDaySet.add(dayKey);
            recentDayKeys.push(dayKey);
            if (recentDayKeys.length === MAX_RECENT_WORKOUT_DAYS) {
              break;
            }
          }
        }

        const filteredWorkouts = sortedWorkouts.filter((w) =>
          recentDaySet.has(toLocalDayKey(getWorkoutDate(w)))
        );
        setActiveWorkoutDaysCount(recentDayKeys.length);

        const pillarVolume = {
          'Vertical Pull': 0,
          'Horizontal Pull': 0,
          'Vertical Push': 0,
          'Horizontal Push': 0,
          'Leg Power': 0,
          Core: 0
        };

        const pillarFatigueCount = {
          'Vertical Pull': 0,
          'Horizontal Pull': 0,
          'Vertical Push': 0,
          'Horizontal Push': 0,
          'Leg Power': 0,
          Core: 0
        };

        filteredWorkouts.forEach((w) => {
          let countedForWorkout = false;
          const exercisesArr = Array.isArray(w.exercises) ? w.exercises : [];
          const setsArr = Array.isArray(w.sets) ? w.sets : [];

          exercisesArr.forEach((ex) => {
            const exName = typeof ex === 'string' ? ex : ex.name || ex.exerciseName || '';
            const pillar = categorizeExercise(exName);

            if (typeof ex === 'object' && Array.isArray(ex.sets)) {
              const workingSets = ex.sets.filter((s) => !isWarmupSet(s));
              pillarVolume[pillar] = (pillarVolume[pillar] || 0) + workingSets.length;
              const fatigueSets = ex.sets.filter((s) => isFailureOrMaxRpeSet(s)).length;
              pillarFatigueCount[pillar] = (pillarFatigueCount[pillar] || 0) + fatigueSets;
            } else if (!isWarmupSet(ex)) {
              const setCount = typeof ex === 'object' ? ex.setCount || 1 : 1;
              pillarVolume[pillar] = (pillarVolume[pillar] || 0) + setCount;
              if (isFailureOrMaxRpeSet(ex)) {
                pillarFatigueCount[pillar] = (pillarFatigueCount[pillar] || 0) + 1;
              }
            }
            countedForWorkout = true;
          });

          setsArr.forEach((set) => {
            if (isWarmupSet(set)) return;
            const setName =
              typeof set === 'string' ? set : set.exerciseName || set.name || set.trackId || '';
            const pillar = categorizeExercise(setName);
            pillarVolume[pillar] = (pillarVolume[pillar] || 0) + 1;
            if (isFailureOrMaxRpeSet(set)) {
              pillarFatigueCount[pillar] = (pillarFatigueCount[pillar] || 0) + 1;
            }
            countedForWorkout = true;
          });

          if (!countedForWorkout && !isWarmupSet(w)) {
            const pillar = categorizeExercise(w.category || 'Push');
            pillarVolume[pillar] = (pillarVolume[pillar] || 0) + (w.setCount || 1);
            if (isFailureOrMaxRpeSet(w)) {
              pillarFatigueCount[pillar] = (pillarFatigueCount[pillar] || 0) + 1;
            }
          }
        });

        const generatedWeekly = [];
        const pillars = PILLARS.map((p) => ({
          pillar: p,
          sets: pillarVolume[p] || 0
        }));

        const sortedDesc = [...pillars].sort((a, b) => b.sets - a.sets);
        const highest = sortedDesc[0];

        if (filteredWorkouts.length > 0 && highest && highest.sets > 0) {
          const candidateGaps = pillars
            .filter((p) => p.pillar !== highest.pillar)
            .sort((a, b) => a.sets - b.sets);

          const targetGaps = candidateGaps.filter((p) => p.sets === 0);
          const gapsToRecommend =
            targetGaps.length > 0 ? targetGaps.slice(0, 1) : candidateGaps.slice(0, 1);

          if (gapsToRecommend.length > 0) {
            const targetPillar = gapsToRecommend[0].pillar;

            const matchingExercises = [];
            MASTER_PATHWAYS.forEach((track) => {
              const trackLevels = [...(track.levels1to5 || []), ...(track.levels6to10 || [])];
              trackLevels.forEach((ex) => {
                if (ex.pillar === targetPillar) {
                  matchingExercises.push({
                    ...ex,
                    trackId: track.id
                  });
                }
              });
            });

            const preferredTrackId =
              matchingExercises.length > 0
                ? matchingExercises.sort((a, b) => a.level - b.level)[0].trackId
                : null;

            generatedWeekly.push({
              type: 'gap_recommendation',
              pillar: targetPillar,
              highestPillar: highest.pillar,
              preferredTrackId,
              fallbackLevel: 1
            });
          }
        }

        Object.entries(pillarFatigueCount).forEach(([pillar, count]) => {
          if (count >= 2) {
            generatedWeekly.push({
              type: 'fatigue_warning',
              pillar,
              fatigueCount: count,
              fallbackLevel: 1
            });
          }
        });

        setRawSuggestions(generatedWeekly);
        setLoading(false);
      } catch (error) {
        console.error('[VolumeSuggestions] Error fetching volume data:', error);
        setLoading(false);
      }
    };

    const unsubscribe = auth.onAuthStateChanged((user) => {
      fetchVolumeData(user);
    });

    return () => unsubscribe();
  }, []);

  const weeklySuggestions = useMemo(() => {
    return rawSuggestions
      .map((item) => {
        if (item.type === 'gap_recommendation') {
          const deepLink = resolvePathwayDeepLink(
            item.pillar,
            userProfileData,
            item.preferredTrackId,
            item.fallbackLevel || 1,
            effectiveGearIds
          );

          return {
            type: 'gap_recommendation',
            pillar: item.pillar,
            pathwayId: deepLink.pathwayId,
            level: deepLink.level,
            substituted: deepLink.substituted,
            text: `Heavy focus on ${item.highestPillar} detected. Balance your physique by scheduling some ${item.pillar} work.`,
            exercise: {
              name: deepLink.exercise.name || item.pillar,
              target: deepLink.exercise.target || '3 x 10 reps',
              level: deepLink.level
            }
          };
        }

        const deepLink = resolvePathwayDeepLink(
          item.pillar,
          userProfileData,
          null,
          item.fallbackLevel || 1,
          effectiveGearIds
        );

        return {
          type: 'fatigue_warning',
          pillar: item.pillar,
          pathwayId: deepLink.pathwayId,
          level: deepLink.level,
          text: `Repeated failure / RPE 10 sets detected on ${item.pillar} (${item.fatigueCount} sets). Consider deloading or dialing back intensity.`
        };
      })
      .filter((item) => {
        if (item.type !== 'gap_recommendation' || !item.exercise) return true;
        return isCompatibleWithGear(item.exercise, effectiveGearIds);
      });
  }, [rawSuggestions, userProfileData, effectiveGearIds]);

  const handleSuggestionClick = (item) => {
    const resolved = resolvePathwayDeepLink(
      item.pillar,
      userProfileData,
      item.pathwayId,
      item.level || 1,
      effectiveGearIds
    );

    const navigationPayload = {
      tab: PATHWAYS_TAB_KEY,
      view: PATHWAYS_TAB_KEY,
      pathwayId: resolved.pathwayId,
      level: resolved.level,
      pillar: resolved.pillar
    };

    persistPathwayNavigation(navigationPayload);

    if (typeof onJumpToPathway === 'function') {
      onJumpToPathway(resolved.pathwayId, resolved.level, navigationPayload);
    }
  };

  if (loading) return null;
  if (weeklySuggestions.length === 0 && !hasSessionOverride) return null;

  const dayWindowLabel =
    activeWorkoutDaysCount === 1
      ? 'last 1 workout day'
      : `last ${activeWorkoutDaysCount} workout days`;

  const gearOptions = Array.isArray(EQUIPMENT_OPTIONS) ? EQUIPMENT_OPTIONS : [];

  return (
    <div className="space-y-4 my-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">Weekly Volume Balance</h3>
              <p className="text-[11px] text-slate-400">
                Proactive coaching insights based on your {dayWindowLabel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setGearDrawerOpen((prev) => !prev)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border border-slate-700/80 bg-slate-950/70 text-slate-300 hover:text-emerald-300 hover:border-emerald-500/40 transition-colors cursor-pointer shrink-0"
            aria-expanded={gearDrawerOpen}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
            <span>My Gear ({effectiveGearIds.length})</span>
            {hasSessionOverride && (
              <span className="px-1 py-0.2 text-[9px] rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                Override
              </span>
            )}
            {gearDrawerOpen ? (
              <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            )}
          </button>
        </div>

        {gearDrawerOpen && gearOptions.length > 0 && (
          <div className="mb-4 p-3 rounded-xl bg-slate-950/80 border border-slate-800/90 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-slate-300">
                Toggle available gear for suggestions
              </span>
              {hasSessionOverride && (
                <button
                  type="button"
                  onClick={handleResetGearOverride}
                  className="flex items-center gap-1 text-[10px] font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset to profile</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {gearOptions.map((option, idx) => {
                const gearId = getGearOptionId(option, idx);
                const label = getGearOptionLabel(option);
                const enabled = effectiveGearSet.has(gearId);

                return (
                  <button
                    key={gearId}
                    type="button"
                    onClick={() => handleGearToggle(gearId)}
                    aria-pressed={enabled}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                      enabled
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                        : 'bg-slate-900 text-slate-500 border-slate-800 line-through hover:text-slate-300'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="space-y-3">
          {weeklySuggestions.length === 0 ? (
            <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3.5 text-xs text-slate-400">
              No compatible movements found for your current gear filter. Toggle equipment in{' '}
              <span className="text-slate-200 font-medium">My Gear</span> above to see more options.
            </div>
          ) : (
            weeklySuggestions.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3.5 space-y-3"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-300 leading-relaxed">{item.text}</p>
                </div>

                {item.type === 'gap_recommendation' && item.exercise && (
                  <div className="mt-2 pt-3 border-t border-slate-800/60 flex items-center justify-between gap-3 bg-slate-900/80 rounded-lg p-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20 shrink-0">
                        <Dumbbell className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded border border-emerald-500/20">
                            Level {item.level} {item.pillar}
                          </span>
                          {item.substituted && (
                            <span className="text-[10px] font-semibold px-1.5 py-0.5 bg-amber-500/10 text-amber-300 rounded border border-amber-500/20">
                              Gear Swap
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-bold text-slate-200 truncate mt-0.5">
                          {item.exercise.name}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          Target:{' '}
                          <span className="text-slate-300 font-medium">{item.exercise.target}</span>
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSuggestionClick(item)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-bold rounded-lg transition-colors shrink-0 shadow-sm cursor-pointer"
                    >
                      <span>View in Pathways</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
