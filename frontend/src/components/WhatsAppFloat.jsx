import { CONFIG, whatsappLink } from '../data/config';
import { WhatsAppIcon } from './WhatsAppIcon';

export const WhatsAppFloat = () => (
  <a
    href={whatsappLink(CONFIG.whatsappMsgGeral)}
    target="_blank"
    rel="noopener noreferrer"
    data-testid="whatsapp-float-btn"
    aria-label="Falar no WhatsApp"
    className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 transition-transform duration-300 hover:scale-110"
  >
    <WhatsAppIcon className="h-7 w-7" />
  </a>
);
