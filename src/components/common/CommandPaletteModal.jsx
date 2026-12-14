import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePetContext } from '../../context/PetContext';
import {
  Search,
  LayoutDashboard,
  Clock,
  ShieldCheck,
  Apple,
  CalendarDays,
  Activity,
  QrCode,
  AlertOctagon,
  Syringe,
  Pill,
  Heart,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { toxicFoodDatabase } from '../../data/mockPetData';

export const CommandPaletteModal = () => {
  const {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    setActiveTab,
    pets,
    setActivePetId,
    activePet,
    vaccines,
    medicalRecords,
    setIsIdCardModalOpen,
    setIsEditPetModalOpen,
  } = usePetContext();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isCommandPaletteOpen) {
        setIsCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setIsCommandPaletteOpen]);

  // Reset selected index when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Build searchable items list
  const searchResults = useMemo(() => {
    const q = query.toLowerCase().trim();

    // 1. Navigation items
    const navActions = [
      {
        id: 'nav-dashboard',
        category: 'Navigation',
        title: 'Go to Dashboard',
        subtitle: 'Overview, vitals & quick stats',
        icon: LayoutDashboard,
        action: () => setActiveTab('dashboard'),
      },
      {
        id: 'nav-routine',
        category: 'Navigation',
        title: 'Go to Daily Routine & Care',
        subtitle: 'Feeding schedule, medications & walks',
        icon: Clock,
        action: () => setActiveTab('routine'),
      },
      {
        id: 'nav-passport',
        category: 'Navigation',
        title: 'Go to Pet Passport & Records',
        subtitle: 'Vaccination ledger & clinical encounters',
        icon: ShieldCheck,
        action: () => setActiveTab('passport'),
      },
      {
        id: 'nav-nutrition',
        category: 'Navigation',
        title: 'Go to Nutrition & Symptom Triage',
        subtitle: 'Calorie calculator, toxic food guide & symptom triage',
        icon: Apple,
        action: () => setActiveTab('nutrition'),
      },
      {
        id: 'nav-booking',
        category: 'Navigation',
        title: 'Book an Appointment',
        subtitle: 'Vet checkup, grooming, dental or boarding',
        icon: CalendarDays,
        action: () => setActiveTab('booking'),
      },
      {
        id: 'nav-analytics',
        category: 'Navigation',
        title: 'Health & Weight Charts',
        subtitle: 'Weight progression & expense analytics',
        icon: Activity,
        action: () => setActiveTab('analytics'),
      },
      {
        id: 'nav-lostfound',
        category: 'Navigation',
        title: 'Collar Smart Tag QR Simulator',
        subtitle: 'Test field rescuer alert view',
        icon: QrCode,
        action: () => setActiveTab('lostfound'),
      },
      {
        id: 'nav-sos',
        category: 'Navigation',
        title: '24/7 Emergency ER SOS',
        subtitle: 'Trauma hospitals & poison control hotline',
        icon: AlertOctagon,
        action: () => setActiveTab('sos'),
      },
      {
        id: 'action-id-card',
        category: 'Quick Actions',
        title: `View ${activePet?.name || 'Pet'}'s Digital ID Card`,
        subtitle: 'Printable wallet pass with microchip barcode',
        icon: Sparkles,
        action: () => setIsIdCardModalOpen(true),
      },
      {
        id: 'action-edit-profile',
        category: 'Quick Actions',
        title: `Edit ${activePet?.name || 'Pet'}'s Profile`,
        subtitle: 'Update vitals, breed, weight or allergies',
        icon: Heart,
        action: () => setIsEditPetModalOpen(true),
      },
    ];

    // 2. Pet Switching
    const petActions = pets.map((p) => ({
      id: `switch-${p.id}`,
      category: 'Switch Active Pet',
      title: `Switch to ${p.name} (${p.breed})`,
      subtitle: `${p.species} • ${p.weight} ${p.weightUnit}`,
      icon: Heart,
      action: () => {
        setActivePetId(p.id);
        setActiveTab('dashboard');
      },
    }));

    // 3. Vaccines for active pet
    const vaccineActions = vaccines.map((v) => ({
      id: `vax-${v.id}`,
      category: 'Vaccinations',
      title: `${v.name} (${v.status})`,
      subtitle: `Due: ${v.dueDate} • Dr: ${v.veterinarian}`,
      icon: Syringe,
      action: () => setActiveTab('passport'),
    }));

    // 4. Medical Records for active pet
    const recordActions = medicalRecords.map((r) => ({
      id: `rec-${r.id}`,
      category: 'Medical History',
      title: `${r.title} — ${r.diagnosis}`,
      subtitle: `${r.date} • ${r.doctor}`,
      icon: Pill,
      action: () => setActiveTab('passport'),
    }));

    // 5. Toxic Foods search
    const foodActions = toxicFoodDatabase.map((f) => ({
      id: `food-${f.name}`,
      category: 'Food Safety Index',
      title: `${f.name} — [${f.safety}]`,
      subtitle: `${f.speciesRisk}: ${f.description.slice(0, 75)}...`,
      icon: Apple,
      action: () => setActiveTab('nutrition'),
    }));

    const all = [...navActions, ...petActions, ...vaccineActions, ...recordActions, ...foodActions];

    if (!q) {
      // Default top suggestions
      return [
        ...navActions.slice(0, 4),
        ...petActions.filter((p) => p.id !== `switch-${activePet?.id}`),
        ...navActions.slice(4),
      ];
    }

    return all.filter((item) =>
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    ).slice(0, 10);
  }, [query, activePet, pets, vaccines, medicalRecords, setActiveTab, setActivePetId, setIsIdCardModalOpen, setIsEditPetModalOpen]);

  // Keyboard navigation (Arrow keys and Enter)
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % searchResults.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + searchResults.length) % searchResults.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const selected = searchResults[selectedIndex];
      if (selected) {
        selected.action();
        setIsCommandPaletteOpen(false);
      }
    }
  };

  if (!isCommandPaletteOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCommandPaletteOpen(false)}
          className="fixed inset-0 bg-sand-900/60 backdrop-blur-xs transition-opacity"
        />

        {/* Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="relative w-full max-w-xl bg-white rounded-3xl shadow-warm-xl border border-sand-200 overflow-hidden z-10 flex flex-col"
        >
          {/* Search Header */}
          <div className="flex items-center px-4 py-3.5 border-b border-sand-200 bg-sand-50/70 gap-3">
            <Search className="w-5 h-5 text-sand-400 shrink-0" />
            <input
              autoFocus
              type="text"
              placeholder="Type to search pets, vaccines, foods, routines or actions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent text-sm font-semibold text-sand-900 placeholder:text-sand-400 focus:outline-hidden"
            />
            <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-bold text-sand-500 bg-sand-200/80 rounded-md border border-sand-300">
              ESC
            </kbd>
          </div>

          {/* Results List */}
          <div className="max-h-96 overflow-y-auto p-2 divide-y divide-sand-100">
            {searchResults.length === 0 ? (
              <div className="py-12 text-center text-sand-400">
                <p className="text-sm font-semibold">No results found for "{query}"</p>
                <p className="text-xs text-sand-400 mt-1">Try searching for "Max", "Rabies", "Chocolate", or "Routine"</p>
              </div>
            ) : (
              searchResults.map((item, index) => {
                const Icon = item.icon;
                const isSelected = index === selectedIndex;
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      item.action();
                      setIsCommandPaletteOpen(false);
                    }}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl cursor-pointer transition-colors ${
                      isSelected ? 'bg-forest-50 text-forest-900 border border-forest-200/60' : 'hover:bg-sand-50 text-sand-800'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-forest-600 text-white' : 'bg-sand-100 text-sand-600'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-bold truncate text-sand-900">{item.title}</p>
                          <span className="text-[10px] font-semibold text-sand-400 px-1.5 py-0.2 bg-sand-100 rounded-md shrink-0">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-[11px] text-sand-500 truncate mt-0.5">{item.subtitle}</p>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'text-forest-600 translate-x-0.5' : 'text-sand-300'}`} />
                  </div>
                );
              })
            )}
          </div>

          {/* Quick Footer Hints */}
          <div className="px-4 py-2.5 bg-sand-50 border-t border-sand-200 flex items-center justify-between text-[11px] text-sand-500 font-medium">
            <div className="flex items-center gap-3">
              <span><kbd className="px-1.5 py-0.5 bg-white border border-sand-200 rounded text-[10px] font-bold">↑↓</kbd> Navigate</span>
              <span><kbd className="px-1.5 py-0.5 bg-white border border-sand-200 rounded text-[10px] font-bold">↵</kbd> Select</span>
            </div>
            <span className="text-forest-700 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Quick Access
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

