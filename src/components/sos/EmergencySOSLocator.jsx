import React, { useState } from 'react';
import { usePetContext } from '../../context/PetContext';
import { emergencyClinics } from '../../data/mockPetData';
import {
  AlertOctagon,
  PhoneCall,
  Navigation,
  Clock,
  MapPin,
  HelpCircle,
} from 'lucide-react';
import { PetFirstAidGuideModal } from './PetFirstAidGuideModal';

export const EmergencySOSLocator = () => {
  const { activePet } = usePetContext();
  const [isFirstAidModalOpen, setIsFirstAidModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* High Visibility Emergency Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-sand-900 text-white shadow-warm-xl border border-sand-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-black uppercase tracking-wider border border-rose-500/30">
              <AlertOctagon className="w-4 h-4 animate-pulse text-rose-400" />
              <span>24/7 Rapid Veterinary Emergency Dispatch</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Trauma Centers & 24/7 Hospital Locator
            </h1>
            <p className="text-xs sm:text-sm text-sand-300 max-w-2xl">
              Immediate triage access for {activePet?.name}. Call ahead so clinical surgical teams can prep oxygen chambers, antivenom, and critical care units before arrival.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={() => setIsFirstAidModalOpen(true)}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-sand-800 hover:bg-sand-700 text-white text-xs font-bold rounded-2xl border border-sand-600 shadow-warm-xs transition-all cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-honey-400" />
              <span>First Aid Protocols</span>
            </button>

            <a
              href="tel:18002221222"
              className="flex items-center justify-center gap-2 px-5 py-3 bg-rose-600 hover:bg-rose-700 text-white text-xs font-black rounded-2xl shadow-warm-md transition-all text-center"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Poison Hotline: (800) 222-1222</span>
            </a>
          </div>
        </div>
      </div>

      {/* Emergency Clinics List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-sand-900 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-rose-600" />
            <span>Verified 24/7 Emergency Care Clinics Near Springfield, OR</span>
          </h3>
          <span className="text-xs text-sand-400 font-semibold">Triage GPS Radius: 5 miles</span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {emergencyClinics.map((clinic) => (
            <div
              key={clinic.id}
              className="p-6 bg-white rounded-3xl border border-sand-200 hover:border-rose-300 shadow-warm-xs hover:shadow-warm-sm transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="space-y-3 flex-1">
                {/* Status & Trauma Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black ${
                      clinic.isOpen24
                        ? 'bg-forest-50 text-forest-800 border border-forest-200'
                        : 'bg-honey-50 text-honey-900 border border-honey-200'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-forest-600 animate-pulse" />
                    {clinic.status}
                  </span>

                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                    {clinic.traumaLevel}
                  </span>

                  <span className="text-xs font-bold text-sand-500 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-sand-400" />
                    {clinic.waitTime}
                  </span>
                </div>

                {/* Clinic Name and Address */}
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-sand-900">{clinic.name}</h4>
                  <p className="text-xs text-sand-600 font-medium flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-sand-400 shrink-0" />
                    <span>{clinic.address}</span>
                    <span className="font-bold text-forest-700">({clinic.distance})</span>
                  </p>
                </div>

                {/* Equipment Highlights */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {clinic.specialties.map((spec, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-lg bg-sand-100 text-sand-700 text-[11px] font-semibold"
                    >
                      ✓ {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons: Phone & Maps */}
              <div className="flex flex-col sm:flex-row items-stretch gap-2.5 shrink-0">
                <a
                  href={`tel:${clinic.phone}`}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-warm-xs transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call Hospital: {clinic.phone}</span>
                </a>

                <a
                  href={clinic.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl border border-sand-300 hover:bg-sand-100 text-sand-800 text-xs font-bold transition-colors"
                >
                  <Navigation className="w-4 h-4 text-forest-700" />
                  <span>GPS Directions</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <PetFirstAidGuideModal
        isOpen={isFirstAidModalOpen}
        onClose={() => setIsFirstAidModalOpen(false)}
      />
    </div>
  );
};
