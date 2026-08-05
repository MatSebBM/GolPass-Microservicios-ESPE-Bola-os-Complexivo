import React from 'react';
import { usePurchase } from '../../context/PurchaseContext';

export default function TimerBanner() {
  const { timerActive, timerSeconds } = usePurchase();
  
  if (!timerActive) return null;

  const mm = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
  const ss = String(timerSeconds % 60).padStart(2, '0');
  const isDanger = timerSeconds < 60;

  return (
    <div className={`mb-4 p-3 border-round-2xl shadow-3 flex align-items-center justify-content-between gap-3 ${isDanger ? 'bg-red-50 border-1 border-red-200' : 'bg-primary-reverse border-1 border-primary'}`}>
      <div className="flex align-items-center gap-3">
        <div className={`w-3rem h-3rem border-circle flex align-items-center justify-content-center shadow-1 ${isDanger ? 'bg-red-100 text-red-500' : 'bg-primary text-white'}`}>
          <i className="pi pi-clock text-xl"></i>
        </div>
        <div>
          <p className={`m-0 font-bold ${isDanger ? 'text-red-600' : 'text-primary'}`}>Reserva en curso</p>
          <p className="m-0 text-sm text-color-secondary">Completa la selección y el pago antes de que el tiempo expire</p>
        </div>
      </div>
      <div className={`px-4 py-2 border-round-xl text-2xl font-bold shadow-1 ${isDanger ? 'bg-red-500 text-white' : 'bg-white text-primary border-1 border-primary'}`}>
        {mm}:{ss}
      </div>
    </div>
  );
}
