import React from 'react';
import { PawPrint, Heart, PhoneCall } from 'lucide-react';
import { usePetContext } from '../../context/PetContext';

export const Footer = () => {
  const { setActiveTab } = usePetContext();

  return (
    <footer className="mt-20 border-t border-sand-200 bg-white/70 text-sand-500 py-12 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-forest-700 flex items-center justify-center text-white shadow-warm-xs">
                <PawPrint className="w-4 h-4 text-honey-300" />
              </div>
              <span className="font-black text-sand-900 text-base">
                Pet<span className="text-forest-600">Pulse</span>
              </span>
            </div>
            <p className="text-sand-600 leading-relaxed text-xs">
              Modern digital health passport, daily care routines, evidence-based nutrition calculator, and 24/7 emergency trauma hospital locator.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sand-900 mb-3 uppercase tracking-wider text-[11px]">Care Platform</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setActiveTab('dashboard')} className="hover:text-forest-700 cursor-pointer">
                  Dashboard Overview
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('routine')} className="hover:text-forest-700 cursor-pointer">
                  Daily Routine & Feeding Hub
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('passport')} className="hover:text-forest-700 cursor-pointer">
                  Digital Health Passport & Vaccines
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('nutrition')} className="hover:text-forest-700 cursor-pointer">
                  Nutrition, Calorie & Symptom Triage
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sand-900 mb-3 uppercase tracking-wider text-[11px]">Clinical Tools</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setActiveTab('booking')} className="hover:text-forest-700 cursor-pointer">
                  Veterinary Appointment Wizard
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('analytics')} className="hover:text-forest-700 cursor-pointer">
                  Weight Progression & Expense Charts
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('lostfound')} className="hover:text-forest-700 cursor-pointer">
                  Smart Collar Tag QR Portal
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('sos')} className="hover:text-rose-600 font-semibold cursor-pointer">
                  24/7 Verified Emergency ER Hospitals
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sand-900 mb-3 uppercase tracking-wider text-[11px]">Emergency Hotline</h4>
            <p className="text-sand-600 mb-2">Pet Poison & Trauma Triage Line:</p>
            <a
              href="tel:18002221222"
              className="inline-flex items-center gap-2 font-bold text-rose-600 text-sm hover:underline"
            >
              <PhoneCall className="w-4 h-4" />
              +1 (800) 222-1222
            </a>
            <p className="text-[11px] text-sand-400 mt-2">Available 24 hours a day, 365 days a year across North America.</p>
          </div>
        </div>

        <div className="pt-6 border-t border-sand-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-sand-400">
          <p>© {new Date().getFullYear()} PetPulse Companion Platform. All veterinary records stored local-first.</p>
          <div className="flex items-center gap-1.5 text-sand-500">
            <span>Crafted with devotion for companion animals</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          </div>
        </div>
      </div>
    </footer>
  );
};
