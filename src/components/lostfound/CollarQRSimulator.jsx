import React, { useState } from 'react';
import { usePetContext } from '../../context/PetContext';
import {
  QrCode,
  PhoneCall,
  MessageSquare,
  AlertTriangle,
  CheckCircle2,
  Navigation,
} from 'lucide-react';

export const CollarQRSimulator = () => {
  const { activePet, showToast } = usePetContext();
  const [hasSharedLocation, setHasSharedLocation] = useState(false);
  const [isSendingPing, setIsSendingPing] = useState(false);

  const handleSimulateGPS = () => {
    setIsSendingPing(true);
    setTimeout(() => {
      setIsSendingPing(false);
      setHasSharedLocation(true);
      showToast(`📍 Instant GPS ping dispatched to ${activePet?.owner?.name}!`);
    }, 1200);
  };

  if (!activePet) return null;

  return (
    <div className="space-y-6">
      {/* Intro Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-sand-100/90 border border-sand-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-bold mb-2">
              <QrCode className="w-3.5 h-3.5 text-forest-700" />
              <span>Smart Collar Tag Ecosystem</span>
            </div>
            <h2 className="text-2xl font-black text-sand-900 tracking-tight">
              Lost & Found Rescue Portal Simulator
            </h2>
            <p className="text-xs sm:text-sm text-sand-600 max-w-xl mt-1">
              Simulate what a rescuer or Good Samaritan sees upon scanning {activePet.name}'s collar tag in the field without any special app required.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="text-xs font-mono font-bold px-3 py-1.5 rounded-2xl bg-white text-sand-800 border border-sand-200 shadow-warm-xs">
              Tag ID: {activePet.qrCodeId}
            </span>
          </div>
        </div>
      </div>

      {/* Two Column Grid: Physical Tag View (Left) & Mobile Scanner Stranger Screen (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Physical Collar Tag & QR Specs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-sand-200 p-6 shadow-warm-xs">
            <h3 className="text-sm font-bold text-sand-900 mb-1">Physical Smart Collar Tag</h3>
            <p className="text-xs text-sand-400 mb-6">Laser-engraved anodized collar attachment</p>

            {/* Tag Simulation Badge */}
            <div className="relative mx-auto w-64 h-64 rounded-full bg-gradient-to-tr from-forest-950 via-forest-900 to-forest-800 p-3 shadow-warm-xl flex flex-col items-center justify-center text-white border-4 border-honey-400">
              <div className="w-3 h-3 rounded-full bg-forest-950 border border-honey-400 mb-2" />
              <div className="w-28 h-28 bg-white rounded-2xl p-2.5 shadow-inner flex items-center justify-center">
                <QrCode className="w-full h-full text-forest-950" />
              </div>
              <span className="text-xs font-black tracking-wider uppercase mt-3 text-honey-300">
                {activePet.name.toUpperCase()}
              </span>
              <span className="text-[10px] font-mono text-forest-200 mt-0.5">
                SCAN IF LOST
              </span>
              <span className="text-[9px] text-forest-300 mt-1 font-semibold">
                {activePet.owner?.phone}
              </span>
            </div>

            <div className="mt-8 pt-6 border-t border-sand-100 space-y-3 text-xs text-sand-600">
              <div className="flex items-center justify-between">
                <span className="text-sand-400">Microchip ISO 11784:</span>
                <span className="font-mono font-bold text-sand-800">{activePet.microchipId}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sand-400">Collar Color:</span>
                <span className="font-semibold text-sand-800">{activePet.collarColor || 'Forest Pine'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sand-400">Registered Guardian:</span>
                <span className="font-semibold text-sand-800">{activePet.owner?.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sand-400">Rabies Tag ID:</span>
                <span className="font-mono font-semibold text-sand-800">{activePet.rabiesTagNumber || 'TAG-2025'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Stranger's Mobile Phone Live View Simulator */}
        <div className="lg:col-span-7">
          <div className="bg-sand-900 rounded-[2.5rem] p-4 sm:p-5 shadow-warm-xl border-4 border-sand-700 max-w-md mx-auto">
            {/* Phone Notch */}
            <div className="w-32 h-4.5 bg-sand-800 rounded-full mx-auto mb-3 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-sand-900 mr-2" />
              <div className="w-8 h-1 rounded-full bg-sand-700" />
            </div>

            {/* Mobile Web Browser View */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-inner text-sand-900 min-h-[580px] flex flex-col justify-between">
              
              {/* Emergency Alert Banner */}
              <div className="bg-rose-600 text-white p-4 text-center">
                <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider mb-1">
                  <AlertTriangle className="w-4 h-4 animate-bounce" />
                  <span>LOST PET RECOVERY ALERT</span>
                </div>
                <h3 className="text-lg font-black leading-tight">
                  Help Me Get Home!
                </h3>
                <p className="text-[11px] text-rose-100 mt-0.5">
                  I am a friendly family companion. Please contact my guardian immediately.
                </p>
              </div>

              {/* Patient Profile Content */}
              <div className="p-5 space-y-4 flex-1">
                <div className="flex items-center gap-3.5">
                  <img
                    src={activePet.photo}
                    alt={activePet.name}
                    className="w-16 h-16 rounded-2xl object-cover ring-2 ring-forest-500 shadow-md shrink-0"
                  />
                  <div>
                    <h4 className="text-xl font-black text-sand-900 tracking-tight">
                      {activePet.name}
                    </h4>
                    <p className="text-xs font-bold text-forest-700">{activePet.breed}</p>
                    <p className="text-[11px] text-sand-500">{activePet.age} • Microchipped</p>
                  </div>
                </div>

                {/* Direct Action Buttons for rescuer */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <a
                    href={`tel:${activePet.owner?.phone}`}
                    className="flex items-center justify-center gap-2 p-3 bg-forest-600 hover:bg-forest-700 text-white rounded-2xl text-xs font-black shadow-warm-xs transition-colors text-center"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call Guardian</span>
                  </a>
                  <a
                    href={`sms:${activePet.owner?.phone}`}
                    className="flex items-center justify-center gap-2 p-3 bg-sand-100 hover:bg-sand-200 text-sand-800 rounded-2xl text-xs font-black transition-colors text-center"
                  >
                    <MessageSquare className="w-4 h-4 text-forest-700" />
                    <span>Send SMS</span>
                  </a>
                </div>

                {/* GPS Location Ping Button */}
                <button
                  type="button"
                  onClick={handleSimulateGPS}
                  disabled={isSendingPing || hasSharedLocation}
                  className={`w-full py-3 px-4 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    hasSharedLocation
                      ? 'bg-forest-50 text-forest-800 border border-forest-200'
                      : 'bg-honey-500 hover:bg-honey-600 text-white shadow-warm-xs'
                  }`}
                >
                  {isSendingPing ? (
                    <span>Acquiring GPS Satellite Signal...</span>
                  ) : hasSharedLocation ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-forest-600" />
                      <span>GPS Coordinates Sent to {activePet.owner?.name}</span>
                    </>
                  ) : (
                    <>
                      <Navigation className="w-4 h-4" />
                      <span>Send My Current GPS Location to Owner</span>
                    </>
                  )}
                </button>

                {/* Important Medical / Behavioral Instructions */}
                <div className="p-3 bg-sand-50 rounded-2xl border border-sand-200 text-xs space-y-1.5">
                  <span className="font-bold text-sand-800 uppercase text-[10px] tracking-wider block">
                    Critical Medical & Care Notes:
                  </span>
                  <p className="text-sand-700">
                    <strong>Allergies:</strong> {(activePet.allergies || ['None']).join(', ')}
                  </p>
                  <p className="text-sand-700">
                    <strong>Diet:</strong> {activePet.diet || 'Standard kibble'}
                  </p>
                  <p className="text-sand-700">
                    <strong>Home Address:</strong> {activePet.owner?.address}
                  </p>
                </div>
              </div>

              {/* Bottom Rescuer Footer */}
              <div className="p-3 bg-sand-50 border-t border-sand-100 text-center text-[10px] text-sand-400">
                <span>Verified PetPulse Smart Collar Tag Protocol</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
