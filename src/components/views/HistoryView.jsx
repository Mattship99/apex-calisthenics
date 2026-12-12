import React, { useState } from 'react';
import { BarChart3, Cloud, Trash2, ChevronDown, Calendar, Check, X } from 'lucide-react';
import DeleteWorkoutModal from '../workout/DeleteWorkoutModal';

export default function HistoryView({
  workoutHistory,
  expandedHistoryLogs,
  toggleHistorySessionDetails,
  deleteHistorySession,
  handleUpdateSessionDate
}) {
  const [editingSessionId, setEditingSessionId] = useState(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');
  const [workoutToDelete, setWorkoutToDelete] = useState(null);

  // Helper to safely convert stored dates (Firestore Timestamps, ISO strings, or YYYY-MM-DD) into a local Date object
  const parseLocalDate = (dateInput) => {
    if (!dateInput) return new Date();
    if (typeof dateInput.toDate === 'function') {
      return dateInput.toDate();
    }
    if (dateInput instanceof Date) {
      return dateInput;
    }
    if (typeof dateInput === 'string') {
      if (dateInput.includes('T')) {
        return new Date(dateInput);
      }
      if (dateInput.includes('-')) {
        const parts = dateInput.split('T')[0].split('-').map(Number);
        if (parts.length === 3) {
          const [y, m, d] = parts;
          return new Date(y, m - 1, d, 0, 0, 0);
        }
      }
    }
    const parsed = new Date(dateInput);
    return isNaN(parsed.getTime()) ? new Date() : parsed;
  };

  // Helper to format stored dates into friendly text with 12-hour AM/PM time
  const formatDate = (session) => {
    const dateInput = session.date;
    const createdAt = session.createdAt;
    
    if (!dateInput) return '';
    
    // Try to extract hours and minutes from createdAt if available, otherwise parse from dateInput
    let dateObj = parseLocalDate(dateInput);
    if (createdAt && createdAt.includes('T')) {
      const timePart = createdAt.split('T')[1];
      if (timePart) {
        const [h, m] = timePart.split(':').map(Number);
        if (!isNaN(h) && !isNaN(m)) {
          dateObj.setHours(h, m);
        }
      }
    }

    if (isNaN(dateObj.getTime())) return dateInput;
    return dateObj.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  // Helper to ensure input value is strictly YYYY-MM-DD using local time components
  const getInputValue = (dateInput) => {
    const dateObj = parseLocalDate(dateInput);
    if (isNaN(dateObj.getTime())) {
      const today = new Date();
      const y = today.getFullYear();
      const m = String(today.getMonth() + 1).padStart(2, '0');
      const d = String(today.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  // Helper to extract time in consistent 24-hour HH:mm format for the time input from createdAt or session date
  const getTimeInputValue = (session) => {
    if (session.createdAt && session.createdAt.includes('T')) {
      const timePart = session.createdAt.split('T')[1];
      if (timePart) {
        const [h, m] = timePart.split(':');
        if (h && m) {
          return `${h.padStart(2, '0')}:${m.padStart(2, '0')}`;
        }
      }
    }
    const dateObj = parseLocalDate(session.date);
    if (isNaN(dateObj.getTime())) return '12:00';
    const hours = String(dateObj.getHours()).padStart(2, '0');
    const minutes = String(dateObj.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const startEditing = (session) => {
    setEditingSessionId(session.id);
    setNewDate(getInputValue(session.date));
    setNewTime(getTimeInputValue(session));
  };

  const cancelEditing = () => {
    setEditingSessionId(null);
    setNewDate('');
    setNewTime('');
  };

  const saveEditing = async (sessionId) => {
    if (!newDate) return;
    
    const [year, month, day] = newDate.split('-').map(Number);
    let hours = 0;
    let minutes = 0;
    
    if (newTime && newTime.includes(':')) {
      const [parsedH, parsedM] = newTime.split(':').map(Number);
      if (!isNaN(parsedH)) hours = parsedH;
      if (!isNaN(parsedM)) minutes = parsedM;
    }

    const combinedLocalDate = new Date(year, month - 1, day, hours, minutes, 0);

    if (handleUpdateSessionDate) {
      await handleUpdateSessionDate(sessionId, combinedLocalDate);
    }
    setEditingSessionId(null);
    setNewDate('');
    setNewTime('');
  };

  const handleConfirmDelete = async () => {
    if (!workoutToDelete) return;
    const targetId = workoutToDelete.id;
    setWorkoutToDelete(null);
    if (deleteHistorySession) {
      await deleteHistorySession(targetId);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between shadow-lg">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-emerald-400" />
            Training History
          </h2>
          <p className="text-sm text-slate-400 mt-1">Review consistent progression over time.</p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-xl border border-emerald-500/20 text-xs font-bold">
          <Cloud className="w-4 h-4" />
          <span>Auto-Saved</span>
        </div>
      </div>

      {workoutHistory.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center shadow-lg">
          <BarChart3 className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-medium text-sm">No saved sessions found yet.</p>
          <p className="text-xs text-slate-500 mt-1">Complete your first workout in the "Active Workout" tab to save it here!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {workoutHistory.map((session) => {
            const isExpanded = expandedHistoryLogs[session.id];
            const isEditing = editingSessionId === session.id;
            
            const sessionSummary = (session.sets || []).reduce((acc, s) => {
              if (s && s.exerciseName) {
                acc[s.exerciseName] = (acc[s.exerciseName] || 0) + 1;
              }
              return acc;
            }, {});

            return (
              <div key={session.id} className="bg-slate-900 border border-slate-800 rounded-2xl hover:border-slate-700 transition overflow-hidden shadow-lg">
                <div className="p-5 border-b border-slate-800 pb-4 bg-slate-900/60">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-slate-100">{session.title}</h3>
                      
                      {isEditing ? (
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                          <div className="relative">
                            <input
                              type="date"
                              value={newDate}
                              onChange={(e) => setNewDate(e.target.value)}
                              onClick={(e) => e.target.showPicker?.()}
                              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-medium cursor-pointer"
                            />
                          </div>
                          <div className="relative">
                            <input
                              type="time"
                              value={newTime}
                              onChange={(e) => setNewTime(e.target.value)}
                              onClick={(e) => e.target.showPicker?.()}
                              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-medium cursor-pointer"
                            />
                          </div>
                          <button
                            onClick={() => saveEditing(session.id)}
                            className="p-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 rounded-xl transition shadow-sm"
                            title="Save Date & Time"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={cancelEditing}
                            className="p-1.5 bg-slate-800 border border-slate-700 text-slate-400 hover:text-slate-200 rounded-xl transition shadow-sm"
                            title="Cancel"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-slate-400 font-medium">{formatDate(session)}</span>
                          <button
                            onClick={() => startEditing(session)}
                            className="text-[10px] text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20 transition"
                          >
                            <Calendar className="w-3 h-3" />
                            Edit Date
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="bg-emerald-500/10 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/20">
                        {session.roundsCompleted > 0 ? `${session.roundsCompleted} Rounds | ` : ''}{session.setsCount || 0} Sets Total
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setWorkoutToDelete(session);
                        }}
                        className="p-2 text-slate-500 hover:text-rose-400 transition bg-slate-950 rounded-xl border border-slate-800 shadow-sm"
                        title="Delete Entire Session"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {sessionSummary && Object.keys(sessionSummary).length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {Object.entries(sessionSummary).map(([exName, count]) => (
                        <span key={exName} className="bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-sm">
                          {count}x {exName}
                        </span>
                      ))}
                    </div>
                  )}

                  {session.notes && (
                    <p className="text-xs text-slate-400 mb-3 bg-slate-950 p-3 rounded-xl border border-slate-800/80 italic">
                      "{session.notes}"
                    </p>
                  )}

                  <button 
                    onClick={() => toggleHistorySessionDetails(session.id)}
                    className="text-xs font-bold text-emerald-400 flex items-center gap-1 hover:text-emerald-300 transition mt-1"
                  >
                    {isExpanded ? 'Hide Full Set Log' : 'View Detailed Set Log'}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                  </button>
                </div>

                {isExpanded && session.sets && (
                  <div className="p-5 bg-slate-900/40 space-y-2 max-h-96 overflow-y-auto">
                    {session.sets.map((s, idx) => (
                      <div key={idx} className="text-xs bg-slate-950 p-3 rounded-xl border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-sm">
                        <span className="font-bold text-slate-200">{s.exerciseName}</span>
                        <div className="flex gap-4">
                          <span className="text-emerald-400 font-bold w-16 text-right">{s.repsOrHold}</span>
                          <span className="text-amber-400 w-12 text-right">RPE {s.rpe}</span>
                          <span className="text-slate-400 w-16 text-right">{s.formRating}</span>
                        </div>
                        {s.notes && <span className="text-amber-300 italic sm:ml-2">"{s.notes}"</span>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <DeleteWorkoutModal
        isOpen={Boolean(workoutToDelete)}
        workout={workoutToDelete}
        onCancel={() => setWorkoutToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
