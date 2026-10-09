import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONFIG, whatsappLink } from '../data/config';
import { WhatsAppIcon } from './WhatsAppIcon';

const LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
];

export const Header = () => {
  const [aberto, setAberto] = useState(false);

  return (
    <header
      data-testid="header"
      className="fixed top-0 inset-x-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#inicio" className="flex items-center gap-3" data-testid="header-logo-link">
            <img
              src="/assets/logo.png"
              alt="LOCA Equipamentos"
              className="h-10 w-10 rounded-lg object-cover shadow-sm"
            />
            <span className="font-heading font-extrabold text-lg leading-tight text-slate-900">
              LOCA <span className="text-blue-900">Equipamentos</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7" data-testid="header-nav">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')}`}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink(CONFIG.whatsappMsgGeral)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="header-whatsapp-btn"
              aria-label="Falar no WhatsApp"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#FFC107] px-4 py-2 text-sm font-bold text-slate-900 shadow-sm hover:bg-[#E6AC00] transition-colors duration-200"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <button
              type="button"
              data-testid="header-menu-toggle"
              aria-label="Abrir menu"
              onClick={() => setAberto((v) => !v)}
              className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 transition-colors duration-200"
            >
              {aberto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {aberto && (
        <div className="md:hidden border-t border-slate-200 bg-white" data-testid="header-mobile-menu">
          <nav className="px-4 py-3 flex flex-col gap-1">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`mobile-nav-link-${l.label.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')}`}
                onClick={() => setAberto(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {l.label}
              </a>
            ))}
            <a
              href={whatsappLink(CONFIG.whatsappMsgGeral)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="mobile-whatsapp-btn"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#FFC107] px-4 py-2.5 text-sm font-bold text-slate-900"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar no WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
