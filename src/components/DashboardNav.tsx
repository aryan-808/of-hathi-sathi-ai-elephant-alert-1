"use client"

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Activity, Bell, BarChart3, Radio, Menu, Map } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import ThemeToggle from '@/components/ThemeToggle';

export default function DashboardNav() {
  const pathname = usePathname();
  
  const navItems = [
    { href: '/', label: 'Dashboard', icon: Activity },
    { href: '/analytics', label: 'Analytics', icon: BarChart3 },
    { href: '/alerts', label: 'Alerts', icon: Bell },
    { href: '/live-maps', label: 'Live Maps', icon: Map },
    { href: '/sensors', label: 'Sensors', icon: Radio },
  ];

  const NavLinks = () => (
    <>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            }`}
          >
            <Icon className="h-5 w-5" />
            <span className="font-medium">{item.label}</span>
          </Link>
        );
      })}
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-screen w-64 border-r bg-card flex-col">
        <div className="p-8 border-b">
          <div className="flex items-center gap-3">
            <Image 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/Screenshot-2025-10-12-233856-1760292679016.png"
              alt="Hathi Sathi Logo"
              width={48}
              height={48}
              className="object-contain"
            />
            <div>
              <h1 className="text-xl font-bold">Hathi Sathi</h1>
              <p className="text-xs text-muted-foreground">Elephant Guardian</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-6 space-y-3">
          <NavLinks />
        </nav>
        <div className="p-6 border-t">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>
          <div className="text-xs text-muted-foreground">
            <div className="flex items-center gap-2 mb-1">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span>System Online</span>
            </div>
            <p>ML Models Active</p>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-20 border-b bg-card flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-2">
          <Image 
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/Screenshot-2025-10-12-233856-1760292679016.png"
            alt="Hathi Sathi Logo"
            width={32}
            height={32}
            className="object-contain"
          />
          <div>
            <h1 className="text-lg font-bold">Hathi Sathi</h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex items-center gap-3 mb-8">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/Screenshot-2025-10-12-233856-1760292679016.png"
                  alt="Hathi Sathi Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
                <div>
                  <h1 className="text-lg font-bold">Hathi Sathi</h1>
                  <p className="text-xs text-muted-foreground">Elephant Guardian</p>
                </div>
              </div>
              <nav className="space-y-2">
                <NavLinks />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  );
}