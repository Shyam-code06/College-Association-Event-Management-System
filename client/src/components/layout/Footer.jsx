import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-ink text-surface py-16 border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-surface/10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-9 w-9 rounded-md bg-primary flex items-center justify-center text-surface shadow-xs">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-surface">
                CampusFlow
              </span>
            </div>
            <p className="text-sm text-canvas-2/70 max-w-sm leading-relaxed mb-4">
              The modern, all-in-one operating platform for collegiate clubs, student councils, and campus communities.
            </p>
            <div className="text-xs text-canvas-2/50">
              Transactions processed in INR (₹). Built for modern campus associations.
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-canvas-2/90 mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm text-canvas-2/70">
              <li>
                <Link to="/events" className="hover:text-surface transition-colors">
                  Campus Events
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-surface transition-colors">
                  Join Association
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-surface transition-colors">
                  Member Portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-canvas-2/90 mb-4">
              Modules
            </h4>
            <ul className="space-y-2.5 text-sm text-canvas-2/70">
              <li>Memberships & Passes</li>
              <li>Ticketing & Gate Scanner</li>
              <li>Merchandise & Inventory</li>
              <li>Finance & Reimbursements</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-canvas-2/90 mb-4">
              Institutions
            </h4>
            <ul className="space-y-2.5 text-sm text-canvas-2/70">
              <li>Skyline Tech University</li>
              <li>National Institute of Design</li>
              <li>Metropolitan Engineering</li>
              <li>College Admin Access</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-canvas-2/60">
          <p>© {new Date().getFullYear()} CampusFlow. All rights reserved.</p>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-surface/5 border border-surface/10 text-canvas-2/85 shadow-xs">
            <span className="h-1.5 w-1.5 rounded-pill bg-primary" />
            <span>
              Made by{' '}
              <span className="font-semibold text-surface tracking-tight">
                Shyam Kachhadiya
              </span>
            </span>
          </div>

          <div className="flex items-center gap-6 text-canvas-2/50">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
