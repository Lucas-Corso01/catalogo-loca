import { CONFIG, whatsappLink } from '../data/config';
import { IMAGEM_HERO } from '../data/equipamentos';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Hero = () => (
  <section id="inicio" data-testid="hero-section" className="relative bg-slate-900 overflow-hidden">
    <img
      src={IMAGEM_HERO}
      alt=""
      aria-hidden="true"
      className="absolute inset-0 h-full w-full object-cover opacity-40"
      style={{ objectPosition: 'center 68%' }}
    />
    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/40" />

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 md:pt-40 md:pb-28">
      <p
        data-testid="hero-eyebrow"
        className="inline-flex items-center gap-2 rounded-full border border-[#FFC107]/40 bg-[#FFC107]/10 px-4 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FFC107]"
      >
        Locação de máquinas e equipamentos · {CONFIG.regiao}
      </p>
      <h1
        data-testid="hero-title"
        className="mt-6 max-w-3xl font-heading text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-white"
      >
        Equipamentos para sua obra,{' '}
        <span className="text-[#FFC107]">do jeito que você precisa</span>
      </h1>
      <p
        data-testid="hero-subtitle"
        className="mt-5 max-w-xl text-base sm:text-lg text-slate-300 leading-relaxed"
      >
        Equipamento revisado e pronto para trabalhar. Orçamento rápido pelo
        WhatsApp, sem compromisso.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <a
          href="#catalogo"
          data-testid="hero-ver-catalogo-btn"
          className="inline-flex items-center justify-center rounded-lg bg-[#FFC107] px-7 py-3.5 text-base font-bold text-slate-900 shadow-lg shadow-[#FFC107]/20 hover:bg-[#E6AC00] transition-colors duration-200"
        >
          Ver catálogo
        </a>
        <a
          href={whatsappLink(CONFIG.whatsappMsgGeral)}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="hero-whatsapp-btn"
          aria-label="Falar no WhatsApp"
          className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/30 px-7 py-3.5 text-base font-bold text-white hover:bg-white/10 transition-colors duration-200"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Falar no WhatsApp
        </a>
      </div>
    </div>
  </section>
);
