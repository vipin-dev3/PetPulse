import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { PetProvider, usePetContext } from '../context/PetContext';

const wrapper = ({ children }) => <PetProvider>{children}</PetProvider>;

describe('PetContext state & LocalStorage persistence', () => {
  it('initializes with default seeded pets and selects the first pet', () => {
    const { result } = renderHook(() => usePetContext(), { wrapper });

    expect(result.current.pets.length).toBeGreaterThanOrEqual(4);
    expect(result.current.activePet.name).toBe('Max');
    expect(result.current.vaccines.length).toBeGreaterThan(0);
  });

  it('switches active pet and updates derived vaccines and routines', () => {
    const { result } = renderHook(() => usePetContext(), { wrapper });

    act(() => {
      result.current.setActivePetId('pet-2');
    });

    expect(result.current.activePet.name).toBe('Luna');
    expect(result.current.activePet.species).toBe('Cat');
    expect(result.current.vaccines.some((v) => v.name.includes('FVRCP'))).toBe(true);
  });

  it('adds a new pet with initialized routines and persists to LocalStorage', () => {
    const { result } = renderHook(() => usePetContext(), { wrapper });
    const initialCount = result.current.pets.length;

    act(() => {
      result.current.addPet({
        name: 'Bella',
        species: 'Dog',
        breed: 'Beagle',
        age: '2 years',
        weight: 11.5,
      });
    });

    expect(result.current.pets.length).toBe(initialCount + 1);
    expect(result.current.activePet.name).toBe('Bella');
    expect(result.current.dailyRoutine.feeding.length).toBe(2);

    const storedPets = JSON.parse(localStorage.getItem('petpulse_pets'));
    expect(storedPets.some((p) => p.name === 'Bella')).toBe(true);
  });

  it('logs weight and updates current pet weight', () => {
    const { result } = renderHook(() => usePetContext(), { wrapper });
    const petId = result.current.activePet.id;

    act(() => {
      result.current.addWeightLog(petId, 33.1, 'Morning weigh-in');
    });

    expect(result.current.activePet.weight).toBe(33.1);
    expect(result.current.weightHistory.at(-1).weight).toBe(33.1);
  });

  it('toggles feeding, medication, and hydration tasks', () => {
    const { result } = renderHook(() => usePetContext(), { wrapper });
    const meal = result.current.dailyRoutine.feeding[1];
    const initialMealState = meal.completed;

    act(() => {
      result.current.toggleFeedingDone(meal.id);
    });

    expect(result.current.dailyRoutine.feeding[1].completed).toBe(!initialMealState);

    const med = result.current.dailyRoutine.medications[1];
    const initialStreak = med.streak;

    act(() => {
      result.current.toggleMedicationDone(med.id);
    });

    expect(result.current.dailyRoutine.medications[1].taken).toBe(!med.taken);
    expect(result.current.dailyRoutine.medications[1].streak).toBe(initialStreak + 1);

    const prevWater = result.current.dailyRoutine.hydration.bowlsRefreshed;
    act(() => {
      result.current.toggleHydrationDone();
    });
    expect(result.current.dailyRoutine.hydration.bowlsRefreshed).toBe(!prevWater);
  });

  it('books and cancels an appointment and resets to defaults', () => {
    const { result } = renderHook(() => usePetContext(), { wrapper });

    act(() => {
      result.current.addAppointment({
        petId: 'pet-1',
        petName: 'Max',
        service: 'Annual Wellness Check',
        provider: 'Dr. Emily Vance, DVM',
        clinic: 'Cascade Animal Hospital',
        date: '2026-12-20',
        time: '10:30 AM',
        cost: 650,
      });
    });

    const booked = result.current.appointments[0];
    expect(booked.service).toBe('Annual Wellness Check');
    expect(booked.status).toBe('Confirmed');

    act(() => {
      result.current.cancelAppointment(booked.id);
    });

    expect(result.current.appointments[0].status).toBe('Cancelled');

    act(() => {
      result.current.resetToDefaults();
    });

    expect(result.current.appointments.some((a) => a.service === 'Annual Wellness Check')).toBe(false);
  });
});
