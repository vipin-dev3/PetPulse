import React from 'react';
import { usePetContext } from '../../context/PetContext';
import { Modal } from '../common/Modal';
import {
  ShieldCheck,
  Printer,
} from 'lucide-react';

export const PetIdCardModal = () => {
  const { isIdCardModalOpen, setIsIdCardModalOpen, activePet, vaccines } = usePetContext();

  if (!activePet) return null;

  const rabiesVaccine = (vaccines || []).find((v) =>
    v.name.toLowerCase().includes('rabies')
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal
      isOpen={isIdCardModalOpen}
      onClose={() => setIsIdCardModalOpen(false)}
      title="Companion Digital Health ID Pass"
      subtitle="Official companion verification card for travel, veterinary visits & emergency care"
      maxWidth="max-w-xl"
    >
      <div className="space-y-6">
        {/* The Physical Wallet Card Component */}
        <div className="printable-card relative overflow-hidden rounded-3xl bg-gradient-to-br from-forest-900 via-forest-800 to-forest-950 text-white p-6 shadow-warm-xl border border-forest-700/80">
          {/* Subtle security background guilloche / mesh */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />

          {/* Card Header */}
          <div className="flex items-center justify-between border-b border-forest-700/60 pb-4 mb-4 relative z-10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-forest-700/80 border border-forest-500/50 flex items-center justify-center text-forest-200">
                <ShieldCheck className="w-5 h-5 text-honey-400" />
              </div>
              <div>
                <span className="text-[10px] font-black tracking-widest uppercase text-forest-300 block">
                  Official Companion Health ID
                </span>
                <span className="text-xs font-bold text-white tracking-tight">
                  National Companion Registry ISO #2026
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-mono text-honey-300 font-bold px-2 py-0.5 rounded-md bg-forest-800/80 border border-forest-600/60">
                TAG: {activePet.rabiesTagNumber || 'TAG-ACTIVE'}
              </span>
            </div>
          </div>

          {/* Card Body: Photo & Identifiers */}
          <div className="grid grid-cols-12 gap-5 items-center relative z-10">
            {/* Pet Photo Frame */}
            <div className="col-span-4 flex flex-col items-center">
              <div className="relative">
                <img
                  src={activePet.photo}
                  alt={activePet.name}
                  className="w-24 h-28 object-cover rounded-2xl ring-2 ring-honey-400/80 shadow-md"
                />
                <span className="absolute -bottom-2 -right-2 px-1.5 py-0.5 bg-forest-700 text-[10px] font-black rounded-md border border-forest-500 text-honey-300">
                  {activePet.species.toUpperCase()}
                </span>
              </div>
              <span className="text-[9px] font-mono text-forest-300 mt-3 truncate max-w-full">
                DOB: {activePet.birthDate || 'N/A'}
              </span>
            </div>

            {/* Core Identifiers */}
            <div className="col-span-8 space-y-2">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
                  {activePet.name}
                  <span className="text-xs font-normal text-forest-300">({activePet.gender})</span>
                </h2>
                <p className="text-xs font-semibold text-honey-300">{activePet.breed}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-forest-700/50 text-[11px]">
                <div>
                  <span className="text-[10px] text-forest-400 block font-medium">Current Weight</span>
                  <span className="font-bold text-white">{activePet.weight} {activePet.weightUnit}</span>
                </div>
                <div>
                  <span className="text-[10px] text-forest-400 block font-medium">Blood Group</span>
                  <span className="font-bold text-white">{activePet.bloodType || 'DEA 1.1 Neg'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-forest-400 block font-medium">Rabies Status</span>
                  <span className="font-bold text-emerald-300 flex items-center gap-1">
                    ✓ {rabiesVaccine?.status === 'Completed' ? 'Valid' : 'Boosted'}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-forest-400 block font-medium">Insurance</span>
                  <span className="font-bold text-white truncate block">
                    {activePet.insuranceDetails?.provider || 'HealthyPaws'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Microchip Barcode & Emergency Contacts Bar */}
          <div className="mt-5 pt-3 border-t border-forest-700/60 flex items-end justify-between relative z-10">
            <div>
              <span className="text-[9px] uppercase tracking-wider text-forest-400 font-bold block mb-1">
                ISO 11784/11785 Microchip RFID
              </span>
              {/* Simulated Visual Barcode */}
              <div className="flex items-center gap-0.5 bg-white p-1.5 rounded-lg">
                {[4, 2, 5, 2, 6, 3, 2, 4, 7, 2, 3, 5, 2, 6, 3, 2, 5, 3, 4, 2, 6, 2, 3, 5, 2].map((height, i) => (
                  <div
                    key={i}
                    className="w-1 bg-black rounded-xs"
                    style={{ height: `${height * 3}px` }}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono font-bold text-white tracking-widest block mt-1">
                {activePet.microchipId}
              </span>
            </div>

            {/* Owner & Emergency Contact */}
            <div className="text-right">
              <span className="text-[9px] uppercase tracking-wider text-forest-400 font-bold block">
                Primary Guardian
              </span>
              <p className="text-xs font-bold text-white">{activePet.owner?.name}</p>
              <p className="text-[11px] font-mono text-honey-300">{activePet.owner?.phone}</p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-sand-500 font-medium">
            💡 Fits standard 3.375" × 2.125" CR80 wallet card size when printed.
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 bg-forest-600 hover:bg-forest-700 text-white text-xs font-bold rounded-xl shadow-warm-xs transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

