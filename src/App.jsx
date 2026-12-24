import React, { useState, useEffect, useRef } from 'react';
import { 
  signOut, 
  onAuthStateChanged,
  signInAnonymously
} from 'firebase/auth';
import { 
  collection, 
  doc, 
  setDoc, 
  onSnapshot, 
  addDoc, 
  deleteDoc,
  getDoc
} from 'firebase/firestore';

// IMPORTING FIREBASE AND CONSTANTS
import { auth, db } from './services/firebase';
import { 
  MASTER_PATHWAYS, 
  DEFAULT_CIRCUITS, 
  LADDER_RUNGS 
} from './data/constants';

// IMPORTING MODALS & DASHBOARD COMPONENTS
import AuthModal from './components/ui/AuthModal';
import AccountSettingsModal from './components/ui/AccountSettingsModal';
import UnlockConfirmModal from './components/workout/UnlockConfirmModal';
import LogSetModal from './components/workout/LogSetModal';
import ExerciseFormVisualizer from './components/workout/ExerciseFormVisualizer';
import RoutineBuilderModal from './components/workout/RoutineBuilderModal';
import GlobalFeedback from './components/ui/GlobalFeedback';
import ActiveWorkoutView from './components/views/ActiveWorkoutView';
import SkillPathwaysView from './components/views/SkillPathwaysView';
import RoutinesView from './components/views/RoutinesView';
import MobilityView from './components/views/MobilityView';
import HistoryView from './components/views/HistoryView';

import { 
  Dumbbell, Zap, BarChart3, Activity, Layers, LogIn, LogOut, 
  User as UserIcon, HeartPulse, ShoppingCart, Target
} from 'lucide-react';

const STORAGE_KEYS = {
  ACTIVE_TAB: 'apex_active_tab',
  ACTIVE_WORKOUT: 'apex_active_workout',
  DRAFT_WORKOUT: 'apex_draft_workout',
  SESSION_NOTES: 'apex_session_notes',
  EXERCISE_NOTES: 'apex_exercise_notes'
};

