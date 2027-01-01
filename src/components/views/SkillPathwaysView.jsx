import React, { useState } from 'react';
import {
  Trophy, Search, X, Lock as LockIcon, Target, Eye, Plus,
  CheckCircle, ShieldAlert, ChevronDown, Info, GitBranch, ArrowUpRight,
  Dumbbell, ShoppingCart
} from 'lucide-react';
import { MASTER_PATHWAYS, PILLAR_MAPPINGS, ACCESSORY_CONDITIONING_POOL } from '../../data/constants';
import TendonWarningPill from '../dashboard/TendonWarningPill';
import BalanceRadar from '../dashboard/BalanceRadar';
import VolumeSuggestion from '../dashboard/VolumeSuggestions.jsx';
import ExerciseGuideModal from '../workout/ExerciseGuideModal';

const ACCESSORY_CATEGORIES = [
  'Prehab & Scapula',
  'Rings & Straight-Arm',
  'Conditioning / AMRAP',
  'Extra Lower/Core'
];

const tokenizeText = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.flatMap((item) => tokenizeText(item));
  }
  return String(value)
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
};

const matchesQueryTokens = (candidateWords, queryTokens) => {
  if (!queryTokens.length) return true;
  return queryTokens.every((qToken) =>
    candidateWords.some((word) => word.startsWith(qToken))
  );
};

const isTrackPhaseUnlocked = (unlockedPhases, trackId) => {
  if (!unlockedPhases || !trackId) return false;
  if (Array.isArray(unlockedPhases)) {
    return unlockedPhases.includes(trackId);
  }
  if (unlockedPhases instanceof Set) {
    return unlockedPhases.has(trackId);
  }
  if (typeof unlockedPhases === 'object') {
    const entry = unlockedPhases[trackId];
    if (Array.isArray(entry)) return entry.length > 0;
    if (entry instanceof Set) return entry.size > 0;
    return Boolean(entry);
  }
  return false;
};

