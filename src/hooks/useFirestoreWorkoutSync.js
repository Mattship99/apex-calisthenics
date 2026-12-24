import { useState, useEffect, useRef, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInAnonymously
} from 'firebase/auth';
import {
  collection,
  doc,
  setDoc,
  onSnapshot,
  getDoc
} from 'firebase/firestore';
import { auth, db } from '../services/firebase';
import { DEFAULT_CIRCUITS } from '../data/constants';

export const STORAGE_KEYS = {
  ACTIVE_TAB: 'apex_active_tab',
  ACTIVE_WORKOUT: 'apex_active_workout',
  DRAFT_WORKOUT: 'apex_draft_workout',
  SESSION_NOTES: 'apex_session_notes',
  EXERCISE_NOTES: 'apex_exercise_notes'
};

export const DEFAULT_WORKOUT_STATE = {
  sessionId: null,
  date: new Date().toISOString().split('T')[0],
  title: 'Calisthenics Progression Session',
  sets: [],
  plannedItems: null,
  restDuration: 90
};

// Recursively sanitizes objects/arrays for Firebase (converts undefined to null)
export const sanitizeForFirebase = (data) => {
  if (data === undefined) return null;
  if (data === null || typeof data !== 'object') return data;

  if (Array.isArray(data)) {
    return data.map((item) => sanitizeForFirebase(item));
  }

  const sanitized = {};
  for (const key of Object.keys(data)) {
    const val = data[key];
    sanitized[key] = val === undefined ? null : sanitizeForFirebase(val);
  }
  return sanitized;
};

// Includes completed warm-up sets (setType === 'warmup' / isWarmup === true) in session set counts
export const isCompletedSet = (setItem) => {
  if (!setItem || typeof setItem !== 'object') return false;
  return setItem.completed === true || setItem.isDone === true;
};

const readLocalJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (err) {
    console.warn(`Failed to parse localStorage key "${key}":`, err);
    return fallback;
  }
};

const normalizeExerciseNotesMap = (raw) => {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  return Object.entries(raw).reduce((acc, [key, value]) => {
    if (typeof key === 'string' && key.trim() && typeof value === 'string') {
      acc[key.trim()] = value;
    }
    return acc;
  }, {});
};

