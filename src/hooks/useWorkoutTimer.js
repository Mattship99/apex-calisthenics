import { useState, useEffect, useRef, useCallback } from 'react';

export function useWorkoutTimer({
  activeWorkout,
  activeCircuit,
  updateActiveWorkoutInCloud
}) {
  const [timerSeconds, setTimerSeconds] = useState(90);
  const [timerInitial, setTimerInitial] = useState(90);
  const [timerActive, setTimerActive] = useState(false);
  const audioCtxRef = useRef(null);

  const playBeep = useCallback(() => {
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
  }, []);

  useEffect(() => {
    let interval = null;
    if (timerActive) {
      interval = setInterval(() => {
        setTimerSeconds((sec) => {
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
  }, [timerActive, activeCircuit, playBeep]);

  const startTimer = useCallback((seconds) => {
    setTimerInitial(seconds);
    setTimerSeconds(seconds);
    setTimerActive(true);
    if (typeof updateActiveWorkoutInCloud === 'function') {
      updateActiveWorkoutInCloud({ ...activeWorkout, restDuration: seconds });
    }
  }, [activeWorkout, updateActiveWorkoutInCloud]);

  const toggleTimer = useCallback(() => {
    setTimerActive((prev) => !prev);
  }, []);

  const resetTimer = useCallback(() => {
    setTimerActive(false);
    setTimerSeconds(timerInitial);
  }, [timerInitial]);

  const adjustTimer = useCallback((deltaSeconds) => {
    setTimerSeconds((prev) => Math.max(0, prev + deltaSeconds));
  }, []);

  const formatTime = useCallback((totalSecs) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }, []);

  return {
    timerSeconds,
    setTimerSeconds,
    timerInitial,
    setTimerInitial,
    timerActive,
    setTimerActive,
    audioCtxRef,
    playBeep,
    startTimer,
    toggleTimer,
    resetTimer,
    adjustTimer,
    formatTime
  };
}
