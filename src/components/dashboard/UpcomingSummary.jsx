import React from 'react';
import { usePetContext } from '../../context/PetContext';
import { Calendar, Plus, Clock, MapPin, XCircle, ArrowUpRight } from 'lucide-react';

export const UpcomingSummary = () => {
  const { petAppointments, cancelAppointment, setActiveTab, activePet } = usePetContext();

  return (
    <div className="bg-white rounded-3xl border border-sand-200 p-6 shadow-warm-xs">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-sand-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-honey-50 text-honey-700 flex items-center justify-center">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-sand-900">Upcoming Care Encounters</h3>
            <p className="text-[11px] text-sand-400">Scheduled veterinary & wellness visits</p>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('booking')}
          className="flex items-center gap-1 text-xs font-bold text-forest-700 hover:text-forest-800 hover:bg-forest-50 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Book Visit</span>
        </button>
      </div>

      {petAppointments.length === 0 ? (
        <div className="text-center py-8 px-4 rounded-2xl bg-sand-50/80 border border-dashed border-sand-200">
          <p className="text-xs font-semibold text-sand-700">No appointments scheduled for {activePet?.name}</p>
          <p className="text-[11px] text-sand-400 mt-1">Book your companion's annual checkup, vaccine booster, or spa</p>
          <button
            onClick={() => setActiveTab('booking')}
            className="mt-3 px-4 py-2 bg-forest-600 hover:bg-forest-700 text-white text-xs font-bold rounded-xl shadow-warm-xs transition-all cursor-pointer"
          >
            Launch Booking Wizard
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {petAppointments.slice(0, 3).map((appt) => (
            <div
              key={appt.id}
              className="p-4 rounded-2xl border border-sand-200/80 bg-sand-50/40 hover:bg-sand-50 transition-all flex items-start justify-between gap-3"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-xs font-bold text-sand-900 truncate">{appt.service}</h4>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.2 rounded-full ${
                      appt.status === 'Confirmed'
                        ? 'bg-forest-50 text-forest-800 border border-forest-200'
                        : 'bg-honey-50 text-honey-800 border border-honey-200'
                    }`}
                  >
                    {appt.status}
                  </span>
                </div>
                <p className="text-[11px] text-sand-600 flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-sand-400 shrink-0" />
                  <span>{appt.date} at {appt.time}</span>
                  <span>•</span>
                  <span className="truncate">{appt.provider}</span>
                </p>
                <p className="text-[11px] text-sand-400 mt-1 flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span className="truncate">{appt.clinic}</span>
                </p>
              </div>

              {appt.status !== 'Cancelled' && (
                <button
                  onClick={() => cancelAppointment(appt.id)}
                  className="text-[11px] font-semibold text-sand-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors"
                  title="Cancel Appointment"
                >
                  <XCircle className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}

          {petAppointments.length > 3 && (
            <button
              onClick={() => setActiveTab('booking')}
              className="w-full text-center py-2 text-xs font-bold text-forest-700 hover:underline flex items-center justify-center gap-1 cursor-pointer"
            >
              <span>View all {petAppointments.length} bookings</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
