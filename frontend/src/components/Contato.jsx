import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CONFIG, whatsappLink } from '../data/config';
import { WhatsAppIcon } from './WhatsAppIcon';

const LIMPO = CONFIG.telefone.replace(/\D/g, '');

const ITENS = [
  {
    icone: Phone,
    titulo: 'Telefone',
    valor: CONFIG.telefone,
    href: `tel:+55${LIMPO}`,
    testid: 'contato-telefone',
  },
  {
    icone: Mail,
    titulo: 'E-mail',
    valor: CONFIG.email,
    href: `mailto:${CONFIG.email}`,
    testid: 'contato-email',
  },
  {
    icone: MapPin,
    titulo: 'Endereço',
    valor: CONFIG.endereco,
    href: null,
    testid: 'contato-endereco',
  },
  {
    icone: Clock,
    titulo: 'Horário de atendimento',
    valor: CONFIG.horario,
    href: null,
    testid: 'contato-horario',
  },
];

export const Contato = () => (
  <section id="contato" data-testid="contato-section" className="bg-slate-50 py-16 md:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-900">
          Fale com a gente
        </p>
        <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          Contato
        </h2>
        <p className="mt-2 text-base text-slate-600">
          Atendemos {CONFIG.regiao}. Peça seu orçamento pelo WhatsApp ou pelos
          canais abaixo.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ITENS.map((item) => {
          const Wrapper = item.href ? 'a' : 'div';
          return (
            <Wrapper
              key={item.titulo}
              {...(item.href ? { href: item.href } : {})}
              data-testid={item.testid}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-blue-900 text-[#FFC107]">
                <item.icone className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-heading text-sm font-bold uppercase tracking-wide text-slate-500">
                {item.titulo}
              </h3>
              <p className="mt-1 text-sm font-semibold text-slate-900 break-words">
                {item.valor}
              </p>
            </Wrapper>
          );
        })}
      </div>

      <div className="mt-8">
        <a
          href={whatsappLink(CONFIG.whatsappMsgGeral)}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="contato-whatsapp-btn"
          aria-label="Chamar no WhatsApp"
          className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-[#25D366]/25 hover:bg-[#1EBE5B] transition-colors duration-200"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Chamar no WhatsApp {CONFIG.whatsappExibicao}
        </a>
      </div>
    </div>
  </section>
);