const DEFAULT_WORKOUT_STATE = {
  sessionId: null,
  date: new Date().toISOString().split('T')[0],
  title: 'Calisthenics Progression Session',
  sets: [],
  plannedItems: null,
  restDuration: 90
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

// Includes completed warm-up sets (setType === 'warmup' / isWarmup === true) in session set counts
const isCompletedSet = (setItem) => {
  if (!setItem || typeof setItem !== 'object') return false;
  return setItem.completed === true || setItem.isDone === true;
};

export default function App() {
  // Helper utility to recursively sanitize objects/arrays for Firebase (converts undefined to null)
  const sanitizeForFirebase = (data) => {
    if (data === undefined) return null;
    if (data === null || typeof data !== 'object') return data;

    if (Array.isArray(data)) {
      return data.map(item => sanitizeForFirebase(item));
    }

    const sanitized = {};
    for (const key of Object.keys(data)) {
      const val = data[key];
      sanitized[key] = val === undefined ? null : sanitizeForFirebase(val);
    }
    return sanitized;
  };

  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.ACTIVE_TAB) || 'roadmap';
  });
  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);

  // Accordion UI States for Menus
  const [expandedPathway, setExpandedPathway] = useState(null);
  const [expandedRoutine, setExpandedRoutine] = useState(null);
    
  // Accordion UI States for Logs (De-Clutter Feature)
  const [expandedActiveLogs, setExpandedActiveLogs] = useState({});
  const [expandedHistoryLogs, setExpandedHistoryLogs] = useState({});

  const [userLevels, setUserLevels] = useState({});
  const [unlockedPhases, setUnlockedPhases] = useState({});
  const [pendingUnlockTrack, setPendingUnlockTrack] = useState(null);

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
  
  // Workout Cart / Draft Workout State hydrated from localStorage
  const [draftWorkout, setDraftWorkout] = useState(() => {
    return readLocalJson(STORAGE_KEYS.DRAFT_WORKOUT, null);
  });

  // Level 2: Ephemeral session notes hydrated from localStorage
  const [sessionNotes, setSessionNotes] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.SESSION_NOTES) || '';
  });

  // Level 1: Persistent pinned form cues keyed by exercise name/ID
  const [exerciseNotes, setExerciseNotes] = useState(() => {
    return normalizeExerciseNotesMap(readLocalJson(STORAGE_KEYS.EXERCISE_NOTES, {}));
  });

  const [workoutHistory, setWorkoutHistory] = useState([]);
  const [selectedExerciseDemo, setSelectedExerciseDemo] = useState(null);
  const [loggingExercise, setLoggingExercise] = useState(null);
  const [editingSet, setEditingSet] = useState(null);

  const [routines, setRoutines] = useState(DEFAULT_CIRCUITS);

  const [isBuildingRoutine, setIsBuildingRoutine] = useState(false);
  const [pathwaySearch, setPathwaySearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePhaseTab, setActivePhaseTab] = useState('1-5');

  // Timer State
  const [timerSeconds, setTimerSeconds] = useState(90);
  const [timerInitial, setTimerInitial] = useState(90);
  const [timerActive, setTimerActive] = useState(false);
  const audioCtxRef = useRef(null);

  // Circuit Tracking State
  const [activeCircuit, setActiveCircuit] = useState(null);
  const [roundTally, setRoundTally] = useState(0);

  // Tracks whether initial hydration check completed for the current user
  const hydratedUserRef = useRef(null);
  // Prevents debounced backup from re-writing right after a teardown/finish
  const skipNextBackupRef = useRef(false);

  // Save active tab to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_TAB, activeTab);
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

      const localHasActiveWorkout =
        (Array.isArray(activeWorkout.sets) && activeWorkout.sets.length > 0) ||
        (Array.isArray(activeWorkout.plannedItems) && activeWorkout.plannedItems.length > 0) ||
        Boolean(activeWorkout.sessionId);
      const localHasDraftWorkout =
        Boolean(draftWorkout?.queuedExercises && draftWorkout.queuedExercises.length > 0);
      const localHasNotes = Boolean(sessionNotes && sessionNotes.trim().length > 0);

      (async () => {
        try {
          const exerciseNotesRef = doc(db, 'users', user.uid, 'metadata', 'exerciseNotes');
          const notesSnap = await getDoc(exerciseNotesRef);
          if (notesSnap.exists()) {
            const cloudNotes = normalizeExerciseNotesMap(notesSnap.data());
            setExerciseNotes(prev => {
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
      const docs = snapshot.docs.map(d => {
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
          createdAt: createdAt
        };
      });
      docs.sort((a, b) => new Date(b.createdAt || b.date || 0) - new Date(a.createdAt || a.date || 0));
      setWorkoutHistory(docs || []);
    });

    // Load Level Progress safely
    const levelsDocRef = doc(db, 'users', user.uid, 'settings', 'userLevels');
    const unsubscribeLevels = onSnapshot(levelsDocRef, (docSnap) => {
      if (docSnap.exists()) {
        setUserLevels(prev => ({ ...prev, ...(docSnap.data() || {}) }));
      }
    });

    // Load Unlocked Phases safely
    const phasesDocRef = doc(db, 'users', user.uid, 'settings', 'unlockedPhases');
    const unsubscribePhases = onSnapshot(phasesDocRef, (docSnap) => {
      if (docSnap.exists()) {
        setUnlockedPhases(prev => ({ ...prev, ...(docSnap.data() || {}) }));
      }
    });

    // Load Custom Routines safely
    const routinesDocRef = doc(db, 'users', user.uid, 'settings', 'customRoutines');
    const unsubscribeRoutines = onSnapshot(routinesDocRef, async (docSnap) => {
      if (docSnap.exists() && docSnap.data().routines) {
        const cloudRoutines = docSnap.data().routines;
        const validRoutines = Array.isArray(cloudRoutines) ? cloudRoutines : [];
        const customOnly = validRoutines.filter(r => typeof r.id === 'number' && r.id > 1000000);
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

  // Level 1 handler: update local state immediately and persist pinned cue to Firestore
  const handleUpdateExerciseNote = async (exerciseName, cueText) => {
    const key = typeof exerciseName === 'string' ? exerciseName.trim() : '';
    if (!key) return;

    const normalizedCue = typeof cueText === 'string' ? cueText : '';

    setExerciseNotes(prev => {
      const next = { ...prev, [key]: normalizedCue };
      try {
        localStorage.setItem(STORAGE_KEYS.EXERCISE_NOTES, JSON.stringify(next));
      } catch (err) {
        console.error('Failed to write exerciseNotes to localStorage:', err);
      }
      return next;
    });

    if (user) {
      try {
        const exerciseNotesRef = doc(db, 'users', user.uid, 'metadata', 'exerciseNotes');
        await setDoc(exerciseNotesRef, { [key]: normalizedCue }, { merge: true });
      } catch (err) {
        console.error('Failed to sync pinned exercise note to Firestore:', err);
      }
    }
  };

  // Handle adding an exercise to the Workout Cart (Draft Workout)
  const handleAddToCart = async (exercise) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    const queuedExercise = sanitizeForFirebase({
      ...exercise,
      defaultRest: exercise.defaultRest || 90,
      addedAt: new Date().toISOString(),
      cartId: Date.now() + Math.random().toString(36).substr(2, 9)
    });

    // Optimistically update local state for an instant UI reaction
    setDraftWorkout(prev => ({
      ...prev,
      status: 'draft',
      queuedExercises: [...(prev?.queuedExercises || []), queuedExercise]
    }));

    try {
      const draftRef = doc(db, 'users', user.uid, 'workouts', 'draft');
      const docSnap = await getDoc(draftRef);

      if (docSnap.exists()) {
        const currentData = docSnap.data();
        await setDoc(draftRef, {
          queuedExercises: [...(currentData.queuedExercises || []), queuedExercise],
          updatedAt: new Date().toISOString()
        }, { merge: true });
      } else {
        await setDoc(draftRef, {
          status: 'draft',
          queuedExercises: [queuedExercise],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
      }
    } catch (err) {
      console.error("Error adding to workout cart:", err);
    }
  };

  // Handle removing an individual exercise from the Workout Cart / Planned Items without affecting logged sets
  const handleRemoveFromCart = async (indexToRemove) => {
    if (activeWorkout?.plannedItems && activeWorkout.plannedItems.length > 0) {
      const updatedPlanned = activeWorkout.plannedItems.filter((_, index) => index !== indexToRemove);
      const nextState = {
        ...activeWorkout,
        plannedItems: updatedPlanned.length > 0 ? updatedPlanned : null
      };
      await updateActiveWorkoutInCloud(nextState);
    } else if (draftWorkout?.queuedExercises && draftWorkout.queuedExercises.length > 0) {
      const updatedQueued = draftWorkout.queuedExercises.filter((_, index) => index !== indexToRemove);
      const updatedAt = new Date().toISOString();

      // Immediately update local React state while preserving any other draft fields
      setDraftWorkout(prev => prev ? {
        ...prev,
        queuedExercises: updatedQueued,
        updatedAt
      } : null);

      if (user) {
        try {
          const draftRef = doc(db, 'users', user.uid, 'workouts', 'draft');
          await setDoc(draftRef, {
            queuedExercises: sanitizeForFirebase(updatedQueued),
            updatedAt
          }, { merge: true });
        } catch (err) {
          console.error("Error removing exercise from workout cart:", err);
        }
      }
    }
  };

  const updateActiveWorkoutInCloud = async (newWorkoutState) => {
    setActiveWorkout(newWorkoutState);
    if (user) {
      try {
        const activeWorkoutDocRef = doc(db, 'users', user.uid, 'settings', 'activeWorkoutState');
        const sanitizedState = sanitizeForFirebase(newWorkoutState);
        await setDoc(activeWorkoutDocRef, { session: sanitizedState }, { merge: true });
      } catch (err) {
        console.error("Failed to sync active workout state:", err);
      }
    }
  };

  const saveRoutinesToFirebase = async (newRoutines) => {
    setRoutines(newRoutines);
    if (user) {
      try {
        const routinesDocRef = doc(db, 'users', user.uid, 'settings', 'customRoutines');
        const customOnly = newRoutines.filter(r => typeof r.id === 'number' && r.id > 1000000);
        await setDoc(routinesDocRef, { routines: customOnly }, { merge: true });
      } catch (err) {
        console.error("Failed to sync routines:", err);
      }
    }
  };

  const deleteRoutine = (routineId) => {
    const updated = routines.filter(r => r.id !== routineId);
    saveRoutinesToFirebase(updated);
  };

  const playBeep = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch (e) {
      console.log('Audio playback prevented');
    }
  };

  useEffect(() => {
    let interval = null;
    if (timerActive) {
      interval = setInterval(() => {
        setTimerSeconds(sec => {
          if (activeCircuit?.type === 'amrap') {
            if (sec <= 1) {
              setTimerActive(false);
              playBeep();
              return 0;
            }
            return sec - 1;
          } else if (activeCircuit?.type === 'stopwatch' || activeCircuit?.type === 'ladder') {
            return sec + 1;
          } else {
            if (sec <= 1) {
              setTimerActive(false);
              playBeep();
              return 0;
            }
            return sec - 1;
          }
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive, activeCircuit]);

  const startTimer = (seconds) => {
    setTimerInitial(seconds);
    setTimerSeconds(seconds);
    setTimerActive(true);
    updateActiveWorkoutInCloud({ ...activeWorkout, restDuration: seconds });
  };

  const toggleTimer = () => setTimerActive(!timerActive);
  const resetTimer = () => {
    setTimerActive(false);
    setTimerSeconds(timerInitial);
  };
  const adjustTimer = (deltaSeconds) => {
    setTimerSeconds(prev => Math.max(0, prev + deltaSeconds));
  };

  const formatTime = (totalSecs) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const updateLevel = async (trackId, newLevel, has10Levels) => {
    if (has10Levels && newLevel > 5 && !(unlockedPhases || {})[trackId]) {
      const track = MASTER_PATHWAYS.find(t => t.id === trackId);
      setPendingUnlockTrack(track);
      return;
    }
    const updated = { ...userLevels, [trackId]: Math.max(1, Math.min(10, newLevel)) };
    setUserLevels(updated);
    if (user) {
      await setDoc(doc(db, 'users', user.uid, 'settings', 'userLevels'), updated, { merge: true });
    }
  };

  const handleConfirmUnlock = async () => {
    if (!pendingUnlockTrack) return;
    const trackId = pendingUnlockTrack.id;
    const updatedPhases = { ...unlockedPhases, [trackId]: true };
    setUnlockedPhases(updatedPhases);
    if (user) {
      await setDoc(doc(db, 'users', user.uid, 'settings', 'unlockedPhases'), updatedPhases, { merge: true });
    }
    setPendingUnlockTrack(null);
    updateLevel(trackId, 6, true);
  };

  // Upgraded to handle both activeWorkout.plannedItems and draftWorkout.queuedExercises
  const adjustPlannedItemLevel = async (itemIndex, direction) => {
    let items = [];
    let isDraft = false;

    if (activeWorkout?.plannedItems && activeWorkout.plannedItems.length > 0) {
      items = [...activeWorkout.plannedItems];
    } else if (draftWorkout?.queuedExercises && draftWorkout.queuedExercises.length > 0) {
      items = [...draftWorkout.queuedExercises];
      isDraft = true;
    } else {
      return;
    }

    const currentItem = items[itemIndex];
    const track = MASTER_PATHWAYS.find(t => t.id === currentItem.trackId);
    if (!track) return;

    const maxLevel = track.levels6to10 ? 10 : 5;
    const newLevelNum = Math.max(1, Math.min(maxLevel, currentItem.level + direction));
      
    const newLevelData = track.levels1to5?.find(l => l.level === newLevelNum) || 
                         track.levels6to10?.find(l => l.level === newLevelNum);
                         
    if (!newLevelData) return;

    items[itemIndex] = {
      ...currentItem,
      level: newLevelData.level,
      name: newLevelData.name,
      target: newLevelData.target
    };

    if (isDraft) {
      setDraftWorkout({ ...draftWorkout, queuedExercises: items });
      if (user) {
        await setDoc(doc(db, 'users', user.uid, 'workouts', 'draft'), { queuedExercises: items, updatedAt: new Date().toISOString() }, { merge: true });
      }
    } else {
      updateActiveWorkoutInCloud({ ...activeWorkout, plannedItems: items });
    }
  };

  // Extracted function to update individual rest times
  const updatePlannedItemRest = async (itemIndex, newRest) => {
    let items = [];
    let isDraft = false;

    if (activeWorkout?.plannedItems && activeWorkout.plannedItems.length > 0) {
      items = [...activeWorkout.plannedItems];
    } else if (draftWorkout?.queuedExercises && draftWorkout.queuedExercises.length > 0) {
      items = [...draftWorkout.queuedExercises];
      isDraft = true;
    } else {
      return;
    }

    items[itemIndex] = { ...items[itemIndex], restDuration: newRest };

    if (isDraft) {
      setDraftWorkout({ ...draftWorkout, queuedExercises: items });
      if (user) {
        await setDoc(doc(db, 'users', user.uid, 'workouts', 'draft'), { queuedExercises: items, updatedAt: new Date().toISOString() }, { merge: true });
      }
    } else {
      updateActiveWorkoutInCloud({ ...activeWorkout, plannedItems: items });
    }
  };

  const handleSaveSet = async (newSet) => {
    try {
      let currentWorkout = { ...activeWorkout };
      let activeWorkoutDocRef;

      if (user && !currentWorkout.sessionId) {
        const sessionsRef = collection(db, 'users', user.uid, 'sessions');
        const newSessionDoc = doc(sessionsRef);
        currentWorkout.sessionId = newSessionDoc.id;

        activeWorkoutDocRef = doc(db, 'users', user.uid, 'settings', 'activeWorkoutState');
        const sanitizedInit = sanitizeForFirebase(currentWorkout);
        
        await setDoc(activeWorkoutDocRef, { session: sanitizedInit }, { merge: true });
      } else if (user) {
        activeWorkoutDocRef = doc(db, 'users', user.uid, 'settings', 'activeWorkoutState');
      }

      const currentSets = currentWorkout.sets || [];
      const setId = newSet.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const isFailure = Boolean(newSet.isFailure);
      const completed = newSet.completed ?? newSet.isDone ?? true;
      const normalizedSet = {
        ...newSet,
        id: setId,
        completed,
        isDone: completed,
        isFailure,
        rpe: isFailure ? 1 : newSet.rpe,
        timestamp: newSet.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const existingIndex = currentSets.findIndex(s => s.id === normalizedSet.id);
      let updatedSets;
      if (existingIndex >= 0) {
        updatedSets = [...currentSets];
        updatedSets[existingIndex] = { ...currentSets[existingIndex], ...normalizedSet };
      } else {
        updatedSets = [...currentSets, normalizedSet];
      }

      // Check off activeWorkout.plannedItems OR draftWorkout.queuedExercises upon log
      let updatedPlannedItems = currentWorkout.plannedItems;
      if (updatedPlannedItems && updatedPlannedItems.length > 0) {
        const matchIndex = updatedPlannedItems.findIndex(item => item.name === normalizedSet.exerciseName);
        if (matchIndex >= 0) {
          updatedPlannedItems = updatedPlannedItems.filter((_, idx) => idx !== matchIndex);
        }
      } else if (draftWorkout?.queuedExercises && draftWorkout.queuedExercises.length > 0) {
        const matchIndex = draftWorkout.queuedExercises.findIndex(item => item.name === normalizedSet.exerciseName);
        if (matchIndex >= 0) {
          const newDraftItems = draftWorkout.queuedExercises.filter((_, idx) => idx !== matchIndex);
          setDraftWorkout({ ...draftWorkout, queuedExercises: newDraftItems });
          if (user) {
            setDoc(doc(db, 'users', user.uid, 'workouts', 'draft'), { queuedExercises: newDraftItems }, { merge: true }).catch(err => console.error(err));
          }
        }
      }

      const nextState = {
        ...currentWorkout,
        sets: updatedSets,
        plannedItems: updatedPlannedItems && updatedPlannedItems.length > 0 ? updatedPlannedItems : null
      };

      if (user && activeWorkoutDocRef) {
        const sanitizedNextState = sanitizeForFirebase(nextState);
        await setDoc(activeWorkoutDocRef, { session: sanitizedNextState }, { merge: true });
      }

      setActiveWorkout(nextState);
      if (normalizedSet.exerciseName) {
        setExpandedActiveLogs(current => ({ ...current, [normalizedSet.exerciseName]: true }));
      }
    } catch (err) {
      console.error("Cloud sync err during set save:", err);
    }
  };

  // Upserts a set inline (check, uncheck-recheck, FAIL toggle, or drawer edit) without opening LogSetModal
  const handleLogInlineSet = async (setData) => {
    if (!setData) return;

    const isFailure = Boolean(setData.isFailure);
    const completed = setData.completed ?? setData.isDone ?? true;
    const normalizedSet = {
      ...setData,
      id: setData.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      completed,
      isDone: completed,
      isFailure,
      rpe: isFailure ? 1 : setData.rpe,
      timestamp: setData.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const currentSets = Array.isArray(activeWorkout.sets) ? activeWorkout.sets : [];
    const existingIndex = currentSets.findIndex(s => s.id === normalizedSet.id);
    const updatedSets = existingIndex >= 0
      ? currentSets.map((s, idx) => (idx === existingIndex ? { ...s, ...normalizedSet } : s))
      : [...currentSets, normalizedSet];

    const nextState = {
      ...activeWorkout,
      sets: updatedSets
    };

    setActiveWorkout(nextState);
    if (normalizedSet.exerciseName) {
      setExpandedActiveLogs(prev => ({ ...prev, [normalizedSet.exerciseName]: true }));
    }

    if (user) {
      try {
        let sessionId = nextState.sessionId;
        if (!sessionId) {
          const sessionsRef = collection(db, 'users', user.uid, 'sessions');
          const newSessionDoc = doc(sessionsRef);
          sessionId = newSessionDoc.id;
          nextState.sessionId = sessionId;
          setActiveWorkout(nextState);
        }

        const activeWorkoutDocRef = doc(db, 'users', user.uid, 'settings', 'activeWorkoutState');
        await setDoc(activeWorkoutDocRef, { session: sanitizeForFirebase(nextState) }, { merge: true });
      } catch (err) {
        console.error("Cloud sync err during inline set save:", err);
      }
    }
  };

  const removeSet = (setId) => {
    setActiveWorkout(prev => {
      const updatedSets = (prev.sets || []).filter(s => s.id !== setId);
      const nextState = { ...prev, sets: updatedSets };
      if (user) {
        const activeWorkoutDocRef = doc(db, 'users', user.uid, 'settings', 'activeWorkoutState');
        const sanitizedNextState = sanitizeForFirebase(nextState);
        setDoc(activeWorkoutDocRef, { session: sanitizedNextState }, { merge: true }).catch(err => console.error("Cloud sync err:", err));
      }
      return nextState;
    });
  };

  // Removes a set when the user unchecks DONE inline
  const handleRemoveInlineSet = (setId) => {
    removeSet(setId);
  };

  const clearRoutineChecklist = async () => {
    updateActiveWorkoutInCloud({ ...activeWorkout, plannedItems: null });
    setDraftWorkout(null);
    localStorage.removeItem(STORAGE_KEYS.DRAFT_WORKOUT);
    if (user) {
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'workouts', 'draft'));
      } catch (err) {
        console.error("Error clearing draft:", err);
      }
    }
  };

  // Detach/clear active routine without ending or wiping out the active workout session or cart
  const handleClearRoutine = async () => {
    setActiveCircuit(null);
    setRoundTally(0);

    const fallbackRest = activeWorkout?.restDuration || 90;
    setTimerActive(false);
    setTimerInitial(fallbackRest);
    setTimerSeconds(fallbackRest);

    const updatedWorkoutState = {
      ...activeWorkout,
      title: 'Calisthenics Progression Session',
      plannedItems: null,
      activeRoutine: null,
      routine: null
    };
    await updateActiveWorkoutInCloud(updatedWorkoutState);

    if (draftWorkout) {
      const updatedAt = new Date().toISOString();
      setDraftWorkout(prev => prev ? {
        ...prev,
        activeRoutine: null,
        routine: null,
        plannedItems: null,
        updatedAt
      } : null);

      if (user) {
        try {
          const draftRef = doc(db, 'users', user.uid, 'workouts', 'draft');
          await setDoc(draftRef, {
            activeRoutine: null,
            routine: null,
            plannedItems: null,
            updatedAt
          }, { merge: true });
        } catch (err) {
          console.error("Error clearing routine from draft workout:", err);
        }
      }
    }
  };

  const logCircuitRound = (currentRoundIndex) => {
    if (!activeCircuit || !activeCircuit.items) return;

    const isLadder = activeCircuit.type === 'ladder';
    const currentRungReps = isLadder ? LADDER_RUNGS[Math.min(currentRoundIndex, LADDER_RUNGS.length - 1)] : null;

    const newSets = activeCircuit.items.map((item, idx) => {
      const displayTarget = isLadder ? `${currentRungReps} Reps` : (item.target || 'Completed');
      return {
        id: Date.now() + Math.floor(Math.random() * 1000) + idx, 
        trackId: 'circuit_custom', 
        exerciseName: item.name,
        repsOrHold: displayTarget,
        rpe: '-',
        formRating: 'Circuit',
        completed: true,
        isDone: true,
        isFailure: false,
        notes: `Round ${currentRoundIndex + 1}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
    });

    setActiveWorkout(prev => {
      const nextState = {
        ...prev,
        sets: [...(prev.sets || []), ...newSets]
      };
      if (user) {
        const activeWorkoutDocRef = doc(db, 'users', user.uid, 'settings', 'activeWorkoutState');
        const sanitizedNextState = sanitizeForFirebase(nextState);
        setDoc(activeWorkoutDocRef, { session: sanitizedNextState }, { merge: true }).catch(err => console.error("Cloud sync err:", err));
      }
      return nextState;
    });
  };

  const handleToggleCircuitItem = (index) => {
    if (!activeCircuit || !activeCircuit.items) return;
    const updatedItems = [...activeCircuit.items];
    updatedItems[index].completed = !updatedItems[index].completed;

    const allCompleted = updatedItems.every(item => item.completed);
    if (allCompleted) {
      logCircuitRound(roundTally);
      setRoundTally(prev => prev + 1);
      updatedItems.forEach(item => { item.completed = false; });
    }

    setActiveCircuit({ ...activeCircuit, items: updatedItems });
  };

  const handleCompleteRoundFastForward = () => {
    if (!activeCircuit || !activeCircuit.items) return;
    logCircuitRound(roundTally);
    setRoundTally(prev => prev + 1);
    const resetItems = activeCircuit.items.map(item => ({ ...item, completed: false }));
    setActiveCircuit({ ...activeCircuit, items: resetItems });
  };

  const startRoutineSession = async (routine) => {
    if (!routine || !routine.items) return;

    const completedPriorSets = (activeWorkout.sets || []).filter(isCompletedSet);
    if (completedPriorSets.length > 0) {
      const now = new Date();
      const dateStr = now.toISOString().split('T')[0];
      const hours = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      const secs = String(now.getSeconds()).padStart(2, '0');

      const priorSession = {
        date: dateStr,
        title: activeWorkout.title || 'Calisthenics Progression Session',
        setsCount: completedPriorSets.length,
        roundsCompleted: roundTally,
        sets: completedPriorSets,
        notes: sessionNotes || '',
        createdAt: `${dateStr}T${hours}:${mins}:${secs}.000Z`
      };

      if (user) {
        try {
          const sessionsRef = collection(db, 'users', user.uid, 'sessions');
          const sanitizedPrior = sanitizeForFirebase(priorSession);
          if (activeWorkout.sessionId) {
            await setDoc(doc(sessionsRef, activeWorkout.sessionId), sanitizedPrior);
          } else {
            await addDoc(sessionsRef, sanitizedPrior);
          }
        } catch (err) {
          console.error("Error auto-saving prior sets session:", err);
        }
      }
    }

    const isCircuit = routine.type === 'amrap' || routine.type === 'stopwatch' || routine.type === 'open' || routine.type === 'ladder';
    if (isCircuit) {
      setActiveCircuit({
        ...routine,
        items: routine.items.map(i => ({ ...i, completed: false }))
      });
      setRoundTally(0);
    } else {
      setActiveCircuit(null);
      setRoundTally(0);
    }

    const sessionState = {
      sessionId: null,
      date: new Date().toISOString().split('T')[0],
      title: routine.name,
      sets: [],
      plannedItems: !isCircuit ? routine.items : null,
      restDuration: routine.restDuration || 90
    };
    
    await updateActiveWorkoutInCloud(sessionState);

    if (routine.type === 'amrap') {
      setTimerInitial(routine.duration);
      setTimerSeconds(routine.duration);
      setTimerActive(true);
    } else if (routine.type === 'stopwatch' || routine.type === 'ladder') {
      setTimerInitial(0);
      setTimerSeconds(0);
      setTimerActive(true);
    } else {
      setTimerInitial(routine.restDuration || 90);
      setTimerSeconds(routine.restDuration || 90);
      setTimerActive(false);
    }

    setSessionNotes('');
    localStorage.removeItem(STORAGE_KEYS.SESSION_NOTES);
    setActiveTab('workout');
  };

  const finishWorkout = async (targetDate) => {
    const rawSets = Array.isArray(activeWorkout.sets) ? activeWorkout.sets : [];
    const completedSets = rawSets.filter(isCompletedSet);
    if (completedSets.length === 0 && roundTally === 0) return;

    const sessionDateObj = targetDate instanceof Date ? targetDate : new Date();
    const y = sessionDateObj.getFullYear();
    const m = String(sessionDateObj.getMonth() + 1).padStart(2, '0');
    const d = String(sessionDateObj.getDate()).padStart(2, '0');
    const dateStr = `${y}-${m}-${d}`;
    const hours = String(sessionDateObj.getHours()).padStart(2, '0');
    const mins = String(sessionDateObj.getMinutes()).padStart(2, '0');
    const secs = String(sessionDateObj.getSeconds()).padStart(2, '0');

    const completedSession = {
      date: dateStr,
      title: activeWorkout.title,
      setsCount: completedSets.length,
      roundsCompleted: roundTally,
      sets: completedSets,
      notes: sessionNotes || '',
      createdAt: `${dateStr}T${hours}:${mins}:${secs}.000Z`
    };

    const sanitizedWorkout = sanitizeForFirebase({
      ...completedSession,
      sets: completedSets,
      setsCount: completedSets.length
    });

    const cleanWorkoutState = {
      ...DEFAULT_WORKOUT_STATE,
      date: new Date().toISOString().split('T')[0]
    };

    // Intentionally leave STORAGE_KEYS.EXERCISE_NOTES and exerciseNotes untouched
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_WORKOUT);
    localStorage.removeItem(STORAGE_KEYS.DRAFT_WORKOUT);
    localStorage.removeItem(STORAGE_KEYS.SESSION_NOTES);

    skipNextBackupRef.current = true;

    if (user) {
      try {
        const sessionsRef = collection(db, 'users', user.uid, 'sessions');
        
        if (activeWorkout.sessionId) {
          const specificDocRef = doc(sessionsRef, activeWorkout.sessionId);
          await setDoc(specificDocRef, sanitizedWorkout);
        } else {
          await addDoc(sessionsRef, sanitizedWorkout);
        }

        await Promise.all([
          deleteDoc(doc(db, 'users', user.uid, 'activeSession', 'current')),
          deleteDoc(doc(db, 'users', user.uid, 'workouts', 'draft'))
        ]);
      } catch (err) {
        console.error("Save error:", err);
      }
    }

    setDraftWorkout(null);
    setSessionNotes('');
    setActiveCircuit(null);
    setRoundTally(0);
    setActiveWorkout(cleanWorkoutState);

    if (user) {
      try {
        const activeWorkoutDocRef = doc(db, 'users', user.uid, 'settings', 'activeWorkoutState');
        await setDoc(activeWorkoutDocRef, { session: sanitizeForFirebase(cleanWorkoutState) }, { merge: true });
      } catch (err) {
        console.error("Failed to reset activeWorkoutState in cloud:", err);
      }
    }

    setActiveTab('history');
  };

  const deleteHistorySession = async (sessionId) => {
    if (user) {
      try {
        const sessionDocRef = doc(db, 'users', user.uid, 'sessions', sessionId);
        await deleteDoc(sessionDocRef);
      } catch (err) {
        console.error("Delete error:", err);
      }
    }
  };

  const handleUpdateSessionDate = async (sessionId, newLocalDate) => {
    if (user) {
      try {
        const sessionDocRef = doc(db, 'users', user.uid, 'sessions', sessionId);
        const y = newLocalDate.getFullYear();
        const m = String(newLocalDate.getMonth() + 1).padStart(2, '0');
        const d = String(newLocalDate.getDate()).padStart(2, '0');
        const dateStr = `${y}-${m}-${d}`;
        const hours = String(newLocalDate.getHours()).padStart(2, '0');
        const mins = String(newLocalDate.getMinutes()).padStart(2, '0');
        const secs = String(newLocalDate.getSeconds()).padStart(2, '0');
          
        await setDoc(sessionDocRef, { 
          date: dateStr,
          createdAt: `${dateStr}T${hours}:${mins}:${secs}.000Z`
        }, { merge: true });
      } catch (err) {
        console.error("Update date error:", err);
      }
    }
  };

  const filteredPathways = MASTER_PATHWAYS.filter(t => {
    const matchesCat = selectedCategory === 'All' || t.category === selectedCategory;
    const searchLower = pathwaySearch.trim().toLowerCase();
      
    const matchesSearch = !searchLower || 
      t.title?.toLowerCase().includes(searchLower) ||
      t.description?.toLowerCase().includes(searchLower) ||
      t.levels1to5?.some(l => l.name?.toLowerCase().includes(searchLower)) ||
      t.levels6to10?.some(l => l.name?.toLowerCase().includes(searchLower));
        
    return matchesCat && matchesSearch;
  });

  const completedActiveSets = (activeWorkout.sets || []).filter(isCompletedSet);

  const groupedSets = completedActiveSets.reduce((acc, set) => {
    if (!set || !set.exerciseName) return acc;
    if (!acc[set.exerciseName]) {
      acc[set.exerciseName] = {
        trackId: set.trackId,
        exerciseName: set.exerciseName,
        sets: []
      };
    }
    acc[set.exerciseName].sets.push(set);
    return acc;
  }, {});

  const toggleActiveLogGroup = (name) => {
    setExpandedActiveLogs(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const toggleHistorySessionDetails = (id) => {
    setExpandedHistoryLogs(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-24 relative">
      {/* STICKY HEADER & NAVIGATION WRAPPER */}
      <div className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-lg">
        {/* HEADER */}
        <header className="px-4 py-3 border-b border-slate-800/60">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-tr from-emerald-500 to-teal-400 p-2 rounded-xl text-slate-950 shadow-lg shadow-emerald-500/20">
                <Zap className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                  Apex Calisthenics
                </h1>
                <p className="text-xs text-slate-400 font-medium">Interactive Progression Framework</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('workout')}
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-700 transition"
              >
                <Dumbbell className="w-4 h-4 text-emerald-400" />
                <span>Session: <strong className="text-emerald-400">{completedActiveSets.length}</strong></span>
              </button>

              {user ? (
                <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700 text-xs">
                  <button
                    onClick={() => setShowAccountModal(true)}
                    className="flex items-center gap-1.5 hover:text-emerald-400 transition"
                    title="Open Account Settings"
                  >
                    <UserIcon className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-slate-300 font-bold max-w-[140px] truncate">
                      {user.displayName || user.email?.split('@')[0] || 'Athlete'}
                    </span>
                  </button>

                  <button
                    onClick={async () => {
                      await signOut(auth);
                      window.location.reload(); 
                    }}
                    className="p-1 hover:text-rose-400 text-slate-400 ml-1 transition border-l border-slate-700 pl-2"
                    title="Sign Out"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-3 py-2 rounded-xl transition shadow-md shadow-emerald-500/10"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Sign In</span>
                </button>
              )}
            </div>
          </div>
        </header>

        {/* NAVIGATION TABS */}
        <nav className="px-4">
          <div className="max-w-5xl mx-auto flex overflow-x-auto space-x-1 scrollbar-none py-2">
            {[
              { id: 'roadmap', label: 'Skill Pathways', icon: Target },
              { id: 'mobility', label: 'Mobility & Recovery', icon: HeartPulse },
              { id: 'routines', label: 'Routines', icon: Layers },
              { id: 'workout', label: 'Active Workout', icon: Activity },
              { id: 'history', label: 'Log History', icon: BarChart3 }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
                    isActive
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* MAIN CONTAINER */}
      <main className="max-w-5xl mx-auto px-4 py-6">

        {/* --- TAB 1: ROADMAP & SKILL PATHWAYS --- */}
        {activeTab === 'roadmap' && (
          <SkillPathwaysView
            workoutHistory={workoutHistory}
            userLevels={userLevels}
            pathwaySearch={pathwaySearch}
            setPathwaySearch={setPathwaySearch}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            filteredPathways={filteredPathways}
            expandedPathway={expandedPathway}
            setExpandedPathway={setExpandedPathway}
            unlockedPhases={unlockedPhases}
            activePhaseTab={activePhaseTab}
            setActivePhaseTab={setActivePhaseTab}
            setPendingUnlockTrack={setPendingUnlockTrack}
            updateLevel={updateLevel}
            setSelectedExerciseDemo={setSelectedExerciseDemo}
            setLoggingExercise={setLoggingExercise}
            onAddToCart={handleAddToCart}
          />
        )}
          
        {/* --- TAB: MOBILITY & RECOVERY --- */}
        {activeTab === 'mobility' && (
          <MobilityView />
        )}

        {/* --- TAB 2: ROUTINES --- */}
        {activeTab === 'routines' && (
          <RoutinesView
            routines={routines}
            expandedRoutine={expandedRoutine}
            setExpandedRoutine={setExpandedRoutine}
            startRoutineSession={startRoutineSession}
            deleteRoutine={deleteRoutine}
            setIsBuildingRoutine={setIsBuildingRoutine}
          />
        )}

        {/* --- TAB 3: ACTIVE WORKOUT LOGGER --- */}
        {activeTab === 'workout' && (
          <ActiveWorkoutView
            activeWorkout={activeWorkout}
            draftWorkout={draftWorkout}
            workoutHistory={workoutHistory}
            user={user}
            finishWorkout={finishWorkout}
            timerSeconds={timerSeconds}
            formatTime={formatTime}
            startTimer={startTimer}
            toggleTimer={toggleTimer}
            resetTimer={resetTimer}
            adjustTimer={adjustTimer}
            timerActive={timerActive}
            activeCircuit={activeCircuit}
            roundTally={roundTally}
            handleCompleteRoundFastForward={handleCompleteRoundFastForward}
            handleToggleCircuitItem={handleToggleCircuitItem}
            setActiveCircuit={setActiveCircuit}
            clearRoutineChecklist={clearRoutineChecklist}
            onClearRoutine={handleClearRoutine}
            adjustPlannedItemLevel={adjustPlannedItemLevel}
            updatePlannedItemRest={updatePlannedItemRest}
            onRemoveFromCart={handleRemoveFromCart}
            setLoggingExercise={setLoggingExercise}
            onLogInlineSet={handleLogInlineSet}
            onRemoveInlineSet={handleRemoveInlineSet}
            groupedSets={groupedSets}
            expandedActiveLogs={expandedActiveLogs}
            toggleActiveLogGroup={toggleActiveLogGroup}
            sessionNotes={sessionNotes}
            setSessionNotes={setSessionNotes}
            exerciseNotes={exerciseNotes}
            onUpdateExerciseNote={handleUpdateExerciseNote}
            setEditingSet={setEditingSet}
            removeSet={removeSet}
            setActiveTab={setActiveTab}
          />
        )}

        {/* --- TAB 4: LOG HISTORY --- */}
        {activeTab === 'history' && (
          <HistoryView
            workoutHistory={workoutHistory}
            expandedHistoryLogs={expandedHistoryLogs}
            toggleHistorySessionDetails={toggleHistorySessionDetails}
            deleteHistorySession={deleteHistorySession}
            handleUpdateSessionDate={handleUpdateSessionDate}
          />
        )}

      </main>

      {/* FLOATING WORKOUT CART PILL */}
      {draftWorkout && draftWorkout.queuedExercises && draftWorkout.queuedExercises.length > 0 && activeTab !== 'workout' && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-4">
          <button
            onClick={() => setActiveTab('workout')}
            className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 px-5 py-3 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all font-bold group"
          >
            <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span>Workout Cart</span>
            <span className="bg-slate-950 text-emerald-400 w-6 h-6 rounded-full flex items-center justify-center text-xs ml-1">
              {draftWorkout.queuedExercises.length}
            </span>
          </button>
        </div>
      )}

      {/* MODALS */}
      {pendingUnlockTrack && <UnlockConfirmModal trackTitle={pendingUnlockTrack.title} onConfirm={handleConfirmUnlock} onClose={() => setPendingUnlockTrack(null)} />}
        
      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} />
      )}

      {showAccountModal && user && (
        <AccountSettingsModal user={user} onClose={() => setShowAccountModal(false)} />
      )}
    
      {selectedExerciseDemo && (
        <ExerciseFormVisualizer 
          exercise={selectedExerciseDemo} 
          onClose={() => setSelectedExerciseDemo(null)} 
        />
      )}

      {isBuildingRoutine && (
        <RoutineBuilderModal
          onClose={() => setIsBuildingRoutine(false)}
          onSave={(newRoutine) => saveRoutinesToFirebase([...routines, newRoutine])}
        />
      )}

      {loggingExercise && (
        <LogSetModal
          levelData={loggingExercise.levelData}
          trackId={loggingExercise.trackId}
          restDuration={loggingExercise.customRestTime || activeWorkout.restDuration || 90}
          onClose={() => setLoggingExercise(null)}
          onSave={handleSaveSet}
          onStartTimer={startTimer}
        />
      )}

      {editingSet && (
        <LogSetModal
          initialSetData={editingSet}
          trackId={editingSet.trackId}
          restDuration={activeWorkout.restDuration || 90}
          onClose={() => setEditingSet(null)}
          onSave={handleSaveSet}
          onStartTimer={startTimer}
        />
      )}
        
      <GlobalFeedback />
    </div>
  );
}
