import React from 'react';
import { Outlet } from 'react-router-dom';
import { Topbar } from './Topbar';

export const AppLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Topbar />
      <main className="flex-1 pb-12">
        <Outlet />
      </main>
      <footer className="border-t border-line/70 bg-surface/80 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
          <span>© {new Date().getFullYear()} CampusFlow. All rights reserved.</span>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-canvas border border-line/80 text-ink/80">
            <span className="h-1.5 w-1.5 rounded-pill bg-primary" />
            <span>
              Made by <strong className="font-semibold text-ink">Shyam Kachhadiya</strong>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppLayout;
