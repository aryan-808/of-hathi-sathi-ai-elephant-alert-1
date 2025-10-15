"use client"

import DashboardNav from '@/components/DashboardNav';
import DashboardHome from '@/components/DashboardHome';

export default function Home() {
  return (
    <>
      <DashboardNav />
      <main className="md:ml-64 pt-20 md:pt-0 p-8">
        <DashboardHome />
      </main>
    </>
  );
}
