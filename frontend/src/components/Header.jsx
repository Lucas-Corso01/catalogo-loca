import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONFIG, whatsappLink } from '../data/config';
import { WhatsAppIcon } from './WhatsAppIcon';

const BASE = process.env.PUBLIC_URL || '';

const LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#contato', label: 'Contato' },
];

export const Header = () => {
  const [aberto, setAberto] = useState(false);

  return (
    <header
      data-testid="header"
      className="fixed top-0 inset-x-0 z-40 bg-[#FFC107] border-b border-[#E0A800] shadow-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#inicio" className="flex items-center gap-3" data-testid="header-logo-link">
            <img
              src={`${BASE}/assets/logo.png`}
              alt="LOCA Equipamentos"
              className="h-14 w-14 rounded-xl object-cover shadow-lg ring-2 ring-slate-900/20"
            />
            <span className="font-heading font-extrabold text-xl leading-tight text-slate-900">
              LOCA <span className="text-blue-900">Equipamentos</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7" data-testid="header-nav">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')}`}
                className="text-sm font-bold text-slate-800 hover:text-slate-950 transition-colors duration-200"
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
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-slate-800 transition-colors duration-200"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#FFC107]" />
              WhatsApp
            </a>
            <button
              type="button"
              data-testid="header-menu-toggle"
              aria-label="Abrir menu"
              onClick={() => setAberto((v) => !v)}
              className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-900 hover:bg-[#E0A800] transition-colors duration-200"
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
