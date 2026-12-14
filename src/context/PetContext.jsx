import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initialPets,
  initialVaccines,
  initialMedicalRecords,
  initialWeightHistory,
  initialExpenses,
  initialAppointments,
  initialDailyRoutines,
  initialGrooming,
} from '../data/mockPetData';

const PetContext = createContext(null);

export const PetProvider = ({ children }) => {
  // 1. Pets State
  const [pets, setPets] = useState(() => {
    try {
      const saved = localStorage.getItem('petpulse_pets');
      return saved ? JSON.parse(saved) : initialPets;
    } catch {
      return initialPets;
    }
  });

  // 2. Active Pet State
  const [activePetId, setActivePetId] = useState(() => {
    try {
      const saved = localStorage.getItem('petpulse_active_pet_id');
      if (saved && initialPets.some(p => p.id === saved)) return saved;
      return initialPets[0]?.id || '';
    } catch {
      return initialPets[0]?.id || '';
    }
  });

  // 3. Vaccines State
  const [vaccines, setVaccines] = useState(() => {
    try {
      const saved = localStorage.getItem('petpulse_vaccines');
      return saved ? JSON.parse(saved) : initialVaccines;
    } catch {
      return initialVaccines;
    }
  });

  // 4. Medical Records State
  const [medicalRecords, setMedicalRecords] = useState(() => {
    try {
      const saved = localStorage.getItem('petpulse_records');
      return saved ? JSON.parse(saved) : initialMedicalRecords;
    } catch {
      return initialMedicalRecords;
    }
  });

  // 5. Weight History State
  const [weightHistory, setWeightHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('petpulse_weight_history');
      return saved ? JSON.parse(saved) : initialWeightHistory;
    } catch {
      return initialWeightHistory;
    }
  });

  // 6. Expenses State
  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem('petpulse_expenses');
      return saved ? JSON.parse(saved) : initialExpenses;
    } catch {
      return initialExpenses;
    }
  });

  // 7. Appointments State
  const [appointments, setAppointments] = useState(() => {
    try {
      const saved = localStorage.getItem('petpulse_appointments');
      return saved ? JSON.parse(saved) : initialAppointments;
    } catch {
      return initialAppointments;
    }
  });

  // 8. Daily Routines State (Feeding, Meds, Walks, Hydration)
  const [dailyRoutines, setDailyRoutines] = useState(() => {
    try {
      const saved = localStorage.getItem('petpulse_daily_routines');
      return saved ? JSON.parse(saved) : initialDailyRoutines;
    } catch {
      return initialDailyRoutines;
    }
  });

  // 9. Grooming Tasks State
  const [groomingTasks, setGroomingTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('petpulse_grooming');
      return saved ? JSON.parse(saved) : initialGrooming;
    } catch {
      return initialGrooming;
    }
  });

  // 10. Navigation & Global Modals UI State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toast, setToast] = useState(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isEditPetModalOpen, setIsEditPetModalOpen] = useState(false);
  const [isIdCardModalOpen, setIsIdCardModalOpen] = useState(false);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('petpulse_pets', JSON.stringify(pets));
  }, [pets]);

  useEffect(() => {
    localStorage.setItem('petpulse_active_pet_id', activePetId);
  }, [activePetId]);

  useEffect(() => {
    localStorage.setItem('petpulse_vaccines', JSON.stringify(vaccines));
  }, [vaccines]);

  useEffect(() => {
    localStorage.setItem('petpulse_records', JSON.stringify(medicalRecords));
  }, [medicalRecords]);

  useEffect(() => {
    localStorage.setItem('petpulse_weight_history', JSON.stringify(weightHistory));
  }, [weightHistory]);

  useEffect(() => {
    localStorage.setItem('petpulse_expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('petpulse_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('petpulse_daily_routines', JSON.stringify(dailyRoutines));
  }, [dailyRoutines]);

  useEffect(() => {
    localStorage.setItem('petpulse_grooming', JSON.stringify(groomingTasks));
  }, [groomingTasks]);

  // Global Keyboard Shortcut: Cmd/Ctrl + K for Command Palette
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Derived current active pet
  const activePet = pets.find((p) => p.id === activePetId) || pets[0] || null;

  // Toast Helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 3800);
  };

  // Actions
  const addPet = (petData) => {
    const newPet = {
      ...petData,
      id: `pet-${Date.now()}`,
      status: 'Healthy',
      neutered: petData.neutered !== undefined ? petData.neutered : true,
      bcsScore: petData.bcsScore || 5,
      activityLevel: petData.activityLevel || 'Moderate',
      rabiesTagNumber: `TAG-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      microchipBarcode: petData.microchipId || `985141${Math.floor(100000000 + Math.random() * 900000000)}`,
      temperament: petData.temperament || ['Friendly', 'Playful'],
      qrCodeId: `PULSE-${(petData.name || 'PET').toUpperCase()}-${Math.floor(10000 + Math.random() * 90000)}`,
      owner: petData.owner || {
        name: 'Vipin Sharma',
        phone: '+1 (555) 382-9014',
        email: 'vipin.dev@petcare.io',
        address: '742 Evergreen Terrace, Springfield, OR',
        emergencyContact: 'Sarah Sharma (+1 555-382-9015)',
      },
    };

    setPets((prev) => [newPet, ...prev]);
    setActivePetId(newPet.id);

    // Initialize mock entries for new pet
    setVaccines((prev) => ({
      ...prev,
      [newPet.id]: [
        {
          id: `vax-${Date.now()}`,
          name: 'Core Rabies Initial Vaccine',
          type: 'Core',
          administeredDate: new Date().toISOString().split('T')[0],
          dueDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          status: 'Completed',
          veterinarian: 'Dr. Emily Vance, DVM',
          clinic: 'Cascade Animal Hospital',
          batchNumber: `RB-${Math.floor(10000 + Math.random() * 90000)}`,
          notes: 'Initial registration vaccination dose.',
        },
      ],
    }));

    setWeightHistory((prev) => ({
      ...prev,
      [newPet.id]: [
        {
          date: 'Current',
          weight: Number(newPet.weight) || 5.0,
          idealMin: (Number(newPet.weight) || 5.0) * 0.9,
          idealMax: (Number(newPet.weight) || 5.0) * 1.1,
          note: 'Initial intake baseline',
        },
      ],
    }));

    setExpenses((prev) => ({
      ...prev,
      [newPet.id]: [
        { month: 'Current', food: 3500, vet: 1500, grooming: 1200, accessories: 800, total: 7000 },
      ],
    }));

    // Initialize routines for new pet
    setDailyRoutines((prev) => ({
      ...prev,
      [newPet.id]: {
        feeding: [
          { id: `f-${Date.now()}-1`, meal: 'Morning Breakfast', time: '08:00 AM', portion: '1 cup', food: 'Standard Balanced Diet', completed: false },
          { id: `f-${Date.now()}-2`, meal: 'Evening Dinner', time: '06:00 PM', portion: '1 cup', food: 'Standard Balanced Diet', completed: false },
        ],
        medications: [],
        walks: [],
        targetWalks: 2,
        targetDistanceKm: 3.0,
        hydration: { bowlsRefreshed: false, lastRefillTime: 'Pending' },
      }
    }));

    setGroomingTasks((prev) => ({
      ...prev,
      [newPet.id]: [
        { id: `gr-${Date.now()}-1`, title: 'Nail Trim', intervalDays: 21, lastDone: new Date().toISOString().split('T')[0], nextDue: new Date(Date.now() + 21 * 86400000).toISOString().split('T')[0], category: 'Nails' },
        { id: `gr-${Date.now()}-2`, title: 'Coat Brushing & Bath', intervalDays: 14, lastDone: new Date().toISOString().split('T')[0], nextDue: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0], category: 'Coat' },
      ]
    }));

    showToast(`Welcome! ${newPet.name} was successfully registered.`);
  };

  const updatePet = (updatedPet) => {
    setPets((prev) => prev.map((p) => (p.id === updatedPet.id ? updatedPet : p)));
    showToast(`${updatedPet.name}'s profile updated!`);
  };

  const deletePet = (petId) => {
    if (pets.length <= 1) {
      showToast('Cannot delete the only pet in the system.', 'error');
      return;
    }
    const targetPet = pets.find((p) => p.id === petId);
    const remaining = pets.filter((p) => p.id !== petId);
    setPets(remaining);
    if (activePetId === petId) {
      setActivePetId(remaining[0].id);
    }
    showToast(`${targetPet?.name || 'Pet'} record removed.`, 'info');
  };

  const addVaccine = (petId, vaccineData) => {
    const newVax = {
      ...vaccineData,
      id: `vax-${Date.now()}`,
    };
    setVaccines((prev) => ({
      ...prev,
      [petId]: [newVax, ...(prev[petId] || [])],
    }));
    showToast(`Vaccination record for "${newVax.name}" added!`);
  };

  const toggleVaccineStatus = (petId, vaccineId) => {
    setVaccines((prev) => {
      const list = prev[petId] || [];
      const updated = list.map((v) => {
        if (v.id === vaccineId) {
          const nextStatus = v.status === 'Completed' ? 'Due Soon' : 'Completed';
          return { ...v, status: nextStatus };
        }
        return v;
      });
      return { ...prev, [petId]: updated };
    });
    showToast('Vaccine status updated!');
  };

  const addMedicalRecord = (petId, recordData) => {
    const newRecord = {
      ...recordData,
      id: `rec-${Date.now()}`,
      date: recordData.date || new Date().toISOString().split('T')[0],
    };
    setMedicalRecords((prev) => ({
      ...prev,
      [petId]: [newRecord, ...(prev[petId] || [])],
    }));
    showToast(`Medical record "${newRecord.title}" saved.`);
  };

  const addWeightLog = (petId, weightVal, noteVal = 'Regular check-in') => {
    const pet = pets.find((p) => p.id === petId);
    const minVal = pet?.idealWeightRange ? pet.idealWeightRange[0] : weightVal * 0.9;
    const maxVal = pet?.idealWeightRange ? pet.idealWeightRange[1] : weightVal * 1.1;

    const newLog = {
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      weight: parseFloat(weightVal),
      idealMin: minVal,
      idealMax: maxVal,
      note: noteVal,
    };

    setWeightHistory((prev) => ({
      ...prev,
      [petId]: [...(prev[petId] || []), newLog],
    }));

    // Update pet's current weight
    setPets((prev) =>
      prev.map((p) => (p.id === petId ? { ...p, weight: parseFloat(weightVal) } : p))
    );

    showToast(`Weight entry (${weightVal} kg) recorded!`);
  };

  const addExpense = (petId, category, amount) => {
    setExpenses((prev) => {
      const currentList = prev[petId] || [];
      const updated = currentList.map((item, idx) => {
        if (idx === currentList.length - 1) {
          const catKey = category.toLowerCase();
          const newAmt = (item[catKey] || 0) + parseFloat(amount);
          return {
            ...item,
            [catKey]: newAmt,
            total: (item.total || 0) + parseFloat(amount),
          };
        }
        return item;
      });
      return { ...prev, [petId]: updated };
    });
    showToast(`Expense of ₹${Number(amount).toLocaleString('en-IN')} added to ${category}!`);
  };

  const addAppointment = (apptData) => {
    const newAppt = {
      ...apptData,
      id: `apt-${Date.now()}`,
      status: 'Confirmed',
    };
    setAppointments((prev) => [newAppt, ...prev]);
    showToast(`Appointment booked for ${newAppt.date} at ${newAppt.time}! 🗓️`);
  };

  const cancelAppointment = (apptId) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === apptId ? { ...a, status: 'Cancelled' } : a))
    );
    showToast('Appointment cancelled.', 'info');
  };

  // Daily Routine Handlers
  const toggleFeedingDone = (mealId) => {
    setDailyRoutines((prev) => {
      const petRoutines = prev[activePetId] || { feeding: [], medications: [], walks: [], hydration: {} };
      const updatedFeeding = (petRoutines.feeding || []).map((m) => {
        if (m.id === mealId) {
          const nextCompleted = !m.completed;
          return {
            ...m,
            completed: nextCompleted,
            timestamp: nextCompleted ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : undefined,
          };
        }
        return m;
      });
      return {
        ...prev,
        [activePetId]: { ...petRoutines, feeding: updatedFeeding }
      };
    });
    showToast('Meal status logged!');
  };

  const toggleMedicationDone = (medId) => {
    setDailyRoutines((prev) => {
      const petRoutines = prev[activePetId] || { feeding: [], medications: [], walks: [], hydration: {} };
      const updatedMeds = (petRoutines.medications || []).map((m) => {
        if (m.id === medId) {
          const nextTaken = !m.taken;
          return {
            ...m,
            taken: nextTaken,
            streak: nextTaken ? (m.streak || 0) + 1 : Math.max(0, (m.streak || 1) - 1),
          };
        }
        return m;
      });
      return {
        ...prev,
        [activePetId]: { ...petRoutines, medications: updatedMeds }
      };
    });
    showToast('Medication logged!');
  };

  const addWalkEntry = (walkData) => {
    setDailyRoutines((prev) => {
      const petRoutines = prev[activePetId] || { feeding: [], medications: [], walks: [], hydration: {} };
      const newWalk = {
        ...walkData,
        id: `walk-${Date.now()}`,
        time: walkData.time || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      return {
        ...prev,
        [activePetId]: {
          ...petRoutines,
          walks: [newWalk, ...(petRoutines.walks || [])]
        }
      };
    });
    showToast('Outdoor walk logged!');
  };

  const toggleHydrationDone = () => {
    setDailyRoutines((prev) => {
      const petRoutines = prev[activePetId] || { feeding: [], medications: [], walks: [], hydration: {} };
      const currentStatus = petRoutines.hydration?.bowlsRefreshed;
      return {
        ...prev,
        [activePetId]: {
          ...petRoutines,
          hydration: {
            bowlsRefreshed: !currentStatus,
            lastRefillTime: !currentStatus ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Pending'
          }
        }
      };
    });
    showToast('Water bowls updated!');
  };

  const logGroomingDone = (taskId) => {
    setGroomingTasks((prev) => {
      const list = prev[activePetId] || [];
      const updated = list.map((task) => {
        if (task.id === taskId) {
          const today = new Date().toISOString().split('T')[0];
          const nextDueDate = new Date(Date.now() + (task.intervalDays || 14) * 86400000).toISOString().split('T')[0];
          return {
            ...task,
            lastDone: today,
            nextDue: nextDueDate,
          };
        }
        return task;
      });
      return { ...prev, [activePetId]: updated };
    });
    showToast('Grooming task logged as completed!');
  };

  // Reset to sample defaults
  const resetToDefaults = () => {
    localStorage.clear();
    setPets(initialPets);
    setActivePetId(initialPets[0].id);
    setVaccines(initialVaccines);
    setMedicalRecords(initialMedicalRecords);
    setWeightHistory(initialWeightHistory);
    setExpenses(initialExpenses);
    setAppointments(initialAppointments);
    setDailyRoutines(initialDailyRoutines);
    setGroomingTasks(initialGrooming);
    showToast('Platform reset to realistic mock dataset.');
  };

  return (
    <PetContext.Provider
      value={{
        pets,
        activePetId,
        setActivePetId,
        activePet,
        addPet,
        updatePet,
        deletePet,
        vaccines: vaccines[activePetId] || [],
        allVaccines: vaccines,
        addVaccine,
        toggleVaccineStatus,
        medicalRecords: medicalRecords[activePetId] || [],
        addMedicalRecord,
        weightHistory: weightHistory[activePetId] || [],
        addWeightLog,
        expenses: expenses[activePetId] || [],
        addExpense,
        appointments,
        petAppointments: appointments.filter((a) => a.petId === activePetId),
        addAppointment,
        cancelAppointment,
        dailyRoutine: dailyRoutines[activePetId] || { feeding: [], medications: [], walks: [], hydration: {} },
        toggleFeedingDone,
        toggleMedicationDone,
        addWalkEntry,
        toggleHydrationDone,
        groomingList: groomingTasks[activePetId] || [],
        logGroomingDone,
        activeTab,
        setActiveTab,
        toast,
        showToast,
        resetToDefaults,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        isEditPetModalOpen,
        setIsEditPetModalOpen,
        isIdCardModalOpen,
        setIsIdCardModalOpen,
      }}
    >
      {children}
    </PetContext.Provider>
  );
};

export const usePetContext = () => {
  const context = useContext(PetContext);
  if (!context) {
    throw new Error('usePetContext must be used within a PetProvider');
  }
  return context;
};
