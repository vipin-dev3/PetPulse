import React from 'react';
import { usePetContext } from '../../context/PetContext';
import { toxicFoodDatabase } from '../../data/mockPetData';
import {
  Syringe,
  CalendarCheck,
  Scale,
  AlertTriangle,
  ArrowRight,
  CheckCircle,
  Clock,
  MapPin,
  Flame,
  Apple
} from 'lucide-react';

export const QuickStatsRow = () => {
  const { activePet, vaccines, appointments, setActiveTab } = usePetContext();

  // 1. Next Vaccine Due
  const upcomingVaccine =
    vaccines.find((v) => v.status === 'Due Soon' || v.status === 'Overdue') ||
    vaccines.find((v) => v.status === 'Completed') ||
    null;

  const isOverdue = upcomingVaccine?.status === 'Overdue';

  // 2. Upcoming Appointment
  const nextAppt = appointments.find(
    (a) => a.petId === activePet?.id && a.status === 'Confirmed'
  );

  // 3. Weight Status
  const currentWeight = activePet?.weight || 0;
  const [minIdeal, maxIdeal] = activePet?.idealWeightRange || [currentWeight * 0.9, currentWeight * 1.1];
  const isWeightIdeal = currentWeight >= minIdeal && currentWeight <= maxIdeal;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
      
      {/* 1. Next Vaccine Due */}
      <div
        onClick={() => setActiveTab('passport')}
        className="group relative p-5 bg-white rounded-3xl border border-sand-200 shadow-warm-xs hover:shadow-warm-sm hover:border-sand-300 transition-all cursor-pointer flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sand-400">
              Immunization Tracker
            </span>
            <div
              className={`w-9 h-9 rounded-2xl flex items-center justify-center ${
                isOverdue ? 'bg-rose-50 text-rose-600' : 'bg-forest-50 text-forest-700'
              }`}
            >
              <Syringe className="w-4 h-4" />
            </div>
          </div>

          {upcomingVaccine ? (
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-sand-900 group-hover:text-forest-700 transition-colors line-clamp-1">
                {upcomingVaccine.name}
              </h4>
              <p className="text-xs text-sand-500 mt-1 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sand-400" />
                <span>Due: {upcomingVaccine.dueDate}</span>
              </p>
              <div className="mt-2.5">
                <span
                  className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isOverdue
                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                      : 'bg-forest-50 text-forest-700 border border-forest-200'
                  }`}
                >
                  {isOverdue ? '⚠️ Overdue for Booster' : '✓ Scheduled in timeline'}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-xs text-sand-500 font-medium">All vaccinations up to date!</p>
          )}
        </div>

        <div className="pt-3 border-t border-sand-100 mt-3 flex items-center justify-between text-[11px] font-bold text-sand-400 group-hover:text-forest-700">
          <span>Manage Timeline</span>
          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* 2. Upcoming Appointment */}
      <div
        onClick={() => setActiveTab('booking')}
        className="group relative p-5 bg-white rounded-3xl border border-sand-200 shadow-warm-xs hover:shadow-warm-sm hover:border-sand-300 transition-all cursor-pointer flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sand-400">
              Upcoming Clinical Visit
            </span>
            <div className="w-9 h-9 rounded-2xl bg-honey-50 text-honey-700 flex items-center justify-center">
              <CalendarCheck className="w-4 h-4" />
            </div>
          </div>

          {nextAppt ? (
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-sand-900 group-hover:text-forest-700 transition-colors line-clamp-1">
                {nextAppt.service}
              </h4>
              <p className="text-xs text-sand-500 mt-1 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sand-400" />
                <span>{nextAppt.date} at {nextAppt.time}</span>
              </p>
              <p className="text-[11px] text-sand-400 mt-1 truncate">
                {nextAppt.provider} • {nextAppt.clinic}
              </p>
            </div>
          ) : (
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-sand-900">No Pending Visits</h4>
              <p className="text-xs text-sand-500 mt-1">Book routine checkup or spa session</p>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-sand-100 mt-3 flex items-center justify-between text-[11px] font-bold text-sand-400 group-hover:text-forest-700">
          <span>Book or Reschedule</span>
          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* 3. Weight & Body Condition */}
      <div
        onClick={() => setActiveTab('analytics')}
        className="group relative p-5 bg-white rounded-3xl border border-sand-200 shadow-warm-xs hover:shadow-warm-sm hover:border-sand-300 transition-all cursor-pointer flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sand-400">
              Body Mass Evaluation
            </span>
            <div className="w-9 h-9 rounded-2xl bg-forest-50 text-forest-700 flex items-center justify-center">
              <Scale className="w-4 h-4" />
            </div>
          </div>

          <div>
            <div className="flex items-baseline gap-2">
              <h4 className="text-xl font-black text-sand-900">
                {currentWeight} <span className="text-xs font-semibold text-sand-500">{activePet?.weightUnit}</span>
              </h4>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  isWeightIdeal
                    ? 'bg-forest-50 text-forest-700 border border-forest-200'
                    : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}
              >
                {isWeightIdeal ? 'Ideal Breed Range' : 'Attention Needed'}
              </span>
            </div>

            <p className="text-xs text-sand-500 mt-1">
              Breed standard target: <span className="font-semibold text-sand-800">{minIdeal} - {maxIdeal} kg</span>
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-sand-100 mt-3 flex items-center justify-between text-[11px] font-bold text-sand-400 group-hover:text-forest-700">
          <span>View Weight Curve</span>
          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* 4. Dietary & Toxicity Quick Action */}
      <div
        onClick={() => setActiveTab('nutrition')}
        className="group relative p-5 bg-white rounded-3xl border border-sand-200 shadow-warm-xs hover:shadow-warm-sm hover:border-sand-300 transition-all cursor-pointer flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sand-400">
              Nutrition & Toxicity Index
            </span>
            <div className="w-9 h-9 rounded-2xl bg-terracotta-50 text-terracotta-600 flex items-center justify-center">
              <Apple className="w-4 h-4" />
            </div>
          </div>

          <div>
            <h4 className="text-xs sm:text-sm font-bold text-sand-900 group-hover:text-forest-700 transition-colors">
              Food Safety & Portions
            </h4>
            <p className="text-xs text-sand-500 mt-1">
              Instant check for safe vs toxic foods, RER calories & symptom triage.
            </p>
            <div className="mt-2.5">
              <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-sand-100 text-sand-700 border border-sand-200">
                {toxicFoodDatabase.length} Curated Food Safety Profiles
              </span>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-sand-100 mt-3 flex items-center justify-between text-[11px] font-bold text-sand-400 group-hover:text-forest-700">
          <span>Check Food or Symptoms</span>
          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
};
