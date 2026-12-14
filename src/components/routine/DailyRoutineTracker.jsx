import React, { useState } from 'react';
import { usePetContext } from '../../context/PetContext';
import {
  Clock,
  Utensils,
  Pill,
  Footprints,
  Droplets,
  Scissors,
  CheckCircle2,
  Circle,
  Plus,
  Flame,
  Sun,
} from 'lucide-react';
import { Modal } from '../common/Modal';

export const DailyRoutineTracker = () => {
  const {
    activePet,
    dailyRoutine,
    toggleFeedingDone,
    toggleMedicationDone,
    addWalkEntry,
    toggleHydrationDone,
    groomingList,
    logGroomingDone,
  } = usePetContext();

  const [isAddWalkModalOpen, setIsAddWalkModalOpen] = useState(false);
  const [walkForm, setWalkForm] = useState({
    distance: '2.0 km',
    duration: '25 mins',
    potty: 'Both (Pee & Poop)',
    notes: 'Morning walk along park trail',
  });

  if (!activePet || !dailyRoutine) return null;

  const { feeding = [], medications = [], walks = [], hydration = {} } = dailyRoutine;

  // Calculate completion percentage
  const totalTasks = feeding.length + medications.length + (walks.length > 0 ? 1 : 1) + 1;
  let completedCount = 0;
  feeding.forEach((f) => { if (f.completed) completedCount++; });
  medications.forEach((m) => { if (m.taken) completedCount++; });
  if (walks.length >= (dailyRoutine.targetWalks || 2)) completedCount++;
  if (hydration.bowlsRefreshed) completedCount++;

  const completionPercent = Math.min(100, Math.round((completedCount / totalTasks) * 100)) || 0;

  const handleAddWalk = (e) => {
    e.preventDefault();
    addWalkEntry(walkForm);
    setIsAddWalkModalOpen(false);
    setWalkForm({
      distance: '2.0 km',
      duration: '25 mins',
      potty: 'Both (Pee & Poop)',
      notes: '',
    });
  };

  return (
    <div className="space-y-6">
      {/* Warm Header & Daily Progress Hero */}
      <div className="rounded-3xl bg-sand-100/90 border border-sand-200 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-bold">
              <Clock className="w-3.5 h-3.5 text-forest-700" />
              <span>Daily Care & Wellness Protocol</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-sand-900 tracking-tight">
              {activePet.name}'s Daily Care Regimen
            </h1>
            <p className="text-xs sm:text-sm text-sand-600">
              Keep meals, prescribed doses, exercise intervals, and recurring hygiene appointments organized in real-time.
            </p>
          </div>

          {/* Daily Care Progress Ring Card */}
          <div className="p-4 rounded-2xl bg-white border border-sand-200 shadow-warm-xs flex items-center gap-4 shrink-0">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-sand-200"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-forest-600 transition-all duration-700 ease-out"
                  strokeDasharray={`${completionPercent}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute text-xs font-black text-sand-900">{completionPercent}%</span>
            </div>

            <div>
              <p className="text-xs font-bold text-sand-900">Today's Routine</p>
              <p className="text-[11px] text-sand-500">{completedCount} of {totalTasks} milestones done</p>
              <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-forest-50 text-forest-700 border border-forest-200">
                {completionPercent === 100 ? '🎉 All tasks done!' : 'In progress'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Two Column Routine Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Feeding, Medications, Hydration (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* SECTION 1: Feeding Schedule */}
          <div className="bg-white rounded-3xl border border-sand-200 p-6 shadow-warm-xs">
            <div className="flex items-center justify-between pb-4 border-b border-sand-100 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-terracotta-50 text-terracotta-600 flex items-center justify-center">
                  <Utensils className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-sand-900">Feeding & Meal Schedule</h3>
                  <p className="text-[11px] text-sand-400">Dietary portion control and nutrition logs</p>
                </div>
              </div>
              <span className="text-xs font-bold text-sand-500">
                Diet: <span className="text-sand-800">{activePet.diet?.slice(0, 30)}...</span>
              </span>
            </div>

            <div className="space-y-3">
              {feeding.map((meal) => (
                <div
                  key={meal.id}
                  onClick={() => toggleFeedingDone(meal.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    meal.completed
                      ? 'bg-forest-50/60 border-forest-200/80'
                      : 'bg-sand-50/50 border-sand-200 hover:border-sand-300'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-sand-900">{meal.meal}</span>
                      <span className="text-[11px] text-sand-500 font-medium">({meal.time})</span>
                      {meal.completed && (
                        <span className="text-[10px] font-bold px-2 py-0.2 rounded-md bg-forest-100 text-forest-700">
                          Fed at {meal.timestamp || meal.time}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-sand-600 font-medium">
                      Portion: <span className="font-bold text-sand-800">{meal.portion}</span> • {meal.food}
                    </p>
                  </div>

                  <button
                    type="button"
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                      meal.completed
                        ? 'bg-forest-600 text-white shadow-warm-xs'
                        : 'bg-white border border-sand-300 text-sand-700 hover:bg-sand-100'
                    }`}
                  >
                    {meal.completed ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Fed ✓</span>
                      </>
                    ) : (
                      <>
                        <Circle className="w-3.5 h-3.5 text-sand-400" />
                        <span>Mark Fed</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 2: Medications & Supplements Tracker */}
          <div className="bg-white rounded-3xl border border-sand-200 p-6 shadow-warm-xs">
            <div className="flex items-center justify-between pb-4 border-b border-sand-100 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-honey-50 text-honey-600 flex items-center justify-center">
                  <Pill className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-sand-900">Daily Medications & Supplements</h3>
                  <p className="text-[11px] text-sand-400">Prescribed treatments & habit streaks</p>
                </div>
              </div>
            </div>

            {medications.length === 0 ? (
              <div className="py-6 px-4 text-center rounded-2xl bg-sand-50 border border-dashed border-sand-200">
                <p className="text-xs font-semibold text-sand-600">No recurring daily medications assigned</p>
                <p className="text-[11px] text-sand-400 mt-1">{activePet.name} has a clean bill of daily health!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {medications.map((med) => (
                  <div
                    key={med.id}
                    onClick={() => toggleMedicationDone(med.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      med.taken
                        ? 'bg-forest-50/60 border-forest-200/80'
                        : 'bg-sand-50/50 border-sand-200 hover:border-sand-300'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-sand-900">{med.name}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-honey-100 text-honey-800 flex items-center gap-1">
                          <Flame className="w-3 h-3 text-honey-600 fill-honey-500" />
                          <span>{med.streak || 1} Day Streak</span>
                        </span>
                      </div>
                      <p className="text-xs text-sand-600">
                        Dose: <span className="font-bold text-sand-800">{med.dosage}</span> • {med.schedule}
                      </p>
                      {med.notes && (
                        <p className="text-[11px] text-sand-400 italic">Note: {med.notes}</p>
                      )}
                    </div>

                    <button
                      type="button"
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                        med.taken
                          ? 'bg-forest-600 text-white shadow-warm-xs'
                          : 'bg-white border border-sand-300 text-sand-700 hover:bg-sand-100'
                      }`}
                    >
                      {med.taken ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Taken ✓</span>
                        </>
                      ) : (
                        <>
                          <Circle className="w-3.5 h-3.5 text-sand-400" />
                          <span>Mark Taken</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SECTION 3: Fresh Water & Hydration Check */}
          <div className="bg-white rounded-3xl border border-sand-200 p-6 shadow-warm-xs flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                <Droplets className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-sand-900">Fresh Water Bowl Maintenance</h3>
                <p className="text-xs text-sand-500">
                  {hydration.bowlsRefreshed
                    ? `Bowls cleaned & refilled today at ${hydration.lastRefillTime}`
                    : 'Water check pending for today'}
                </p>
              </div>
            </div>

            <button
              onClick={toggleHydrationDone}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                hydration.bowlsRefreshed
                  ? 'bg-sky-100 text-sky-800 border border-sky-200'
                  : 'bg-forest-600 text-white hover:bg-forest-700 shadow-warm-xs'
              }`}
            >
              {hydration.bowlsRefreshed ? '✓ Refilled Today' : 'Mark Refilled'}
            </button>
          </div>
        </div>

        {/* Right Column: Outdoor Walks & Grooming Hygiene (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* SECTION 4: Outdoor Walks & Potty Tracker */}
          <div className="bg-white rounded-3xl border border-sand-200 p-6 shadow-warm-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-sand-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-forest-50 text-forest-700 flex items-center justify-center">
                  <Footprints className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-sand-900">Exercise & Potty Log</h3>
                  <p className="text-[11px] text-sand-400">Target: {dailyRoutine.targetWalks || 2} outings / day</p>
                </div>
              </div>

              <button
                onClick={() => setIsAddWalkModalOpen(true)}
                className="flex items-center gap-1 text-xs font-bold text-forest-700 hover:text-forest-800 hover:bg-forest-50 px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Log Walk</span>
              </button>
            </div>

            {/* Summer/Weather Paw Safety Banner */}
            <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-[11px] text-amber-900 flex items-start gap-2.5">
              <Sun className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block">Paw Thermal Safety Check</span>
                <span>Asphalt test: place palm flat on pavement for 7 seconds. If painful to hold, walk on grass only.</span>
              </div>
            </div>

            {/* Walks List */}
            <div className="space-y-2.5">
              {walks.length === 0 ? (
                <div className="py-6 text-center rounded-2xl bg-sand-50 border border-dashed border-sand-200">
                  <p className="text-xs font-semibold text-sand-600">No walks logged today yet</p>
                  <button
                    onClick={() => setIsAddWalkModalOpen(true)}
                    className="mt-2 text-xs font-bold text-forest-700 hover:underline"
                  >
                    + Record morning walk
                  </button>
                </div>
              ) : (
                walks.map((w) => (
                  <div key={w.id} className="p-3.5 rounded-2xl bg-sand-50/70 border border-sand-200/60 text-xs space-y-1">
                    <div className="flex items-center justify-between font-bold text-sand-900">
                      <span className="flex items-center gap-1.5">
                        <Footprints className="w-3.5 h-3.5 text-forest-600" />
                        <span>{w.distance}</span>
                      </span>
                      <span className="text-[11px] font-normal text-sand-400">{w.time}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-sand-600">
                      <span>Duration: {w.duration}</span>
                      <span className="font-semibold text-forest-700 bg-white px-2 py-0.2 rounded-md border border-sand-200">
                        Potty: {w.potty}
                      </span>
                    </div>
                    {w.notes && (
                      <p className="text-[11px] text-sand-500 pt-1 border-t border-sand-100">{w.notes}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* SECTION 5: Grooming & Hygiene Recurring Interval Schedule */}
          <div className="bg-white rounded-3xl border border-sand-200 p-6 shadow-warm-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-sand-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-sand-100 text-sand-700 flex items-center justify-center">
                  <Scissors className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-sand-900">Grooming & Hygiene Cycles</h3>
                  <p className="text-[11px] text-sand-400">Nail, ear, coat & dental maintenance</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {groomingList.map((task) => (
                <div
                  key={task.id}
                  className="p-3 rounded-2xl border border-sand-200/80 bg-sand-50/40 hover:bg-sand-50 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="space-y-0.5 flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-sand-900 truncate">{task.title}</span>
                    </div>
                    <p className="text-[10px] text-sand-500">
                      Last done: <span className="font-semibold">{task.lastDone}</span> • Due: <span className="font-semibold text-forest-700">{task.nextDue}</span>
                    </p>
                  </div>

                  <button
                    onClick={() => logGroomingDone(task.id)}
                    className="text-[11px] font-bold px-3 py-1.5 rounded-xl bg-white border border-sand-200 hover:border-forest-400 hover:bg-forest-50 text-forest-700 transition-colors cursor-pointer shrink-0"
                  >
                    Done Today
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Walk Modal */}
      <Modal
        isOpen={isAddWalkModalOpen}
        onClose={() => setIsAddWalkModalOpen(false)}
        title="Record Outdoor Walk & Exercise"
        subtitle={`Log distance, duration, and potty status for ${activePet.name}`}
      >
        <form onSubmit={handleAddWalk} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-sand-700 block mb-1">Distance Walked</label>
              <input
                type="text"
                required
                value={walkForm.distance}
                onChange={(e) => setWalkForm({ ...walkForm, distance: e.target.value })}
                placeholder="e.g. 2.4 km or 1.5 mi"
                className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-sand-700 block mb-1">Duration</label>
              <input
                type="text"
                required
                value={walkForm.duration}
                onChange={(e) => setWalkForm({ ...walkForm, duration: e.target.value })}
                placeholder="e.g. 30 mins"
                className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-sand-700 block mb-1">Bathroom / Potty Status</label>
            <select
              value={walkForm.potty}
              onChange={(e) => setWalkForm({ ...walkForm, potty: e.target.value })}
              className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
            >
              <option value="Both (Pee & Poop)">Both (Pee & Poop)</option>
              <option value="Pee only">Pee only</option>
              <option value="Poop only">Poop only</option>
              <option value="None">None</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-sand-700 block mb-1">Walk Notes & Observations</label>
            <input
              type="text"
              value={walkForm.notes}
              onChange={(e) => setWalkForm({ ...walkForm, notes: e.target.value })}
              placeholder="e.g. Energetic fetch session, played with beagle friend"
              className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
            />
          </div>

          <div className="pt-3 border-t border-sand-200 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAddWalkModalOpen(false)}
              className="px-4 py-2 text-xs font-bold text-sand-600 hover:bg-sand-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-forest-600 hover:bg-forest-700 rounded-xl shadow-warm-xs"
            >
              Save Walk Entry
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

