import React, { useEffect, useMemo, useState } from 'react';
import { X, Trash2, ChevronUp, ChevronDown, GripVertical, RefreshCw } from 'lucide-react';
import { MASTER_PATHWAYS } from '../../data/constants';

function flattenPathwayLevels(pathways) {
  const options = [];
  (pathways || []).forEach((track) => {
    const levels = [...(track.levels1to5 || []), ...(track.levels6to10 || [])];
    levels.forEach((lvl) => {
      options.push({
        key: `${track.id}::${lvl.level}`,
        trackId: track.id,
        trackTitle: track.title,
        level: lvl.level,
        name: lvl.name,
        target: lvl.target || '10 reps',
      });
    });
  });
  return options;
}

function normalizeItem(item, index) {
  return {
    uid: item?.uid || `${item?.trackId || 'custom'}-${item?.level ?? 'x'}-${index}`,
    trackId: item?.trackId ?? 'custom',
    trackTitle: item?.trackTitle || 'Custom Movement',
    level: item?.level ?? 1,
    name: item?.name || 'Custom Exercise',
    sets: Number(item?.sets) > 0 ? Number(item.sets) : 3,
    target: item?.target || '10 reps',
    restDuration: Number.isFinite(Number(item?.restDuration)) ? Number(item.restDuration) : 90,
    completed: Boolean(item?.completed),
  };
}

