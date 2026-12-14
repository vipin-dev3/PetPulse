import React from 'react';
import { usePetContext } from '../../context/PetContext';
import {
  ShieldCheck,
  QrCode,
  Heart,
  ChevronRight,
  AlertCircle,
  Edit3,
  CreditCard,
  Clock,
} from 'lucide-react';

export const PetHeroCard = () => {
  const {
    activePet,
    setActiveTab,
    setIsEditPetModalOpen,
    setIsIdCardModalOpen
  } = usePetContext();

  if (!activePet) return null;

  return (
    <div className="relative overflow-hidden bg-white rounded-3xl border border-sand-200 shadow-warm-xs">
      {/* Refined editorial top bar */}
      <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-sand-100 flex flex-wrap items-center justify-between gap-3 bg-sand-50/50">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-forest-600 animate-pulse" />
          <span className="text-xs font-bold text-sand-800">
            Companion Profile • Active in Care
          </span>
          <span className="text-sand-300">•</span>
          <span className="text-xs font-semibold text-sand-500">
            {activePet.owner?.name}'s Guardian Portal
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsIdCardModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-sand-100 hover:bg-sand-200 text-sand-800 text-xs font-bold rounded-xl transition-all cursor-pointer shadow-2xs border border-sand-200"
          >
            <CreditCard className="w-3.5 h-3.5 text-forest-700" />
            <span>Digital ID Pass</span>
          </button>

          <button
            onClick={() => setActiveTab('lostfound')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-forest-50 hover:bg-forest-100 text-forest-800 text-xs font-bold rounded-xl transition-all cursor-pointer border border-forest-200"
          >
            <QrCode className="w-3.5 h-3.5 text-forest-700" />
            <span>Smart Collar Tag: {activePet.qrCodeId}</span>
          </button>

          <button
            onClick={() => setIsEditPetModalOpen(true)}
            className="flex items-center gap-1 p-1.5 text-sand-400 hover:text-sand-800 hover:bg-sand-100 rounded-xl transition-colors cursor-pointer"
            title="Edit Pet Profile"
          >
            <Edit3 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Hero Body */}
      <div className="p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
          {/* Avatar & Key Names */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="relative shrink-0">
              <img
                src={activePet.photo}
                alt={activePet.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover ring-2 ring-sand-200 shadow-warm-sm"
              />
              <span className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-xl bg-forest-600 text-white flex items-center justify-center shadow-2xs">
                <Heart className="w-3.5 h-3.5 fill-white" />
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-black text-sand-900 tracking-tight">
                  {activePet.name}
                </h1>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-forest-50 text-forest-800 border border-forest-200">
                  {activePet.species}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sand-100 text-sand-700 border border-sand-200">
                  {activePet.status || 'Healthy'}
                </span>
                {activePet.neutered && (
                  <span className="text-[11px] font-semibold text-sand-400">
                    Neutered
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm font-semibold text-sand-600">
                {activePet.breed} • {activePet.gender}
              </p>

              {/* Temperament Chips */}
              {activePet.temperament && activePet.temperament.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activePet.temperament.map((trait, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-medium text-sand-600 bg-sand-100/80 px-2 py-0.5 rounded-md border border-sand-200"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Action Navigation Buttons */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 self-start md:self-auto shrink-0">
            <button
              onClick={() => setActiveTab('routine')}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-sand-100 hover:bg-sand-200 text-sand-800 text-xs font-bold rounded-xl border border-sand-200 transition-colors cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-forest-700" />
              <span>Daily Routine</span>
            </button>
            <button
              onClick={() => setActiveTab('passport')}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-forest-50 hover:bg-forest-100 text-forest-800 text-xs font-bold rounded-xl border border-forest-200 transition-colors cursor-pointer"
            >
              <span>View Passport</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setActiveTab('booking')}
              className="flex items-center gap-1.5 px-4 py-2 bg-forest-600 hover:bg-forest-700 text-white text-xs font-bold rounded-xl shadow-warm-xs transition-colors cursor-pointer"
            >
              <span>Book Appointment</span>
            </button>
          </div>
        </div>

        {/* Pet Vitals & Key Identifiers Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 p-4 bg-sand-50/70 rounded-2xl border border-sand-200 mb-5">
          <div>
            <span className="text-[10px] font-bold text-sand-400 uppercase tracking-wider block">Age</span>
            <span className="text-xs sm:text-sm font-bold text-sand-900">{activePet.age}</span>
          </div>

          <div>
            <span className="text-[10px] font-bold text-sand-400 uppercase tracking-wider block">Current Weight</span>
            <span className="text-xs sm:text-sm font-bold text-sand-900">
              {activePet.weight} {activePet.weightUnit}
            </span>
          </div>

          <div>
            <span className="text-[10px] font-bold text-sand-400 uppercase tracking-wider block">Body Condition</span>
            <span className="text-xs sm:text-sm font-bold text-forest-700">
              BCS {activePet.bcsScore || 5}/9 (Ideal)
            </span>
          </div>

          <div>
            <span className="text-[10px] font-bold text-sand-400 uppercase tracking-wider block">Microchip ISO</span>
            <span className="text-xs sm:text-sm font-mono font-bold text-sand-900 truncate block">
              {activePet.microchipId}
            </span>
          </div>

          <div className="col-span-2 sm:col-span-4 lg:col-span-1">
            <span className="text-[10px] font-bold text-sand-400 uppercase tracking-wider block">Blood Group</span>
            <span className="text-xs sm:text-sm font-bold text-sand-900">{activePet.bloodType || 'DEA 1.1 Neg'}</span>
          </div>
        </div>

        {/* Insurance & Dietary Cautions Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Diet & Insurance */}
          <div className="p-3.5 rounded-2xl bg-sand-50/50 border border-sand-200/80 flex items-center justify-between text-xs">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-sand-400 block">
                Primary Insurance
              </span>
              <p className="font-bold text-sand-900 mt-0.5">
                {activePet.insuranceDetails?.provider || 'HealthyPaws'} • {activePet.insuranceDetails?.policyNumber || 'HP-849201'}
              </p>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-forest-100 text-forest-800">
              Active Coverage
            </span>
          </div>

          {/* Allergy warnings */}
          {activePet.allergies && activePet.allergies.length > 0 ? (
            <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div className="flex-1">
                <span className="text-xs font-bold text-amber-900 block">Allergies & Cautions:</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {activePet.allergies.map((allergy, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.2 rounded-md bg-white text-amber-900 text-[11px] font-semibold border border-amber-200 shadow-2xs"
                    >
                      ⚠️ {allergy}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-3.5 rounded-2xl bg-sand-50/50 border border-sand-200/80 flex items-center gap-2 text-xs text-sand-600">
              <ShieldCheck className="w-4 h-4 text-forest-600" />
              <span>No known dietary allergies on file.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
