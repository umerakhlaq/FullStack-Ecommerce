import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Toaster } from 'react-hot-toast';

export function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen font-body bg-[var(--color-neutral-50)] text-[var(--color-neutral-900)]">
      <Toaster position="bottom-right" reverseOrder={false} />
      <Header />
      <main className="flex-1 w-full pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
