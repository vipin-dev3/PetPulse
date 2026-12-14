import React, { useState } from 'react';
import { usePetContext } from '../../context/PetContext';
import {
  FileText,
  Plus,
  Printer,
  Search,
  Pill,
  Stethoscope,
  FlaskConical,
  Paperclip,
} from 'lucide-react';
import { Badge } from '../common/Badge';
import { AddRecordModal } from './AddRecordModal';
import { PrintablePassportModal } from './PrintablePassportModal';

export const MedicalRecordsLog = () => {
  const { activePet, medicalRecords } = usePetContext();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filterKeyword, setFilterKeyword] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  const categories = ['All', 'Vet Visit', 'Prescription', 'Lab Results', 'Surgery'];

  const filteredRecords = medicalRecords.filter((rec) => {
    const matchesCategory = selectedCategory === 'All' || rec.category === selectedCategory;
    const matchesSearch =
      rec.title.toLowerCase().includes(filterKeyword.toLowerCase()) ||
      rec.diagnosis.toLowerCase().includes(filterKeyword.toLowerCase()) ||
      rec.doctor.toLowerCase().includes(filterKeyword.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white rounded-3xl border border-sand-200 p-6 sm:p-8 shadow-warm-xs">
      {/* Header and Action Tools */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-sand-100">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-forest-50 text-forest-700 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-sand-900">Clinical Encounters & Medical Log</h2>
              <p className="text-xs text-sand-500">
                Official diagnostic logs, prescriptions, and lab panels for {activePet?.name}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Printable Handover PDF Export Button */}
          <button
            onClick={() => setIsPrintModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-sand-100 hover:bg-sand-200 text-sand-800 text-xs font-bold rounded-2xl transition-colors cursor-pointer border border-sand-200"
          >
            <Printer className="w-3.5 h-3.5 text-sand-600" />
            <span>Print / Export PDF</span>
          </button>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-forest-600 hover:bg-forest-700 text-white text-xs font-bold rounded-2xl shadow-warm-xs transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Record</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-5 pb-4">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-sand-900 text-white shadow-2xs'
                  : 'bg-sand-100 text-sand-600 hover:bg-sand-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-sand-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search diagnosis or doctor..."
            value={filterKeyword}
            onChange={(e) => setFilterKeyword(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-sand-50 border border-sand-200 text-xs rounded-xl focus:outline-hidden focus:border-forest-600 font-medium"
          />
        </div>
      </div>

      {/* Records Cards List */}
      <div className="space-y-4 pt-2">
        {filteredRecords.length === 0 ? (
          <div className="text-center py-12 px-4 rounded-2xl bg-sand-50 border border-dashed border-sand-200">
            <FileText className="w-8 h-8 text-sand-300 mx-auto mb-2" />
            <p className="text-xs font-bold text-sand-700">No medical encounter records found.</p>
            <p className="text-[11px] text-sand-400 mt-1">Try switching category or log a new checkup</p>
          </div>
        ) : (
          filteredRecords.map((rec) => (
            <div
              key={rec.id}
              className="p-5 rounded-2xl border border-sand-200/80 bg-sand-50/50 hover:bg-white hover:shadow-warm-xs transition-all"
            >
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 rounded-xl bg-white border border-sand-200 text-forest-700 shadow-2xs">
                    {rec.category === 'Prescription' ? (
                      <Pill className="w-4 h-4 text-honey-600" />
                    ) : rec.category === 'Lab Results' ? (
                      <FlaskConical className="w-4 h-4 text-sky-600" />
                    ) : (
                      <Stethoscope className="w-4 h-4 text-forest-700" />
                    )}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-sand-900">{rec.title}</h3>
                    <p className="text-[11px] text-sand-400 flex items-center gap-2 mt-0.5">
                      <span>{rec.date}</span>
                      <span>•</span>
                      <span>{rec.doctor} ({rec.clinic})</span>
                    </p>
                  </div>
                </div>

                <Badge variant={rec.category === 'Prescription' ? 'honey' : 'forest'} size="sm">
                  {rec.category}
                </Badge>
              </div>

              {/* Diagnosis box */}
              <div className="p-3 rounded-xl bg-white border border-sand-100 mb-3 text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sand-400 block mb-0.5">
                  Clinical Assessment & Diagnosis
                </span>
                <p className="text-sand-800 font-medium leading-relaxed">{rec.diagnosis}</p>
              </div>

              {/* Vitals snapshot */}
              {rec.vitals && (
                <div className="flex flex-wrap items-center gap-3 p-2.5 rounded-xl bg-sand-100/60 border border-sand-200/60 mb-3 text-[11px]">
                  <span className="font-bold text-sand-500 uppercase tracking-wider text-[10px]">Vitals:</span>
                  <span className="text-sand-700">Temp: <strong className="text-sand-900">{rec.vitals.temp}</strong></span>
                  <span>•</span>
                  <span className="text-sand-700">HR: <strong className="text-sand-900">{rec.vitals.heartRate}</strong></span>
                  <span>•</span>
                  <span className="text-sand-700">Weight: <strong className="text-sand-900">{rec.vitals.weight}</strong></span>
                </div>
              )}

              {/* Prescriptions */}
              {rec.prescriptions && rec.prescriptions.length > 0 && (
                <div className="space-y-1.5 mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sand-400 block">
                    Prescribed Medications:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {rec.prescriptions.map((rx, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-honey-50/70 border border-honey-200/80 text-xs"
                      >
                        <p className="font-bold text-sand-900 flex items-center gap-1.5">
                          <Pill className="w-3.5 h-3.5 text-honey-600" />
                          <span>{rx.name}</span>
                        </p>
                        <p className="text-[11px] text-sand-600 mt-0.5">
                          {rx.dosage} • {rx.frequency} ({rx.duration})
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Doctor's Notes & Attachment */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs pt-2 border-t border-sand-100 text-sand-500">
                <p className="italic text-[11px]">{rec.notes ? `"${rec.notes}"` : ''}</p>
                {rec.fileAttachmentName && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest-700 bg-white px-2.5 py-1 rounded-lg border border-sand-200 shadow-2xs">
                    <Paperclip className="w-3 h-3" />
                    <span>{rec.fileAttachmentName}</span>
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <AddRecordModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
      <PrintablePassportModal isOpen={isPrintModalOpen} onClose={() => setIsPrintModalOpen(false)} />
    </div>
  );
};
