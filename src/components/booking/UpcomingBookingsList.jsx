import React, { useState } from 'react';
import { usePetContext } from '../../context/PetContext';
import {
  Calendar,
  Clock,
  MapPin,
  Plus,
} from 'lucide-react';
import { Badge } from '../common/Badge';
import { formatINR } from '../../utils/formatCurrency';

export const UpcomingBookingsList = ({ onBookNew }) => {
  const { appointments, cancelAppointment } = usePetContext();
  const [filterStatus, setFilterStatus] = useState('All');

  const filtered = appointments.filter((a) => {
    if (filterStatus === 'All') return true;
    return a.status === filterStatus;
  });

  return (
    <div className="bg-white rounded-3xl border border-sand-200 p-6 sm:p-8 shadow-warm-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-sand-100">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-sand-900">Upcoming & Confirmed Bookings</h3>
          <p className="text-xs text-sand-500">Live booking ledger saved in LocalStorage</p>
        </div>

        <div className="flex items-center gap-2">
          {/* Status filter */}
          <div className="flex bg-sand-100 p-1 rounded-2xl">
            {['All', 'Confirmed', 'Pending', 'Cancelled'].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1 text-xs font-bold rounded-xl transition-colors cursor-pointer ${
                  filterStatus === st ? 'bg-white text-sand-900 shadow-2xs' : 'text-sand-500 hover:text-sand-800'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <button
            onClick={onBookNew}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-forest-600 hover:bg-forest-700 text-white text-xs font-bold rounded-2xl shadow-warm-xs transition-colors cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Booking</span>
          </button>
        </div>
      </div>

      <div className="pt-6 space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12 px-4 rounded-2xl bg-sand-50 border border-dashed border-sand-200">
            <Calendar className="w-8 h-8 text-sand-300 mx-auto mb-2" />
            <p className="text-xs font-bold text-sand-700">No appointments matching this filter.</p>
            <button
              onClick={onBookNew}
              className="mt-3 px-4 py-2 bg-forest-600 hover:bg-forest-700 text-white text-xs font-bold rounded-xl shadow-warm-xs transition-colors cursor-pointer"
            >
              Book New Appointment
            </button>
          </div>
        ) : (
          filtered.map((appt) => {
            return (
              <div
                key={appt.id}
                className="p-5 rounded-2xl border border-sand-200/80 bg-sand-50/50 hover:bg-white hover:shadow-warm-xs transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  {/* Date badge */}
                  <div className="w-14 h-14 rounded-2xl bg-forest-50 border border-forest-100 flex flex-col items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold uppercase text-forest-700 tracking-wider">
                      {new Date(appt.date).toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                    <span className="text-lg font-black text-forest-950 leading-tight">
                      {new Date(appt.date).getDate() || '18'}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-bold text-sand-900">{appt.service}</h4>
                      <Badge
                        variant={
                          appt.status === 'Confirmed'
                            ? 'forest'
                            : appt.status === 'Cancelled'
                            ? 'rose'
                            : 'honey'
                        }
                        size="sm"
                      >
                        {appt.status}
                      </Badge>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sand-200/80 text-sand-800">
                        {appt.petName}
                      </span>
                    </div>

                    <p className="text-xs text-sand-600 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-sand-400" />
                      <span>{appt.time}</span>
                      <span>•</span>
                      <span>{appt.provider}</span>
                    </p>

                    <p className="text-[11px] text-sand-400 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-sand-400" />
                      <span>{appt.clinic}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-sand-100">
                  <span className="text-sm font-black text-sand-900">{formatINR(appt.cost)}</span>

                  {appt.status !== 'Cancelled' && (
                    <button
                      onClick={() => cancelAppointment(appt.id)}
                      className="text-xs font-semibold text-sand-400 hover:text-rose-600 hover:bg-rose-50 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