export default function SkillPathwaysView({
  workoutHistory,
  userLevels,
  pathwaySearch,
  setPathwaySearch,
  selectedCategory = 'All',
  setSelectedCategory,
  expandedPathway,
  setExpandedPathway,
  unlockedPhases,
  activePhaseTab,
  setActivePhaseTab,
  setPendingUnlockTrack,
  updateLevel,
  setSelectedExerciseDemo,
  onAddToCart,
  setLoggingExercise
}) {
  // State for the Exercise Guide Modal
  const [guideExercise, setGuideExercise] = useState(null);
  // Collapsible state for Accessories & Conditioning panel
  const [isAccessoriesExpanded, setIsAccessoriesExpanded] = useState(false);

  const trackById = new Map(MASTER_PATHWAYS.map((t) => [t.id, t]));
  const safeLevels = userLevels || {};

  const scrollToTrack = (trackId, targetLevel) => {
    const targetTrack = trackById.get(trackId);
    const has10Levels = targetTrack?.levels6to10 && targetTrack.levels6to10.length > 0;

    setExpandedPathway(trackId);
    setSelectedCategory('All');

    if (targetLevel) {
      if (updateLevel) {
        updateLevel(trackId, targetLevel, has10Levels);
      }
      setActivePhaseTab(targetLevel > 5 ? '6-10' : '1-5');
    } else {
      const currentLevel = safeLevels[trackId] || 1;
      if (setActivePhaseTab) {
        setActivePhaseTab(currentLevel > 5 ? '6-10' : '1-5');
      }
    }

    setTimeout(() => {
      const element = document.getElementById(trackId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 150);
  };

  // Jump to and expand a specific pathway card and force-update to the target level
  const handleJumpToPathway = (pillarName, targetLevel) => {
    console.log("🔍 [Debug] Button clicked with pillar:", pillarName, "and level:", targetLevel);

    // Map human-readable pillars or categories to your actual MASTER_PATHWAYS track IDs
    const pillarToTrackMap = {
      'horizontal pull': 'pulling',
      'vertical pull': 'pulling',
      'horizontal push': 'pushing',
      'vertical push': 'inversion-master',
      'leg power': 'pistol_squat',
      'core': 'lsit_core'
    };

    const normalizedKey = (pillarName || '').toLowerCase().trim().replace(/-/g, ' ');
    const trackId = pillarToTrackMap[normalizedKey] || normalizedKey.replace(/\s+/g, '-');

    console.log("🎯 [Debug] Resolved to track ID:", trackId);

    setExpandedPathway(trackId);
    setSelectedCategory('All');

    // Find the track definition to check if it has 10 levels
    const targetTrack = trackById.get(trackId);
    const has10Levels = targetTrack?.levels6to10 && targetTrack.levels6to10.length > 0;

    // If a target level was passed, force-update it and set the appropriate phase tab
    if (targetLevel) {
      if (updateLevel) {
        updateLevel(trackId, targetLevel, has10Levels);
      }
      setActivePhaseTab(targetLevel > 5 ? '6-10' : '1-5');
    } else {
      // Fallback to user's current level if no target level is specified
      const currentLevel = safeLevels[trackId] || 1;
      if (setActivePhaseTab) {
        setActivePhaseTab(currentLevel > 5 ? '6-10' : '1-5');
      }
    }

    setTimeout(() => {
      const element = document.getElementById(trackId);
      console.log("📍 [Debug] Found element:", element);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        console.warn(`⚠️ [Debug] No element found with id="${trackId}"!`);
      }
    }, 150);
  };

  // Dynamically extract categories from PILLAR_MAPPINGS keys
  const uniqueCategories = [
    'All',
    ...Object.keys(PILLAR_MAPPINGS)
  ];

  const queryTokens = tokenizeText(pathwaySearch);
  const hasActiveSearch = queryTokens.length > 0;

  // Filter pathways based on selected category and word/prefix token search input
  const displayedPathways = MASTER_PATHWAYS.filter(track => {
    const matchesCategory =
      selectedCategory === 'All' ||
      (PILLAR_MAPPINGS[selectedCategory] && PILLAR_MAPPINGS[selectedCategory].includes(track.id));

    if (!queryTokens.length) {
      return matchesCategory;
    }

    const levels1to5 = track.levels1to5 || [];
    const levels6to10 = track.levels6to10 || [];
    const allLevels = [...levels1to5, ...levels6to10];

    const trackFieldWords = [
      ...tokenizeText(track.title),
      ...tokenizeText(track.description),
      ...tokenizeText(track.badge),
      ...tokenizeText(track.searchAliases),
      ...tokenizeText(track.primaryMuscles)
    ];

    const levelWords = allLevels.flatMap((lvl) => [
      ...tokenizeText(lvl?.name),
      ...tokenizeText(lvl?.primaryMuscles)
    ]);

    const matchesSearch =
      matchesQueryTokens(trackFieldWords, queryTokens) ||
      allLevels.some((lvl) =>
        matchesQueryTokens(
          [...tokenizeText(lvl?.name), ...tokenizeText(lvl?.primaryMuscles)],
          queryTokens
        )
      ) ||
      matchesQueryTokens([...trackFieldWords, ...levelWords], queryTokens);

    return matchesCategory && matchesSearch;
  });

  const accessoryPool = Array.isArray(ACCESSORY_CONDITIONING_POOL)
    ? ACCESSORY_CONDITIONING_POOL
    : [];

  const filteredAccessories = accessoryPool.filter((item) => {
    if (!hasActiveSearch) return true;
    const candidateWords = [
      ...tokenizeText(item?.name),
      ...tokenizeText(item?.target),
      ...tokenizeText(item?.category),
      ...tokenizeText(item?.equipment),
      ...tokenizeText(item?.primaryMuscles),
      ...tokenizeText(item?.searchAliases)
    ];
    return matchesQueryTokens(candidateWords, queryTokens);
  });

  const groupedAccessories = (() => {
    const groups = new Map(ACCESSORY_CATEGORIES.map((cat) => [cat, []]));
    filteredAccessories.forEach((item) => {
      const cat = item?.category || 'Extra Lower/Core';
      if (!groups.has(cat)) {
        groups.set(cat, []);
      }
      groups.get(cat).push(item);
    });
    return Array.from(groups.entries()).filter(([, items]) => items.length > 0);
  })();

  const showAccessoriesBody = isAccessoriesExpanded || hasActiveSearch;

  return (
    <div className="space-y-6">
      <TendonWarningPill workoutHistory={workoutHistory} />
      <BalanceRadar userProgress={userLevels} />
      <VolumeSuggestion
        userProgress={userLevels}
        onJumpToPathway={handleJumpToPathway}
      />

      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              Interactive Progression Framework
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Filter by category or search skills to quickly find what you're working on.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search skills or drills..."
              value={pathwaySearch}
              onChange={(e) => setPathwaySearch(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-medium"
            />
            {pathwaySearch && (
              <button onClick={() => setPathwaySearch('')} className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
          {uniqueCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border ${
                selectedCategory === cat
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/20'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {displayedPathways.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
          <Search className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-medium text-sm">No skill tracks matched your search.</p>
          <button
            onClick={() => { setPathwaySearch(''); setSelectedCategory('All'); }}
            className="mt-3 text-xs font-bold text-emerald-400 underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        displayedPathways.map((track) => {
          const currentLevel = safeLevels[track.id] || 1;
          const isExpanded = expandedPathway === track.id;

          const has10Levels = track.levels6to10 && track.levels6to10.length > 0;
          const isPhase2Unlocked = !has10Levels || isTrackPhaseUnlocked(unlockedPhases, track.id) || currentLevel > 5;
          const activeList = has10Levels && activePhaseTab === '6-10' ? track.levels6to10 : track.levels1to5;

          const activeLevelData = track.levels1to5?.find(l => l.level === currentLevel) ||
                                  track.levels6to10?.find(l => l.level === currentLevel) ||
                                  track.levels1to5?.[0];

          const childTracksByParent = MASTER_PATHWAYS.filter((t) => t.parentTrackId === track.id);
          const declaredBranchIds = Array.isArray(track.branchIds) ? track.branchIds : [];
          const branchIdSet = new Set([
            ...childTracksByParent.map((t) => t.id),
            ...declaredBranchIds
          ]);
          const branchTracks = Array.from(branchIdSet).map((branchId) => {
            const branchDef = trackById.get(branchId);
            return {
              id: branchId,
              title: branchDef?.title || branchId,
              requiredParentLevel: branchDef?.requiredParentLevel ?? 5
            };
          });

          const isTrunk = Boolean(track.isTrunk) || branchTracks.length > 0;
          const parentTrackId = track.parentTrackId || null;
          const isBranch = Boolean(track.isBranch || parentTrackId);
          const parentTrack = parentTrackId ? trackById.get(parentTrackId) : null;
          const parentLevel = parentTrackId ? (safeLevels[parentTrackId] || 1) : null;
          const requiredParentLevel = track.requiredParentLevel ?? 5;
          const isBranchUnlocked = !parentTrackId ||
            parentLevel >= requiredParentLevel ||
            isTrackPhaseUnlocked(unlockedPhases, track.id);

          const handleBranchGateClick = (e) => {
            if (parentTrackId && !isBranchUnlocked) {
              e.stopPropagation();
              setPendingUnlockTrack?.(track);
            }
          };

          return (
            <div
              key={track.id}
              id={track.id}
              className={`bg-slate-900 border rounded-2xl overflow-hidden shadow-xl scroll-mt-6 ${
                isBranch
                  ? isBranchUnlocked
                    ? 'border-cyan-500/30 ml-0 md:ml-6'
                    : 'border-amber-500/30 ml-0 md:ml-6'
                  : 'border-slate-800'
              }`}
            >

              {/* Collapsible Header */}
              <div
                onClick={(e) => {
                  if (parentTrackId && !isBranchUnlocked) {
                    handleBranchGateClick(e);
                    return;
                  }
                  setExpandedPathway(isExpanded ? null : track.id);
                }}
                className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/80 cursor-pointer hover:bg-slate-800/50 transition"
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
                      {track.badge || track.category}
                    </span>
                    {isTrunk && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/25">
                        <GitBranch className="w-3 h-3" />
                        Trunk Pathway
                      </span>
                    )}
                    {isBranch && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                        <GitBranch className="w-3 h-3" />
                        Branch of {parentTrack?.title || parentTrackId || 'Parent Pathway'}
                      </span>
                    )}
                    {parentTrackId && !isBranchUnlocked && (
                      <button
                        type="button"
                        onClick={handleBranchGateClick}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 transition"
                      >
                        <LockIcon className="w-3 h-3" />
                        Requires Level {requiredParentLevel} in {parentTrack?.title || parentTrackId} (currently Lvl {parentLevel})
                      </button>
                    )}
                    <span className="text-xs text-slate-400 font-medium">Level {currentLevel} of {has10Levels ? 10 : 5}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-100 mt-2">{track.title}</h3>
                  {!isExpanded && <p className="text-sm text-slate-400 mt-1 truncate max-w-lg">{track.description}</p>}
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 bg-slate-950 p-1.5 rounded-xl border border-slate-800" onClick={(e) => e.stopPropagation()}>
                    <span className="text-xs font-semibold text-slate-400 px-2 hidden md:inline">Set Level:</span>
                    {activeList?.map((lvl) => {
                      const isPhaseLocked = has10Levels && lvl.level > 5 && !isPhase2Unlocked;
                      const isLocked = isPhaseLocked || (parentTrackId && !isBranchUnlocked);
                      return (
                        <button
                          key={lvl.level}
                          onClick={() => {
                            if (!isLocked) updateLevel(track.id, lvl.level, has10Levels);
                            else setPendingUnlockTrack?.(track);
                          }}
                          className={`w-8 h-8 rounded-lg text-xs font-bold transition flex items-center justify-center ${
                            safeLevels[track.id] === lvl.level && !isLocked
                              ? 'bg-emerald-500 text-slate-950 font-black shadow-md shadow-emerald-500/20'
                              : isLocked
                                ? 'bg-slate-950/50 text-slate-600 cursor-not-allowed'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                          }`}
                        >
                          {isLocked ? <LockIcon className="w-3 h-3" /> : lvl.level}
                        </button>
                      );
                    })}
                  </div>
                  <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                </div>
              </div>

              {/* Collapsible Content Body */}
              {isExpanded && activeLevelData && (
                <div className="p-6 bg-slate-900/40 border-t border-slate-800/50">
                  <p className="text-sm text-slate-400 mb-6">{track.description}</p>

                  {/* Phase Switcher for 10-Level Tracks */}
                  {has10Levels && (
                    <div className="flex gap-2 mb-6 border-b border-slate-800 pb-4">
                      <button
                        onClick={() => setActivePhaseTab('1-5')}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition ${activePhaseTab === '1-5' ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}`}
                      >
                        {track.levels1to5Title || 'Phase 1 (1-5)'}
                      </button>
                      <button
                        onClick={() => {
                          if (!isPhase2Unlocked) {
                            setPendingUnlockTrack?.(track);
                          } else {
                            setActivePhaseTab('6-10');
                          }
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${activePhaseTab === '6-10' ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}`}
                      >
                        {!isPhase2Unlocked && <LockIcon className="w-3.5 h-3.5 text-amber-400" />} {track.levels6to10Title || 'Phase 2 (6-10)'}
                      </button>
                    </div>
                  )}

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold text-emerald-400 uppercase tracking-wide">Current Target Drill</div>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        <h4 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                          {activeLevelData.name}
                        </h4>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {activeLevelData.pillar && (
                            <span className="px-2 py-0.5 bg-slate-800 text-emerald-400 text-[10px] font-semibold rounded-md border border-emerald-500/20">
                              {activeLevelData.pillar}
                            </span>
                          )}
                          {activeLevelData.secondaryPillars && activeLevelData.secondaryPillars.map((sec, idx) => (
                            <span key={idx} className="px-1.5 py-0.5 bg-slate-800/60 text-slate-400 text-[9px] font-medium rounded-md border border-slate-700">
                              + {sec}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-2 bg-slate-800/80 text-amber-300 px-3 py-1.5 rounded-lg text-xs font-semibold mt-2 border border-slate-700">
                        <Target className="w-3.5 h-3.5" />
                        Mastery Standard: {activeLevelData.target}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setGuideExercise(activeLevelData)}
                        className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-3 py-2.5 rounded-xl border border-slate-700 transition text-sm"
                        title="Exercise Guide"
                      >
                        <Info className="w-4 h-4 text-cyan-400" />
                        <span className="hidden sm:inline">Guide</span>
                      </button>

                      <button
                        onClick={() => setSelectedExerciseDemo(activeLevelData)}
                        className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-4 py-2.5 rounded-xl border border-slate-700 transition text-sm"
                      >
                        <Eye className="w-4 h-4 text-amber-400" />
                        View Animated Demo
                      </button>

                      <button
                        onClick={() => {
                          if (parentTrackId && !isBranchUnlocked) {
                            setPendingUnlockTrack?.(track);
                            return;
                          }
                          setLoggingExercise?.({ trackId: track.id, levelData: activeLevelData });
                          onAddToCart({ trackId: track.id, levelData: activeLevelData });
                        }}
                        className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl transition shadow-lg shadow-emerald-500/10 text-sm whitespace-nowrap"
                      >
                        <Plus className="w-4 h-4 stroke-[3]" />
                        Add to Workout
                      </button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mt-6">
                    <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                      <div className="text-xs font-bold text-slate-300 flex items-center gap-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                        Non-Negotiable Form Cues
                      </div>
                      <ul className="space-y-2 text-xs text-slate-300">
                        {activeLevelData.cues?.map((cue, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-emerald-400 font-bold">•</span>
                            <span>{cue}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                      <div className="text-xs font-bold text-slate-300 flex items-center gap-2 mb-2">
                        <ShieldAlert className="w-4 h-4 text-amber-400" />
                        Common Pitfalls to Avoid
                      </div>
                      <ul className="space-y-2 text-xs text-slate-300">
                        {activeLevelData.pitfalls?.map((pit, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-amber-400 font-bold">•</span>
                            <span>{pit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-800/80">
                    <div className="text-xs font-semibold text-slate-400 mb-3">Progression Continuum (Phase {activePhaseTab}):</div>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {activeList?.map((lvl) => {
                        const isPhaseLocked = has10Levels && lvl.level > 5 && !isPhase2Unlocked;
                        const isLocked = isPhaseLocked || (parentTrackId && !isBranchUnlocked);
                        const isCurrent = lvl.level === currentLevel && !isLocked;
                        const isPassed = lvl.level < currentLevel && !isLocked;

                        return (
                          <div
                            key={lvl.level}
                            onClick={() => {
                              if (!isLocked) updateLevel(track.id, lvl.level, has10Levels);
                              else setPendingUnlockTrack?.(track);
                            }}
                            className={`p-2.5 rounded-xl border cursor-pointer transition relative flex flex-col justify-between ${
                              isLocked
                                ? 'opacity-50 bg-slate-950 border-slate-800'
                                : isCurrent
                                  ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-300'
                                  : isPassed
                                    ? 'bg-slate-800/40 border-slate-700/50 text-slate-400'
                                    : 'bg-slate-950/40 border-slate-800/60 text-slate-500'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold uppercase tracking-wider">Lvl {lvl.level}</span>
                                {isLocked ? (
                                  <LockIcon className="w-3 h-3 text-amber-400" />
                                ) : (
                                  <div className="flex items-center gap-1">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setGuideExercise(lvl);
                                      }}
                                      className="text-slate-400 hover:text-cyan-300"
                                      title="Exercise Guide"
                                    >
                                      <Info className="w-3 h-3" />
                                    </button>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedExerciseDemo(lvl);
                                      }}
                                      className="text-slate-400 hover:text-amber-300"
                                      title="Animated Demo"
                                    >
                                      <Eye className="w-3 h-3" />
                                    </button>
                                  </div>
                                )}
                              </div>
                              <div className="text-xs font-medium truncate mt-1">{lvl.name}</div>
                            </div>
                            {(lvl.pillar || (lvl.secondaryPillars && lvl.secondaryPillars.length > 0)) && (
                              <div className="mt-2 flex items-center gap-1 flex-wrap">
                                {lvl.pillar && (
                                  <span className="inline-block px-1.5 py-0.5 bg-slate-900 text-emerald-400 text-[9px] font-semibold rounded border border-emerald-500/20 truncate max-w-full">
                                    {lvl.pillar}
                                  </span>
                                )}
                                {lvl.secondaryPillars?.map((sec, sIdx) => (
                                  <span key={sIdx} className="inline-block px-1 py-0.5 bg-slate-900/60 text-slate-400 text-[8px] font-medium rounded border border-slate-800 truncate max-w-full">
                                    + {sec}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Trunk Footer Row: Unlocks */}
              {isTrunk && branchTracks.length > 0 && (
                <div className="px-6 py-3 bg-slate-950/70 border-t border-slate-800/80 flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mr-1">
                    <GitBranch className="w-3.5 h-3.5 text-cyan-400" />
                    Unlocks:
                  </span>
                  {branchTracks.map((branch) => {
                    const branchTrackDef = trackById.get(branch.id);
                    const reqLvl = branchTrackDef?.requiredParentLevel ?? branch.requiredParentLevel ?? 5;
                    const unlocked =
                      currentLevel >= reqLvl ||
                      isTrackPhaseUnlocked(unlockedPhases, branch.id) ||
                      isTrackPhaseUnlocked(unlockedPhases, track.id);

                    return (
                      <button
                        key={branch.id}
                        type="button"
                        onClick={() => {
                          if (!unlocked && branchTrackDef) {
                            setPendingUnlockTrack?.(branchTrackDef);
                          }
                          scrollToTrack(branch.id);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition ${
                          unlocked
                            ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30 hover:bg-cyan-500/20'
                            : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-amber-500/40 hover:text-amber-200'
                        }`}
                      >
                        {!unlocked && <LockIcon className="w-3 h-3 text-amber-400" />}
                        <span>{branch.title}</span>
                        <span className="text-[10px] opacity-75">Lvl {reqLvl}</span>
                        <ArrowUpRight className="w-3 h-3 opacity-75" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })
      )}

      {/* Collapsible Accessories & Conditioning Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div
          onClick={() => setIsAccessoriesExpanded((prev) => !prev)}
          className="p-6 flex items-center justify-between gap-4 bg-slate-900/80 cursor-pointer hover:bg-slate-800/50 transition"
        >
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 uppercase tracking-wider">
                Supplemental Pool
              </span>
              <span className="text-xs text-slate-400 font-medium">
                {filteredAccessories.length} {filteredAccessories.length === 1 ? 'drill' : 'drills'}
                {hasActiveSearch ? ' matched' : ''}
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-100 mt-2 flex items-center gap-2">
              <Dumbbell className="w-5 h-5 text-cyan-400" />
              Accessories &amp; Conditioning
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              Targeted prehab, straight-arm ring work, conditioning circuits, and extra core/lower drills.
            </p>
          </div>
          <ChevronDown
            className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
              showAccessoriesBody ? 'rotate-180' : ''
            }`}
          />
        </div>

        {showAccessoriesBody && (
          <div className="p-6 bg-slate-900/40 border-t border-slate-800/70 space-y-6">
            {groupedAccessories.length === 0 ? (
              <div className="text-center py-8 text-sm text-slate-400">
                No accessory or conditioning drills matched "{pathwaySearch}".
              </div>
            ) : (
              groupedAccessories.map(([category, items]) => (
                <div key={category} className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
                      {category}
                    </h4>
                    <span className="text-xs text-slate-500 font-medium">{items.length}</span>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {items.map((item, idx) => {
                      const equipmentList = Array.isArray(item.equipment)
                        ? item.equipment
                        : item.equipment
                          ? [item.equipment]
                          : [];

                      return (
                        <div
                          key={item.id || `${category}-${item.name}-${idx}`}
                          className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-slate-700 transition"
                        >
                          <div className="space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <h5 className="text-sm font-bold text-slate-100 leading-snug">
                                {item.name}
                              </h5>
                              <button
                                type="button"
                                onClick={() => setGuideExercise(item)}
                                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-cyan-400 border border-slate-800 shrink-0 transition"
                                title="Exercise Guide"
                                aria-label={`Exercise guide for ${item.name}`}
                              >
                                <Info className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            {item.target && (
                              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 bg-slate-900/90 border border-slate-800 rounded-lg px-2.5 py-1">
                                <Target className="w-3 h-3 shrink-0" />
                                <span>{item.target}</span>
                              </div>
                            )}

                            {equipmentList.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-0.5">
                                {equipmentList.map((eq, eqIdx) => (
                                  <span
                                    key={eqIdx}
                                    className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-900 text-slate-300 border border-slate-800"
                                  >
                                    {eq}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => onAddToCart?.({
                              trackId: 'accessories-conditioning',
                              levelData: item
                            })}
                            className="w-full flex items-center justify-center gap-1.5 bg-emerald-500/15 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/30 font-bold text-xs py-2 rounded-xl transition"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                            Add to Cart
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Exercise Guide Modal */}
      {guideExercise && (
        <ExerciseGuideModal
          exercise={guideExercise}
          onClose={() => setGuideExercise(null)}
        />
      )}
    </div>
  );
}
