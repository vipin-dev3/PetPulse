import React, { useState, useEffect } from 'react';
import { usePetContext } from '../../context/PetContext';
import { Modal } from '../common/Modal';

export const EditPetModal = () => {
  const { isEditPetModalOpen, setIsEditPetModalOpen, activePet, updatePet, deletePet } = usePetContext();

  const [formData, setFormData] = useState({
    name: '',
    species: 'Dog',
    breed: '',
    birthDate: '',
    gender: 'Male (Neutered)',
    neutered: true,
    weight: 10,
    bloodType: '',
    microchipId: '',
    photo: '',
    diet: '',
    allergiesStr: '',
    temperamentStr: '',
    insuranceProvider: '',
    insurancePolicyNumber: '',
  });

  useEffect(() => {
    if (activePet) {
      setFormData({
        name: activePet.name || '',
        species: activePet.species || 'Dog',
        breed: activePet.breed || '',
        birthDate: activePet.birthDate || '',
        gender: activePet.gender || 'Male (Neutered)',
        neutered: activePet.neutered !== undefined ? activePet.neutered : true,
        weight: activePet.weight || 0,
        bloodType: activePet.bloodType || '',
        microchipId: activePet.microchipId || '',
        photo: activePet.photo || '',
        diet: activePet.diet || '',
        allergiesStr: (activePet.allergies || []).join(', '),
        temperamentStr: (activePet.temperament || []).join(', '),
        insuranceProvider: activePet.insuranceDetails?.provider || activePet.insurancePolicy?.split(' ')[0] || '',
        insurancePolicyNumber: activePet.insuranceDetails?.policyNumber || '',
      });
    }
  }, [activePet]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!activePet) return;

    const allergies = formData.allergiesStr
      ? formData.allergiesStr.split(',').map((s) => s.trim()).filter(Boolean)
      : [];

    const temperament = formData.temperamentStr
      ? formData.temperamentStr.split(',').map((s) => s.trim()).filter(Boolean)
      : activePet.temperament || ['Friendly'];

    const updated = {
      ...activePet,
      name: formData.name,
      species: formData.species,
      breed: formData.breed,
      birthDate: formData.birthDate,
      gender: formData.gender,
      neutered: formData.neutered,
      weight: parseFloat(formData.weight) || activePet.weight,
      bloodType: formData.bloodType,
      microchipId: formData.microchipId,
      photo: formData.photo,
      diet: formData.diet,
      allergies,
      temperament,
      insurancePolicy: formData.insuranceProvider
        ? `${formData.insuranceProvider} #${formData.insurancePolicyNumber}`
        : activePet.insurancePolicy,
      insuranceDetails: {
        ...(activePet.insuranceDetails || {}),
        provider: formData.insuranceProvider,
        policyNumber: formData.insurancePolicyNumber,
      },
    };

    updatePet(updated);
    setIsEditPetModalOpen(false);
  };

  return (
    <Modal
      isOpen={isEditPetModalOpen}
      onClose={() => setIsEditPetModalOpen(false)}
      title={`Edit ${activePet?.name || 'Pet'}'s Profile`}
      subtitle="Update clinical vitals, dietary regime, temperament & insurance credentials"
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Core Identifiers Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-sand-700 block mb-1">Companion Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50/50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-sand-700 block mb-1">Species *</label>
            <select
              value={formData.species}
              onChange={(e) => setFormData({ ...formData, species: e.target.value })}
              className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50/50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
            >
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
              <option value="Bird">Bird</option>
              <option value="Rabbit">Rabbit</option>
              <option value="Other">Other Companion</option>
            </select>
          </div>
        </div>

        {/* Breed and Birthdate */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-bold text-sand-700 block mb-1">Breed *</label>
            <input
              type="text"
              required
              value={formData.breed}
              onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
              className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50/50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-sand-700 block mb-1">Current Weight (kg) *</label>
            <input
              type="number"
              step="0.01"
              required
              value={formData.weight}
              onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
              className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50/50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-sand-700 block mb-1">Date of Birth</label>
            <input
              type="date"
              value={formData.birthDate}
              onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
              className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50/50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Gender, Spayed/Neutered & Blood Group */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-bold text-sand-700 block mb-1">Gender / Status</label>
            <select
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50/50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
            >
              <option value="Male (Neutered)">Male (Neutered)</option>
              <option value="Male (Intact)">Male (Intact)</option>
              <option value="Female (Spayed)">Female (Spayed)</option>
              <option value="Female (Intact)">Female (Intact)</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-sand-700 block mb-1">Blood Group</label>
            <input
              type="text"
              placeholder="e.g. DEA 1.1 Neg / Type A"
              value={formData.bloodType}
              onChange={(e) => setFormData({ ...formData, bloodType: e.target.value })}
              className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50/50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-sand-700 block mb-1">Microchip ISO Number</label>
            <input
              type="text"
              placeholder="15-digit ISO chip"
              value={formData.microchipId}
              onChange={(e) => setFormData({ ...formData, microchipId: e.target.value })}
              className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50/50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Photo URL */}
        <div>
          <label className="text-xs font-bold text-sand-700 block mb-1">Avatar / Photo URL</label>
          <input
            type="url"
            value={formData.photo}
            onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
            placeholder="https://images.unsplash.com/..."
            className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50/50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
          />
        </div>

        {/* Dietary Regime */}
        <div>
          <label className="text-xs font-bold text-sand-700 block mb-1">Daily Diet & Nutrition Regime</label>
          <input
            type="text"
            value={formData.diet}
            onChange={(e) => setFormData({ ...formData, diet: e.target.value })}
            placeholder="Brand, portion size, and frequency (e.g. 2 cups Royal Canin twice daily)"
            className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50/50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
          />
        </div>

        {/* Allergies & Temperament */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-sand-700 block mb-1">
              Known Allergies (Comma separated)
            </label>
            <input
              type="text"
              placeholder="e.g. Chicken protein, Flea bite hypersensitivity"
              value={formData.allergiesStr}
              onChange={(e) => setFormData({ ...formData, allergiesStr: e.target.value })}
              className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50/50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-sand-700 block mb-1">
              Temperament Badges (Comma separated)
            </label>
            <input
              type="text"
              placeholder="e.g. Gentle, Ball Obsessed, Water Enthusiast"
              value={formData.temperamentStr}
              onChange={(e) => setFormData({ ...formData, temperamentStr: e.target.value })}
              className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-sand-200 bg-sand-50/50 focus:bg-white focus:border-forest-600 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Insurance Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3 bg-sand-50 rounded-2xl border border-sand-200">
          <div>
            <label className="text-[11px] font-bold text-sand-700 block mb-1">Insurance Provider</label>
            <input
              type="text"
              placeholder="e.g. HealthyPaws, Trupanion, Lemonade"
              value={formData.insuranceProvider}
              onChange={(e) => setFormData({ ...formData, insuranceProvider: e.target.value })}
              className="w-full px-3 py-1.5 text-xs font-semibold rounded-xl border border-sand-200 bg-white focus:border-forest-600 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-sand-700 block mb-1">Policy Number</label>
            <input
              type="text"
              placeholder="e.g. HP-849201"
              value={formData.insurancePolicyNumber}
              onChange={(e) => setFormData({ ...formData, insurancePolicyNumber: e.target.value })}
              className="w-full px-3 py-1.5 text-xs font-semibold rounded-xl border border-sand-200 bg-white focus:border-forest-600 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-sand-200 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              if (window.confirm(`Are you sure you want to remove ${activePet?.name}?`)) {
                deletePet(activePet.id);
                setIsEditPetModalOpen(false);
              }
            }}
            className="text-xs font-bold text-rose-600 hover:text-rose-800 hover:bg-rose-50 px-3 py-2 rounded-xl transition-colors cursor-pointer"
          >
            Delete Companion Record
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsEditPetModalOpen(false)}
              className="px-4 py-2 text-xs font-bold text-sand-600 hover:bg-sand-100 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-forest-600 hover:bg-forest-700 rounded-xl shadow-warm-xs transition-colors cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </div>
      </form>
    </Modal>
  );
};

