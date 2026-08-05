import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import { usePurchase } from '../../context/PurchaseContext';

export default function ClientLayout() {
  const { timerActive, timerSeconds, selectedSeats, selectedZone, selectedMatch } = usePurchase();
  const mm = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
  const ss = String(timerSeconds % 60).padStart(2, '0');

  return (
    <div className="min-h-screen flex flex-column surface-ground">
      <Navbar />

      <main className="flex-1 w-full mx-auto p-4 max-w-7xl">
        <Outlet />
      </main>
    </div>
  );
}
