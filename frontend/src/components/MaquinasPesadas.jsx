import { CONFIG, whatsappLink } from '../data/config';
import { MAQUINAS_PESADAS } from '../data/equipamentos';
import { WhatsAppIcon } from './WhatsAppIcon';

export const MaquinasPesadas = () => (
  <section
    id="maquinas-pesadas"
    data-testid="maquinas-pesadas-section"
    className="bg-slate-900 py-16 md:py-24"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#FFC107]">
          Serviços com operador
        </p>
        <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Máquinas Pesadas e Serviços
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed" data-testid="pesadas-intro">
          Também alugamos máquinas de grande porte, como:
        </p>

        <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4" data-testid="pesadas-lista">
          {MAQUINAS_PESADAS.map((item, i) => (
            <li key={item.nome} className="flex items-start gap-3" data-testid={`pesada-item-${i}`}>
              <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-sm bg-[#FFC107]" aria-hidden="true" />
              <span>
                <span className="font-heading font-bold text-white">{item.nome}</span>
                <span className="block text-sm text-slate-400">{item.detalhe}</span>
              </span>
            </li>
          ))}
        </ul>

        <a
          href={whatsappLink('Olá! Gostaria de um orçamento para locação de máquinas de grande porte.')}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="pesadas-whatsapp-btn"
          aria-label="Solicitar orçamento de máquinas pesadas via WhatsApp"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#FFC107] px-6 py-3 text-sm font-bold text-slate-900 shadow-sm hover:bg-[#E6AC00] transition-colors duration-200"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Solicitar orçamento
        </a>
      </div>
    </div>
  </section>
);