export function useFirestoreWorkoutSync({ activeTab } = {}) {
  const [user, setUser] = useState(null);

  const [userLevels, setUserLevels] = useState({});
  const [unlockedPhases, setUnlockedPhases] = useState({});
  const [routines, setRoutines] = useState(DEFAULT_CIRCUITS);
  const [workoutHistory, setWorkoutHistory] = useState([]);
  const [expandedActiveLogs, setExpandedActiveLogs] = useState({});

  // Hydrate immediately from localStorage before Firebase connects
  const [activeWorkout, setActiveWorkout] = useState(() => {
    const saved = readLocalJson(STORAGE_KEYS.ACTIVE_WORKOUT, null);
    if (!saved || typeof saved !== 'object') {
      return { ...DEFAULT_WORKOUT_STATE };
    }
    return {
      ...DEFAULT_WORKOUT_STATE,
      ...saved,
      sets: Array.isArray(saved.sets) ? saved.sets : [],
      plannedItems: saved.plannedItems || null,
      restDuration: saved.restDuration || 90
    };
  });

  const [draftWorkout, setDraftWorkout] = useState(() => {
    return readLocalJson(STORAGE_KEYS.DRAFT_WORKOUT, null);
  });

  const [sessionNotes, setSessionNotes] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.SESSION_NOTES) || '';
  });

  const [exerciseNotes, setExerciseNotes] = useState(() => {
    return normalizeExerciseNotesMap(readLocalJson(STORAGE_KEYS.EXERCISE_NOTES, {}));
  });

  // Tracks whether initial hydration check completed for the current user
  const hydratedUserRef = useRef(null);
  // Prevents debounced backup from re-writing right after a teardown/finish
  const skipNextBackupRef = useRef(false);

  // Keep latest session refs for one-time hydration comparison without re-triggering auth hydration
  const activeWorkoutRef = useRef(activeWorkout);
  const draftWorkoutRef = useRef(draftWorkout);
  const sessionNotesRef = useRef(sessionNotes);

  useEffect(() => {
    activeWorkoutRef.current = activeWorkout;
  }, [activeWorkout]);

  useEffect(() => {
    draftWorkoutRef.current = draftWorkout;
  }, [draftWorkout]);

  useEffect(() => {
    sessionNotesRef.current = sessionNotes;
  }, [sessionNotes]);

  // Save active tab to localStorage whenever it changes
  useEffect(() => {
    if (!activeTab) return;
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_TAB, activeTab);
    } catch (err) {
      console.error('Failed to write activeTab to localStorage:', err);
    }
  }, [activeTab]);

  // Auto-save activeWorkout, draftWorkout, sessionNotes, and Level 1 exerciseNotes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_WORKOUT, JSON.stringify(activeWorkout));
    } catch (err) {
      console.error('Failed to write activeWorkout to localStorage:', err);
    }
  }, [activeWorkout]);

  useEffect(() => {
    try {
      if (draftWorkout) {
        localStorage.setItem(STORAGE_KEYS.DRAFT_WORKOUT, JSON.stringify(draftWorkout));
      } else {
        localStorage.removeItem(STORAGE_KEYS.DRAFT_WORKOUT);
      }
    } catch (err) {
      console.error('Failed to write draftWorkout to localStorage:', err);
    }
  }, [draftWorkout]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SESSION_NOTES, sessionNotes);
    } catch (err) {
      console.error('Failed to write sessionNotes to localStorage:', err);
    }
  }, [sessionNotes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.EXERCISE_NOTES, JSON.stringify(exerciseNotes));
    } catch (err) {
      console.error('Failed to write exerciseNotes to localStorage:', err);
    }
  }, [exerciseNotes]);

  // Debounced 1.5s backup to users/${user.uid}/activeSession/current whenever session state changes
  useEffect(() => {
    if (!user) return;
    if (skipNextBackupRef.current) {
      skipNextBackupRef.current = false;
      return;
    }

    const timeoutId = setTimeout(async () => {
      try {
        const currentSessionRef = doc(db, 'users', user.uid, 'activeSession', 'current');
        const payload = sanitizeForFirebase({
          activeWorkout,
          draftWorkout,
          sessionNotes,
          updatedAt: new Date().toISOString()
        });
        await setDoc(currentSessionRef, payload, { merge: true });
      } catch (err) {
        console.error('Failed to sync real-time active session backup:', err);
      }
    }, 1500);

    return () => clearTimeout(timeoutId);
  }, [user, activeWorkout, draftWorkout, sessionNotes]);

  // Auth observer
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        hydratedUserRef.current = null;
        signInAnonymously(auth).catch(() => {});
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync with Firestore per authenticated user + cross-device hydration fallback
  useEffect(() => {
    if (!user) return;

    // On initial login/auth load, hydrate Level 1 exerciseNotes and (if local is empty) active session
    if (hydratedUserRef.current !== user.uid) {
      hydratedUserRef.current = user.uid;

      const currentActive = activeWorkoutRef.current;
      const currentDraft = draftWorkoutRef.current;
      const currentNotes = sessionNotesRef.current;

      const localHasActiveWorkout =
        (Array.isArray(currentActive?.sets) && currentActive.sets.length > 0) ||
        (Array.isArray(currentActive?.plannedItems) && currentActive.plannedItems.length > 0) ||
        Boolean(currentActive?.sessionId);
      const localHasDraftWorkout =
        Boolean(currentDraft?.queuedExercises && currentDraft.queuedExercises.length > 0);
      const localHasNotes = Boolean(currentNotes && currentNotes.trim().length > 0);

      (async () => {
        try {
          const exerciseNotesRef = doc(db, 'users', user.uid, 'metadata', 'exerciseNotes');
          const notesSnap = await getDoc(exerciseNotesRef);
          if (notesSnap.exists()) {
            const cloudNotes = normalizeExerciseNotesMap(notesSnap.data());
            setExerciseNotes((prev) => {
              const merged = { ...cloudNotes, ...prev };
              try {
                localStorage.setItem(STORAGE_KEYS.EXERCISE_NOTES, JSON.stringify(merged));
              } catch (err) {
                console.error('Failed to cache merged exerciseNotes to localStorage:', err);
              }
              return merged;
            });
          }
        } catch (err) {
          console.error('Failed to hydrate exerciseNotes from Firestore:', err);
        }

        if (!localHasActiveWorkout && !localHasDraftWorkout && !localHasNotes) {
          try {
            const currentSessionRef = doc(db, 'users', user.uid, 'activeSession', 'current');
            const snap = await getDoc(currentSessionRef);
            if (snap.exists()) {
              const cloudData = snap.data() || {};
              if (cloudData.activeWorkout) {
                const hydratedWorkout = {
                  ...DEFAULT_WORKOUT_STATE,
                  ...cloudData.activeWorkout,
                  sets: Array.isArray(cloudData.activeWorkout.sets) ? cloudData.activeWorkout.sets : [],
                  plannedItems: cloudData.activeWorkout.plannedItems || null,
                  restDuration: cloudData.activeWorkout.restDuration || 90
                };
                setActiveWorkout(hydratedWorkout);
                localStorage.setItem(STORAGE_KEYS.ACTIVE_WORKOUT, JSON.stringify(hydratedWorkout));
              }
              if (cloudData.draftWorkout) {
                setDraftWorkout(cloudData.draftWorkout);
                localStorage.setItem(STORAGE_KEYS.DRAFT_WORKOUT, JSON.stringify(cloudData.draftWorkout));
              }
              if (typeof cloudData.sessionNotes === 'string' && cloudData.sessionNotes.length > 0) {
                setSessionNotes(cloudData.sessionNotes);
                localStorage.setItem(STORAGE_KEYS.SESSION_NOTES, cloudData.sessionNotes);
              }
            }
          } catch (err) {
            console.error('Failed to hydrate active session from Firestore:', err);
          }
        }
      })();
    }

    // Live sync for Level 1 persistent pinned form cues
    const exerciseNotesRef = doc(db, 'users', user.uid, 'metadata', 'exerciseNotes');
    const unsubscribeExerciseNotes = onSnapshot(exerciseNotesRef, (docSnap) => {
      if (docSnap.exists()) {
        const cloudNotes = normalizeExerciseNotesMap(docSnap.data());
        setExerciseNotes(cloudNotes);
        try {
          localStorage.setItem(STORAGE_KEYS.EXERCISE_NOTES, JSON.stringify(cloudNotes));
        } catch (err) {
          console.error('Failed to sync exerciseNotes to localStorage:', err);
        }
      }
    });

    // Load History safely with robust timestamp and backdated date handling
    const sessionsRef = collection(db, 'users', user.uid, 'sessions');
    const unsubscribeSessions = onSnapshot(sessionsRef, (snapshot) => {
      const docs = snapshot.docs.map((d) => {
        const data = d.data();
        const workoutDate = data.date || new Date().toISOString().split('T')[0];
        const createdAt = data.createdAt || `${workoutDate}T00:00:00.000Z`;
        const sets = Array.isArray(data.sets) ? data.sets : [];
        const completedSetsCount = sets.filter(isCompletedSet).length;
        return {
          id: d.id,
          ...data,
          sets,
          setsCount: typeof data.setsCount === 'number' ? data.setsCount : completedSetsCount,
          date: workoutDate,
          createdAt
        };
      });
      docs.sort((a, b) => new Date(b.createdAt || b.date || 0) - new Date(a.createdAt || a.date || 0));
      setWorkoutHistory(docs || []);
    });

    // Load Level Progress safely
    const levelsDocRef = doc(db, 'users', user.uid, 'settings', 'userLevels');
    const unsubscribeLevels = onSnapshot(levelsDocRef, (docSnap) => {
      if (docSnap.exists()) {
        setUserLevels((prev) => ({ ...prev, ...(docSnap.data() || {}) }));
      }
    });

    // Load Unlocked Phases safely
    const phasesDocRef = doc(db, 'users', user.uid, 'settings', 'unlockedPhases');
    const unsubscribePhases = onSnapshot(phasesDocRef, (docSnap) => {
      if (docSnap.exists()) {
        setUnlockedPhases((prev) => ({ ...prev, ...(docSnap.data() || {}) }));
      }
    });

    // Load Custom Routines safely
    const routinesDocRef = doc(db, 'users', user.uid, 'settings', 'customRoutines');
    const unsubscribeRoutines = onSnapshot(routinesDocRef, (docSnap) => {
      if (docSnap.exists() && docSnap.data().routines) {
        const cloudRoutines = docSnap.data().routines;
        const validRoutines = Array.isArray(cloudRoutines) ? cloudRoutines : [];
        const customOnly = validRoutines.filter((r) => typeof r.id === 'number' && r.id > 1000000);
        setRoutines([...DEFAULT_CIRCUITS, ...customOnly]);
      } else {
        setRoutines(DEFAULT_CIRCUITS);
      }
    });

    // Load Active Workout State safely
    const activeWorkoutDocRef = doc(db, 'users', user.uid, 'settings', 'activeWorkoutState');
    const unsubscribeActiveWorkout = onSnapshot(activeWorkoutDocRef, (docSnap) => {
      if (docSnap.exists() && docSnap.data().session) {
        const sessionData = docSnap.data().session;
        setActiveWorkout({
          ...sessionData,
          sets: sessionData.sets || [],
          plannedItems: sessionData.plannedItems || null
        });
      }
    });

    // Load Draft Workout (Cart) safely
    const draftWorkoutDocRef = doc(db, 'users', user.uid, 'workouts', 'draft');
    const unsubscribeDraftWorkout = onSnapshot(draftWorkoutDocRef, (docSnap) => {
      if (docSnap.exists()) {
        setDraftWorkout(docSnap.data());
      } else {
        setDraftWorkout(null);
      }
    });

    return () => {
      unsubscribeExerciseNotes();
      unsubscribeSessions();
      unsubscribeLevels();
      unsubscribePhases();
      unsubscribeRoutines();
      unsubscribeActiveWorkout();
      unsubscribeDraftWorkout();
    };
  }, [user]);

  const toggleActiveLogGroup = useCallback((name) => {
    setExpandedActiveLogs((prev) => ({ ...prev, [name]: !prev[name] }));
  }, []);

  return {
    user,
    workoutHistory,
    userLevels,
    setUserLevels,
    unlockedPhases,
    setUnlockedPhases,
    routines,
    setRoutines,
    activeWorkout,
    setActiveWorkout,
    draftWorkout,
    setDraftWorkout,
    sessionNotes,
    setSessionNotes,
    exerciseNotes,
    setExerciseNotes,
    expandedActiveLogs,
    setExpandedActiveLogs,
    toggleActiveLogGroup,
    skipNextBackupRef
  };
}
