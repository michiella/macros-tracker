import type { ReactNode } from 'react';
import { Header, type View } from './Header.tsx';

interface LayoutProps {
  currentView: View;
  onNavigate: (view: View) => void;
  children: ReactNode;
}

export function Layout({ currentView, onNavigate, children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header currentView={currentView} onNavigate={onNavigate} />
      <main className="max-w-7xl mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  );
}
