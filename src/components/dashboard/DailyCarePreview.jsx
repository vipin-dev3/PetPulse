import React from 'react';
import { usePetContext } from '../../context/PetContext';
import {
  CheckCircle2,
  Circle,
  Utensils,
  Pill,
  Footprints,
  Droplets,
  ArrowRight,
  Clock,
} from 'lucide-react';

export const DailyCarePreview = () => {
  const {
    activePet,
    dailyRoutine,
    toggleFeedingDone,
    toggleMedicationDone,
    toggleHydrationDone,
    setActiveTab
  } = usePetContext();

  if (!activePet || !dailyRoutine) return null;

  const { feeding = [], medications = [], walks = [], hydration = {} } = dailyRoutine;

  // Calculate completion percentage
  const totalTasks = feeding.length + medications.length + (walks.length > 0 ? 1 : 1) + 1; // feeding + meds + walks + water
  let completedCount = 0;
  feeding.forEach((f) => { if (f.completed) completedCount++; });
  medications.forEach((m) => { if (m.taken) completedCount++; });
  if (walks.length >= (dailyRoutine.targetWalks || 2)) completedCount++;
  if (hydration.bowlsRefreshed) completedCount++;

  const completionPercent = Math.min(100, Math.round((completedCount / totalTasks) * 100)) || 0;

  return (
    <div className="bg-white rounded-3xl border border-sand-200 p-6 shadow-warm-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-sand-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-forest-50 border border-forest-100 flex items-center justify-center text-forest-700">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-sand-900">Today's Daily Care Plan</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-forest-100 text-forest-800">
                {completionPercent}% Complete
              </span>
            </div>
            <p className="text-xs text-sand-500">Live routine tracking for {activePet.name}</p>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('routine')}
          className="flex items-center gap-1.5 text-xs font-bold text-forest-700 hover:text-forest-800 hover:bg-forest-50 px-3 py-1.5 rounded-xl transition-colors cursor-pointer self-start sm:self-auto"
        >
          <span>Open Routine Hub</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* 1. Feeding Summary */}
        <div className="p-3.5 rounded-2xl bg-sand-50/70 border border-sand-200/70 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-sand-700 uppercase tracking-wider flex items-center gap-1.5">
              <Utensils className="w-3.5 h-3.5 text-terracotta-500" />
              <span>Feeding</span>
            </span>
            <span className="text-[10px] font-bold text-sand-500">
              {feeding.filter((f) => f.completed).length}/{feeding.length} fed
            </span>
          </div>

          <div className="space-y-1.5 pt-1">
            {feeding.map((meal) => (
              <div
                key={meal.id}
                onClick={() => toggleFeedingDone(meal.id)}
                className={`p-2 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  meal.completed
                    ? 'bg-forest-50/80 border-forest-200 text-forest-900'
                    : 'bg-white border-sand-200 text-sand-800 hover:border-sand-300'
                }`}
              >
                <div className="truncate">
                  <p className="text-xs font-bold truncate">{meal.meal}</p>
                  <p className="text-[10px] text-sand-500">{meal.portion} • {meal.time}</p>
                </div>
                {meal.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-forest-600 shrink-0 ml-2" />
                ) : (
                  <Circle className="w-4 h-4 text-sand-300 shrink-0 ml-2" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 2. Daily Medications */}
        <div className="p-3.5 rounded-2xl bg-sand-50/70 border border-sand-200/70 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-sand-700 uppercase tracking-wider flex items-center gap-1.5">
              <Pill className="w-3.5 h-3.5 text-honey-600" />
              <span>Medications</span>
            </span>
            <span className="text-[10px] font-bold text-sand-500">
              {medications.filter((m) => m.taken).length}/{medications.length} taken
            </span>
          </div>

          {medications.length === 0 ? (
            <div className="p-3 rounded-xl bg-white border border-sand-100 text-center">
              <p className="text-xs text-sand-500 font-semibold">No daily meds active</p>
              <p className="text-[10px] text-sand-400">All clear!</p>
            </div>
          ) : (
            <div className="space-y-1.5 pt-1">
              {medications.map((med) => (
                <div
                  key={med.id}
                  onClick={() => toggleMedicationDone(med.id)}
                  className={`p-2 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    med.taken
                      ? 'bg-forest-50/80 border-forest-200 text-forest-900'
                      : 'bg-white border-sand-200 text-sand-800 hover:border-sand-300'
                  }`}
                >
                  <div className="truncate">
                    <p className="text-xs font-bold truncate">{med.name}</p>
                    <p className="text-[10px] text-sand-500">{med.dosage} • {med.schedule}</p>
                  </div>
                  {med.taken ? (
                    <CheckCircle2 className="w-4 h-4 text-forest-600 shrink-0 ml-2" />
                  ) : (
                    <Circle className="w-4 h-4 text-sand-300 shrink-0 ml-2" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 3. Daily Walks */}
        <div className="p-3.5 rounded-2xl bg-sand-50/70 border border-sand-200/70 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-sand-700 uppercase tracking-wider flex items-center gap-1.5">
              <Footprints className="w-3.5 h-3.5 text-forest-600" />
              <span>Exercise & Walks</span>
            </span>
            <span className="text-[10px] font-bold text-sand-500">
              {walks.length} logged
            </span>
          </div>

          <div className="space-y-1.5 pt-1">
            {walks.length === 0 ? (
              <div className="p-3 rounded-xl bg-white border border-sand-100 text-center">
                <p className="text-xs text-sand-600 font-semibold">No walks logged today</p>
                <button
                  onClick={() => setActiveTab('routine')}
                  className="mt-1 text-[10px] font-bold text-forest-700 hover:underline"
                >
                  + Log a walk
                </button>
              </div>
            ) : (
              walks.slice(0, 2).map((w) => (
                <div key={w.id} className="p-2 rounded-xl bg-white border border-sand-100 text-xs">
                  <div className="flex items-center justify-between font-bold text-sand-900">
                    <span>{w.distance}</span>
                    <span className="text-[10px] text-sand-400">{w.time}</span>
                  </div>
                  <p className="text-[10px] text-sand-500 mt-0.5">{w.duration} • Potty: {w.potty}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 4. Hydration & Clean Water */}
        <div className="p-3.5 rounded-2xl bg-sand-50/70 border border-sand-200/70 space-y-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-sand-700 uppercase tracking-wider flex items-center gap-1.5">
                <Droplets className="w-3.5 h-3.5 text-sky-600" />
                <span>Water Bowls</span>
              </span>
              <span className="text-[10px] font-bold text-sand-500">Hydration</span>
            </div>

            <div
              onClick={toggleHydrationDone}
              className={`mt-2 p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                hydration.bowlsRefreshed
                  ? 'bg-sky-50 border-sky-200 text-sky-900'
                  : 'bg-white border-sand-200 text-sand-700 hover:border-sand-300'
              }`}
            >
              <div>
                <p className="text-xs font-bold">
                  {hydration.bowlsRefreshed ? 'Fresh Water Refilled' : 'Needs Fresh Water'}
                </p>
                <p className="text-[10px] text-sand-400 mt-0.5">
                  Last check: {hydration.lastRefillTime || 'Pending'}
                </p>
              </div>
              {hydration.bowlsRefreshed ? (
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
              ) : (
                <Circle className="w-4 h-4 text-sand-300 shrink-0" />
              )}
            </div>
          </div>

          <div className="pt-2 text-right">
            <button
              onClick={() => setActiveTab('routine')}
              className="text-[11px] font-bold text-forest-700 hover:underline"
            >
              Manage Routine →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

