import { CONFIG, whatsappLink } from '../data/config';
import { IMAGEM_SOBRE } from '../data/equipamentos';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Sobre = () => (
  <section id="sobre" data-testid="sobre-section" className="bg-white py-16 md:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="overflow-hidden rounded-2xl shadow-lg">
          <img
            src={IMAGEM_SOBRE}
            alt="Frota de equipamentos LOCA"
            loading="lazy"
            className="h-72 w-full object-cover sm:h-96"
            data-testid="sobre-imagem"
          />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-900">
            Quem somos
          </p>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Sobre a LOCA
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed" data-testid="sobre-texto">
            {CONFIG.sobre}
          </p>
          <a
            href={whatsappLink(CONFIG.whatsappMsgGeral)}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="sobre-whatsapp-btn"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#FFC107] px-6 py-3 text-sm font-bold text-slate-900 shadow-sm hover:bg-[#E6AC00] transition-colors duration-200"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Falar com a LOCA
          </a>
        </div>
      </div>
    </div>
  </section>
);
