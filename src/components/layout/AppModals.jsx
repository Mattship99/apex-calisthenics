import React from 'react';
import { ShoppingCart } from 'lucide-react';

import AuthModal from '../ui/AuthModal';
import AccountSettingsModal from '../ui/AccountSettingsModal';
import UnlockConfirmModal from '../workout/UnlockConfirmModal';
import LogSetModal from '../workout/LogSetModal';
import ExerciseFormVisualizer from '../workout/ExerciseFormVisualizer';
import RoutineBuilderModal from '../workout/RoutineBuilderModal';
import GlobalFeedback from '../ui/GlobalFeedback';

export default function AppModals({
  activeTab,
  setActiveTab,
  draftWorkout,
  user,
  pendingUnlockTrack,
  onConfirmUnlock,
  onCloseUnlock,
  showAuthModal,
  onCloseAuthModal,
  showAccountModal,
  onCloseAccountModal,
  selectedExerciseDemo,
  onCloseExerciseDemo,
  isBuildingRoutine,
  onCloseRoutineBuilder,
  onSaveRoutine,
  editingRoutine,
  onCloseEditRoutine,
  onUpdateRoutine,
  loggingExercise,
  onCloseLoggingExercise,
  editingSet,
  onCloseEditingSet,
  activeWorkoutRestDuration,
  onSaveSet,
  onStartTimer,
  onAdjustTimer
}) {
  return (
    <>
      {/* FLOATING WORKOUT CART PILL */}
      {draftWorkout &&
        draftWorkout.queuedExercises &&
        draftWorkout.queuedExercises.length > 0 &&
        activeTab !== 'workout' && (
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
      {pendingUnlockTrack && (
        <UnlockConfirmModal
          trackTitle={pendingUnlockTrack.title}
          onConfirm={onConfirmUnlock}
          onClose={onCloseUnlock}
        />
      )}

      {showAuthModal && <AuthModal onClose={onCloseAuthModal} />}

      {showAccountModal && user && (
        <AccountSettingsModal user={user} onClose={onCloseAccountModal} />
      )}

      {selectedExerciseDemo && (
        <ExerciseFormVisualizer
          exercise={selectedExerciseDemo}
          onClose={onCloseExerciseDemo}
        />
      )}

      {isBuildingRoutine && (
        <RoutineBuilderModal
          onClose={onCloseRoutineBuilder}
          onSave={onSaveRoutine}
        />
      )}

      {Boolean(editingRoutine) && (
        <RoutineBuilderModal
          initialRoutine={editingRoutine}
          onUpdate={(updated) => {
            onUpdateRoutine?.(updated);
            onCloseEditRoutine?.();
          }}
          onClose={onCloseEditRoutine}
        />
      )}

      {loggingExercise && (
        <LogSetModal
          levelData={loggingExercise.levelData}
          trackId={loggingExercise.trackId}
          restDuration={
            loggingExercise.customRestTime || activeWorkoutRestDuration || 90
          }
          onClose={onCloseLoggingExercise}
          onSave={onSaveSet}
          onStartTimer={onStartTimer}
          onAdjustTimer={onAdjustTimer}
        />
      )}

      {editingSet && (
        <LogSetModal
          initialSetData={editingSet}
          trackId={editingSet.trackId}
          restDuration={activeWorkoutRestDuration || 90}
          onClose={onCloseEditingSet}
          onSave={onSaveSet}
          onStartTimer={onStartTimer}
          onAdjustTimer={onAdjustTimer}
        />
      )}

      <GlobalFeedback />
    </>
  );
}