export default function RoutineBuilderModal({
  onClose,
  onSave,
  initialRoutine = null,
  onUpdate,
}) {
  const isEditing = Boolean(initialRoutine && initialRoutine.id !== undefined);

  const [routineName, setRoutineName] = useState('');
  const [routineType, setRoutineType] = useState('open');
  const [durationMinutes, setDurationMinutes] = useState(20);
  const [restSeconds, setRestSeconds] = useState(90);
  const [notes, setNotes] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);

  const [dragIndex, setDragIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [swappingIndex, setSwappingIndex] = useState(null);
  const [customSwapName, setCustomSwapName] = useState('');

  const allPathwayOptions = useMemo(() => flattenPathwayLevels(MASTER_PATHWAYS), []);

  useEffect(() => {
    if (initialRoutine) {
      setRoutineName(initialRoutine.name || '');
      setRoutineType(initialRoutine.type || 'open');
      const initialDuration = Number(initialRoutine.duration);
      setDurationMinutes(initialDuration > 0 ? Math.round(initialDuration / 60) : 20);
      const defaultRest = Number(initialRoutine.restDuration);
      setRestSeconds(Number.isFinite(defaultRest) && defaultRest > 0 ? defaultRest : 90);
      setNotes(initialRoutine.notes ?? initialRoutine.description ?? '');
      setSelectedItems(
        Array.isArray(initialRoutine.items)
          ? initialRoutine.items.map((item, idx) => ({
              ...normalizeItem(item, idx),
              restDuration:
                Number.isFinite(Number(item?.restDuration))
                  ? Number(item.restDuration)
                  : Number.isFinite(defaultRest) && defaultRest > 0
                    ? defaultRest
                    : 90,
            }))
          : []
      );
    } else {
      setRoutineName('');
      setRoutineType('open');
      setDurationMinutes(20);
      setRestSeconds(90);
      setNotes('');
      setSelectedItems([]);
    }
    setDragIndex(null);
    setDragOverIndex(null);
    setSwappingIndex(null);
    setCustomSwapName('');
  }, [initialRoutine]);

  const handleToggleExercise = (track, level) => {
    const exists = selectedItems.some(
      (i) => i.trackId === track.id && i.level === level.level
    );
    if (exists) {
      setSelectedItems((prev) =>
        prev.filter((i) => !(i.trackId === track.id && i.level === level.level))
      );
    } else {
      setSelectedItems((prev) => [
        ...prev,
        {
          uid: `${track.id}-${level.level}-${Date.now()}-${prev.length}`,
          trackId: track.id,
          trackTitle: track.title,
          level: level.level,
          name: level.name,
          sets: 3,
          target: level.target || '10 reps',
          restDuration: Number(restSeconds),
          completed: false,
        },
      ]);
    }
  };

  const handleItemFieldChange = (index, field, value) => {
    setSelectedItems((prev) =>
      prev.map((item, idx) => {
        if (idx !== index) return item;
        if (field === 'sets') {
          const parsed = Math.max(1, Number(value) || 1);
          return { ...item, sets: parsed };
        }
        if (field === 'restDuration') {
          const parsed = Math.max(0, Number(value) || 0);
          return { ...item, restDuration: parsed };
        }
        return { ...item, [field]: value };
      })
    );
  };

  const handleRemoveItem = (index) => {
    setSelectedItems((prev) => prev.filter((_, idx) => idx !== index));
    if (swappingIndex === index) {
      setSwappingIndex(null);
      setCustomSwapName('');
    }
  };

  const moveItem = (fromIndex, toIndex) => {
    if (
      fromIndex === null ||
      toIndex === null ||
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= selectedItems.length ||
      toIndex >= selectedItems.length
    ) {
      return;
    }
    setSelectedItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
    if (swappingIndex === fromIndex) {
      setSwappingIndex(toIndex);
    }
  };

  const handleDragStart = (e, index) => {
    setDragIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(index));
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    const fromData = Number(e.dataTransfer.getData('text/plain'));
    const sourceIndex = dragIndex !== null ? dragIndex : Number.isInteger(fromData) ? fromData : -1;
    moveItem(sourceIndex, dropIndex);
    setDragIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    setDragOverIndex(null);
  };

  const openSwapEditor = (index) => {
    if (swappingIndex === index) {
      setSwappingIndex(null);
      setCustomSwapName('');
      return;
    }
    setSwappingIndex(index);
    setCustomSwapName(selectedItems[index]?.name || '');
  };

  const handleSwapFromPathway = (index, optionKey) => {
    const chosen = allPathwayOptions.find((opt) => opt.key === optionKey);
    if (!chosen) return;
    setSelectedItems((prev) =>
      prev.map((item, idx) =>
        idx === index
          ? {
              ...item,
              trackId: chosen.trackId,
              trackTitle: chosen.trackTitle,
              level: chosen.level,
              name: chosen.name,
              target: chosen.target || item.target || '10 reps',
            }
          : item
      )
    );
    setCustomSwapName(chosen.name);
  };

  const handleApplyCustomSwap = (index) => {
    const trimmed = customSwapName.trim();
    if (!trimmed) return;
    setSelectedItems((prev) =>
      prev.map((item, idx) =>
        idx === index
          ? {
              ...item,
              trackId: 'custom',
              trackTitle: 'Custom Movement',
              level: item.level ?? 1,
              name: trimmed,
            }
          : item
      )
    );
    setSwappingIndex(null);
  };

  const handleSaveRoutine = (e) => {
    e.preventDefault();
    const trimmedName = routineName.trim();
    if (!trimmedName || selectedItems.length === 0) return;

    const cleanedItems = selectedItems.map(({ uid, ...rest }) => ({
      ...rest,
      sets: Math.max(1, Number(rest.sets) || 1),
      target: (rest.target || '10 reps').trim() || '10 reps',
      restDuration: Math.max(0, Number(rest.restDuration) || 0),
    }));

    const payload = {
      ...(isEditing ? initialRoutine : {}),
      id: isEditing ? initialRoutine.id : Date.now(),
      name: trimmedName,
      type: routineType,
      duration: routineType === 'amrap' ? Math.max(1, Number(durationMinutes) || 1) * 60 : 0,
      restDuration: Number(restSeconds),
      notes: notes.trim(),
      items: cleanedItems,
    };

    if (isEditing && typeof onUpdate === 'function') {
      onUpdate(payload);
    } else if (typeof onSave === 'function') {
      onSave(payload);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl p-6 space-y-4 my-8">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
              {isEditing ? 'Template Editor' : 'Template Creator'}
            </span>
            <h3 className="text-lg font-bold text-slate-100">
              {isEditing ? 'Edit Custom Workout Routine' : 'Build Custom Workout Routine'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSaveRoutine} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Routine Name:</label>
            <input
              type="text"
              placeholder="e.g. Custom Conditioning Circuit"
              value={routineName}
              onChange={(e) => setRoutineName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 font-bold"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Routine Mode / Style:</label>
              <select
                value={routineType}
                onChange={(e) => setRoutineType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 font-medium"
              >
                <option value="open">Standard / Open Circuit</option>
                <option value="amrap">AMRAP (Timed Countdown)</option>
                <option value="stopwatch">For Time / Stopwatch</option>
                <option value="ladder">Pyramid Ladder (1-10-1)</option>
              </select>
            </div>

            {routineType === 'amrap' ? (
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">AMRAP Duration (Minutes):</label>
                <input
                  type="number"
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 font-medium"
                  min={1}
                  max={120}
                />
              </div>
            ) : (
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Default Rest Between Sets:</label>
                <select
                  value={restSeconds}
                  onChange={(e) => setRestSeconds(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 font-medium"
                >
                  <option value={45}>45 Seconds</option>
                  <option value={60}>60 Seconds</option>
                  <option value={90}>90 Seconds</option>
                  <option value={120}>2 Minutes</option>
                  <option value={180}>3 Minutes</option>
                </select>
              </div>
            )}
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Notes / Focus (Optional):</label>
            <textarea
              rows={2}
              placeholder="Tempo cues, equipment notes, or progression goals..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 resize-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2">
              Select Exercises / Circuit Stations:
            </label>
            <div className="max-h-48 overflow-y-auto space-y-3 pr-2 border border-slate-800 rounded-xl p-3 bg-slate-950/60">
              {MASTER_PATHWAYS.map((track) => (
                <div key={track.id} className="space-y-1.5">
                  <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                    {track.title}
                  </span>
                  <div className="grid gap-1">
                    {track.levels1to5?.map((lvl) => {
                      const isSelected = selectedItems.some(
                        (i) => i.trackId === track.id && i.level === lvl.level
                      );
                      return (
                        <div
                          key={`l1-${lvl.level}`}
                          onClick={() => handleToggleExercise(track, lvl)}
                          className={`text-xs p-2.5 rounded-lg border cursor-pointer flex items-center justify-between transition ${
                            isSelected
                              ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200 font-bold'
                              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <span>
                            Lvl {lvl.level}: {lvl.name}
                          </span>
                          <span className="text-[10px] text-slate-400">{lvl.target}</span>
                        </div>
                      );
                    })}
                    {track.levels6to10?.map((lvl) => {
                      const isSelected = selectedItems.some(
                        (i) => i.trackId === track.id && i.level === lvl.level
                      );
                      return (
                        <div
                          key={`l6-${lvl.level}`}
                          onClick={() => handleToggleExercise(track, lvl)}
                          className={`text-xs p-2.5 rounded-lg border cursor-pointer flex items-center justify-between transition ${
                            isSelected
                              ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200 font-bold'
                              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <span>
                            Lvl {lvl.level}: {lvl.name}
                          </span>
                          <span className="text-[10px] text-slate-400">{lvl.target}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedItems.length > 0 && (
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">
                Order & Configure Stations ({selectedItems.length}):
              </label>
              <div className="max-h-72 overflow-y-auto space-y-2 pr-1 border border-slate-800 rounded-xl p-3 bg-slate-950/60">
                {selectedItems.map((item, index) => {
                  const isSwapping = swappingIndex === index;
                  const currentOptionKey = `${item.trackId}::${item.level}`;
                  const hasPathwayOption = allPathwayOptions.some((o) => o.key === currentOptionKey);

                  return (
                    <div
                      key={item.uid || `selected-${index}`}
                      draggable
                      onDragStart={(e) => handleDragStart(e, index)}
                      onDragOver={(e) => handleDragOver(e, index)}
                      onDrop={(e) => handleDrop(e, index)}
                      onDragEnd={handleDragEnd}
                      className={`bg-slate-900 border p-2.5 rounded-xl space-y-2 transition ${
                        dragOverIndex === index && dragIndex !== index
                          ? 'border-emerald-400 bg-emerald-500/10'
                          : 'border-slate-800'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          <span
                            className="text-slate-500 hover:text-slate-300 cursor-grab active:cursor-grabbing shrink-0"
                            title="Drag to reorder"
                          >
                            <GripVertical className="w-4 h-4" />
                          </span>
                          <div className="flex flex-col shrink-0">
                            <button
                              type="button"
                              onClick={() => moveItem(index, index - 1)}
                              disabled={index === 0}
                              className="text-slate-400 hover:text-emerald-400 disabled:opacity-25 leading-none p-0.5"
                              title="Move up"
                            >
                              <ChevronUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveItem(index, index + 1)}
                              disabled={index === selectedItems.length - 1}
                              className="text-slate-400 hover:text-emerald-400 disabled:opacity-25 leading-none p-0.5"
                              title="Move down"
                            >
                              <ChevronDown className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold text-slate-200 truncate">
                              {index + 1}. {item.name}
                            </div>
                            <div className="text-[10px] text-slate-400">
                              {item.trackTitle} (Lvl {item.level})
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 justify-end">
                          <label className="flex items-center gap-1 text-[10px] text-slate-400">
                            <span>Sets</span>
                            <input
                              type="number"
                              min={1}
                              max={30}
                              value={item.sets}
                              onChange={(e) => handleItemFieldChange(index, 'sets', e.target.value)}
                              className="w-12 bg-slate-950 border border-slate-800 rounded-lg px-1.5 py-1 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-semibold text-center"
                            />
                          </label>

                          <label className="flex items-center gap-1 text-[10px] text-slate-400">
                            <span>Target</span>
                            <input
                              type="text"
                              value={item.target}
                              onChange={(e) => handleItemFieldChange(index, 'target', e.target.value)}
                              placeholder="10 reps"
                              className="w-24 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-semibold text-center"
                            />
                          </label>

                          <label className="flex items-center gap-1 text-[10px] text-slate-400">
                            <span>Rest(s)</span>
                            <input
                              type="number"
                              min={0}
                              max={600}
                              step={5}
                              value={item.restDuration}
                              onChange={(e) =>
                                handleItemFieldChange(index, 'restDuration', e.target.value)
                              }
                              className="w-16 bg-slate-950 border border-slate-800 rounded-lg px-1.5 py-1 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-semibold text-center"
                            />
                          </label>

                          <button
                            type="button"
                            onClick={() => openSwapEditor(index)}
                            className={`p-1 rounded-lg border transition ${
                              isSwapping
                                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-emerald-300'
                            }`}
                            title="Swap exercise"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleRemoveItem(index)}
                            className="text-slate-400 hover:text-rose-400 p-1 transition"
                            title="Remove exercise"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {isSwapping && (
                        <div className="pt-2 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] font-semibold text-slate-400 block mb-1">
                              Swap from MASTER_PATHWAYS:
                            </label>
                            <select
                              value={hasPathwayOption ? currentOptionKey : ''}
                              onChange={(e) => handleSwapFromPathway(index, e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                            >
                              {!hasPathwayOption && (
                                <option value="">Custom / Current Movement</option>
                              )}
                              {allPathwayOptions.map((opt) => (
                                <option key={opt.key} value={opt.key}>
                                  {opt.trackTitle} — Lvl {opt.level}: {opt.name}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="text-[10px] font-semibold text-slate-400 block mb-1">
                              Or enter custom exercise name:
                            </label>
                            <div className="flex gap-1.5">
                              <input
                                type="text"
                                value={customSwapName}
                                onChange={(e) => setCustomSwapName(e.target.value)}
                                placeholder="e.g. Archer Push-Ups"
                                className="flex-1 min-w-0 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                              />
                              <button
                                type="button"
                                onClick={() => handleApplyCustomSwap(index)}
                                className="px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-300 text-[11px] font-bold transition shrink-0"
                              >
                                Apply
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="pt-2 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl border border-slate-700 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={selectedItems.length === 0 || !routineName.trim()}
              className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition shadow-lg ${
                selectedItems.length > 0 && routineName.trim()
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              {isEditing ? 'Update Routine' : 'Save Routine'} ({selectedItems.length} stations)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
