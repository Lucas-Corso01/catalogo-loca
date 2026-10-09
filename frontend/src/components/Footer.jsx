import { CONFIG, whatsappLink } from '../data/config';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Footer = () => (
  <footer data-testid="footer" className="bg-slate-900 py-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img
            src="/assets/logo.png"
            alt="LOCA Equipamentos"
            className="h-10 w-10 rounded-lg object-cover"
          />
          <div>
            <p className="font-heading font-extrabold text-white">
              LOCA <span className="text-[#FFC107]">Equipamentos</span>
            </p>
            <p className="text-xs text-slate-400">{CONFIG.regiao}</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-5 text-sm text-slate-300">
          <a href="#inicio" data-testid="footer-link-inicio" className="hover:text-white transition-colors duration-200">Início</a>
          <a href="#catalogo" data-testid="footer-link-catalogo" className="hover:text-white transition-colors duration-200">Catálogo</a>
          <a href="#sobre" data-testid="footer-link-sobre" className="hover:text-white transition-colors duration-200">Sobre</a>
          <a href="#contato" data-testid="footer-link-contato" className="hover:text-white transition-colors duration-200">Contato</a>
          <a
            href={whatsappLink(CONFIG.whatsappMsgGeral)}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="footer-whatsapp-link"
            className="inline-flex items-center gap-1.5 text-[#25D366] hover:text-[#1EBE5B] transition-colors duration-200"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {CONFIG.whatsappExibicao}
          </a>
        </nav>
      </div>

      <div className="mt-8 border-t border-white/10 pt-6 text-center">
        <p className="text-sm text-slate-400" data-testid="footer-copyright">
          © LOCA Equipamentos. Todos os direitos reservados.
        </p>
      </div>
    </div>
  </footer>
);
