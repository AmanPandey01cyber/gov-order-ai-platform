import React from "react";
import Link from "next/link";
import { ShieldCheck, Mail, Phone, ExternalLink } from "lucide-react";

export const PublicFooter: React.FC = () => {
  return (
    <footer className="bg-gov-navy-950 text-slate-300 pt-12 pb-8 border-t border-gov-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded bg-gov-navy-800 flex items-center justify-center text-white text-base">
                🏛️
              </div>
              <span className="text-lg font-bold font-heading text-white">GOV-ORDER AI</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              National centralized infrastructure for managing, translating, reviewing, and publishing official government orders across 8 Indian languages with SHA-256 integrity verification.
            </p>
            <div className="flex items-center space-x-2 text-xs text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Official Government Digital Architecture</span>
            </div>
          </div>

          {/* Col 2: Citizen Portals */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-heading">
              Citizen Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/orders" className="hover:text-white transition">Search Gazette Orders</Link></li>
              <li><Link href="/verify" className="hover:text-white transition">Verify Document QR & Hash</Link></li>
              <li><Link href="/assistant" className="hover:text-white transition">AI Government Assistant</Link></li>
              <li><Link href="/departments" className="hover:text-white transition">Department Directory</Link></li>
              <li><Link href="/notifications" className="hover:text-white transition">Public Notifications</Link></li>
              <li><Link href="/citizen/dashboard" className="hover:text-white transition">My Citizen Dashboard</Link></li>
            </ul>
          </div>

          {/* Col 3: Department & Administration */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-heading">
              Official Administration
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/login" className="hover:text-white transition">Officer Sign In</Link></li>
              <li><Link href="/officer/upload" className="hover:text-white transition">Upload Government Order</Link></li>
              <li><Link href="/translator/dashboard" className="hover:text-white transition">Certified Translation Bureau</Link></li>
              <li><Link href="/department-admin/dashboard" className="hover:text-white transition">Department Administration</Link></li>
              <li><Link href="/admin/dashboard" className="hover:text-white transition">Super Admin Central</Link></li>
              <li><Link href="/how-it-works" className="hover:text-white transition">Security & Verification Model</Link></li>
            </ul>
          </div>

          {/* Col 4: Legal & Helpdesk */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-heading">
              Information & Support
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/about" className="hover:text-white transition">About the Platform</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">Central Grievance & Helpdesk</Link></li>
              <li><Link href="/faq" className="hover:text-white transition">Frequently Asked Questions</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition">Data Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition">Terms & Legal Disclaimers</Link></li>
            </ul>
            <div className="mt-4 pt-4 border-t border-gov-navy-900 text-xs text-slate-400 space-y-1">
              <p className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-gov-saffron" /> helpdesk@govorder.gov.in</p>
              <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-emerald-400" /> 1800-11-2026 (Toll-Free)</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-gov-navy-900 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>© 2026 GOV-ORDER AI. National Digital Order Publishing Platform. All Rights Reserved.</p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <span>Designed for Final-Year B.Tech CSE Major Project</span>
            <span>•</span>
            <span>Production Grade Microservices</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
