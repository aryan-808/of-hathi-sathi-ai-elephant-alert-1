"use client"

import DashboardNav from '@/components/DashboardNav';

export default function AnalyticsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <DashboardNav />
      <main className="md:ml-64 pt-16 md:pt-0 p-6">
        {children}
      </main>
    </>
  );
}