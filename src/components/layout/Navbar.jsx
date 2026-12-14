import React, { useState } from 'react';
import { usePetContext } from '../../context/PetContext';
import {
  PawPrint,
  Search,
  Plus,
  ChevronDown,
  AlertTriangle,
  RotateCcw,
  CreditCard,
  Edit3
} from 'lucide-react';
import { AddPetModal } from '../dashboard/AddPetModal';

export const Navbar = () => {
  const {
    pets,
    activePetId,
    setActivePetId,
    activePet,
    setActiveTab,
    resetToDefaults,
    setIsCommandPaletteOpen,
    setIsEditPetModalOpen,
    setIsIdCardModalOpen,
  } = usePetContext();

  const [isPetDropdownOpen, setIsPetDropdownOpen] = useState(false);
  const [isAddPetModalOpen, setIsAddPetModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-sand-200 shadow-warm-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-3 sm:gap-6">
            
            {/* Logo */}
            <div
              onClick={() => setActiveTab('dashboard')}
              className="flex items-center gap-2.5 cursor-pointer select-none group shrink-0"
            >
              <div className="w-10 h-10 rounded-2xl bg-forest-700 flex items-center justify-center text-white shadow-warm-sm group-hover:scale-105 transition-transform">
                <PawPrint className="w-5 h-5 text-honey-300 transition-transform group-hover:rotate-12" />
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-xl tracking-tight text-sand-900">
                    Pet<span className="text-forest-600">Pulse</span>
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-sand-200/80 text-sand-800 tracking-wider">
                    COMPANION
                  </span>
                </div>
                <p className="text-[11px] font-medium text-sand-500 -mt-0.5">Holistic Care Platform</p>
              </div>
            </div>

            {/* Global Search Bar (Triggers Command Palette) */}
            <div className="flex-1 max-w-md hidden md:block">
              <button
                type="button"
                onClick={() => setIsCommandPaletteOpen(true)}
                className="w-full pl-3.5 pr-3 py-2 bg-sand-100/70 hover:bg-sand-100 text-xs font-medium text-sand-500 rounded-2xl border border-sand-200/80 flex items-center justify-between transition-all cursor-pointer shadow-2xs group"
              >
                <div className="flex items-center gap-2.5">
                  <Search className="w-4 h-4 text-sand-400 group-hover:text-forest-700 transition-colors" />
                  <span className="text-sand-600 font-medium">Search records, vaccines, foods...</span>
                </div>
                <kbd className="px-2 py-0.5 text-[10px] font-bold text-sand-500 bg-white rounded-lg border border-sand-200 shadow-2xs">
                  ⌘K
                </kbd>
              </button>
            </div>

            {/* Right Action Tools: Pet Switcher, Add Pet, SOS Button */}
            <div className="flex items-center gap-2 sm:gap-3">
              
              {/* Pet Switcher Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsPetDropdownOpen(!isPetDropdownOpen)}
                  className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-2xl border border-sand-200 bg-white hover:border-forest-500 hover:bg-sand-50 transition-all text-left shadow-2xs cursor-pointer"
                >
                  <img
                    src={activePet?.photo}
                    alt={activePet?.name}
                    className="w-7 h-7 rounded-xl object-cover ring-2 ring-forest-500/30"
                  />
                  <div className="hidden sm:block">
                    <p className="text-xs font-bold text-sand-900 leading-tight flex items-center gap-1">
                      {activePet?.name}
                      <span className="text-[10px] text-sand-400 font-normal">({activePet?.species})</span>
                    </p>
                    <p className="text-[10px] text-sand-500 truncate max-w-[100px]">{activePet?.breed}</p>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-sand-400 ml-0.5" />
                </button>

                {/* Dropdown Menu */}
                {isPetDropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-20"
                      onClick={() => setIsPetDropdownOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-3xl shadow-warm-xl border border-sand-200 py-2 z-30 animate-in fade-in zoom-in-95 duration-150">
                      <div className="px-3.5 py-1.5 border-b border-sand-100 mb-1 flex items-center justify-between">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-sand-400">Switch Companion</p>
                        <span className="text-[10px] text-sand-400">{pets.length} registered</span>
                      </div>
                      <div className="max-h-56 overflow-y-auto px-1.5 space-y-1">
                        {pets.map((pet) => (
                          <button
                            key={pet.id}
                            onClick={() => {
                              setActivePetId(pet.id);
                              setIsPetDropdownOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 px-3 py-2 rounded-2xl text-left transition-colors cursor-pointer ${
                              pet.id === activePetId
                                ? 'bg-forest-50 text-forest-900 font-semibold'
                                : 'hover:bg-sand-50 text-sand-700'
                            }`}
                          >
                            <img
                              src={pet.photo}
                              alt={pet.name}
                              className="w-8 h-8 rounded-xl object-cover ring-1 ring-sand-200"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold leading-tight truncate">{pet.name}</p>
                              <p className="text-[11px] text-sand-400 truncate">{pet.breed} • {pet.age}</p>
                            </div>
                            {pet.id === activePetId && (
                              <div className="w-2 h-2 rounded-full bg-forest-600" />
                            )}
                          </button>
                        ))}
                      </div>

                      {/* Dropdown Quick Actions */}
                      <div className="border-t border-sand-100 mt-2 pt-2 px-2 space-y-1">
                        <button
                          onClick={() => {
                            setIsPetDropdownOpen(false);
                            setIsIdCardModalOpen(true);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-sand-700 hover:bg-sand-50 rounded-xl transition-colors cursor-pointer"
                        >
                          <CreditCard className="w-3.5 h-3.5 text-forest-700" />
                          <span>Digital ID Pass</span>
                        </button>

                        <button
                          onClick={() => {
                            setIsPetDropdownOpen(false);
                            setIsEditPetModalOpen(true);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-sand-700 hover:bg-sand-50 rounded-xl transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-sand-500" />
                          <span>Edit {activePet?.name}'s Profile</span>
                        </button>

                        <button
                          onClick={() => {
                            setIsPetDropdownOpen(false);
                            setIsAddPetModalOpen(true);
                          }}
                          className="w-full flex items-center justify-center gap-1.5 py-1.5 text-xs font-bold text-forest-700 hover:bg-forest-50 rounded-xl transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add New Pet Profile</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Add Pet Button */}
              <button
                onClick={() => setIsAddPetModalOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-forest-600 hover:bg-forest-700 text-white text-xs font-bold rounded-2xl shadow-warm-xs transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>New Pet</span>
              </button>

              {/* SOS Emergency Button */}
              <button
                onClick={() => setActiveTab('sos')}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold rounded-2xl transition-all cursor-pointer"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                <span>24/7 ER</span>
              </button>

              {/* Reset Data to defaults */}
              <button
                onClick={() => {
                  if (window.confirm('Reset all pet data to original realistic baseline?')) {
                    resetToDefaults();
                  }
                }}
                title="Reset to default sample dataset"
                className="p-1.5 text-sand-400 hover:text-sand-700 hover:bg-sand-100 rounded-xl transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Add Pet Modal */}
      <AddPetModal
        isOpen={isAddPetModalOpen}
        onClose={() => setIsAddPetModalOpen(false)}
      />
    </>
  );
};
