import { useState } from 'react';
import { CONFIG, whatsappLink } from '../data/config';
import { imagensDoItem, nomeCategoria } from '../data/equipamentos';
import { WhatsAppIcon } from './WhatsAppIcon';

export const EquipmentCard = ({ item, onDetalhes }) => {
  const [fontes] = useState(() => imagensDoItem(item));
  const [indice, setIndice] = useState(0);
  const proxima = () => setIndice((i) => Math.min(i + 1, fontes.length - 1));

  return (
    <article
      data-testid={`equipment-card-${item.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <button
        type="button"
        data-testid={`equipment-image-btn-${item.id}`}
        onClick={() => onDetalhes(item)}
        className="block h-44 w-full overflow-hidden bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#FFC107]"
        aria-label={`Ver detalhes de ${item.nome}`}
      >
        <img
          src={fontes[indice]}
          onError={proxima}
          alt={item.nome}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </button>
      <div className="flex flex-1 flex-col p-4">
        <span
          data-testid={`equipment-badge-${item.id}`}
          className="inline-flex w-fit rounded-full bg-blue-900/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-blue-900"
        >
          {nomeCategoria(item.categoria)}
        </span>
        <button
          type="button"
          data-testid={`equipment-name-btn-${item.id}`}
          onClick={() => onDetalhes(item)}
          className="mt-2 text-left font-heading text-sm font-bold text-slate-900 leading-snug hover:text-blue-900 transition-colors duration-200"
        >
          {item.nome}
        </button>
        <a
          href={whatsappLink(CONFIG.whatsappMsgOrcamento(item.nome))}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`equipment-quote-btn-${item.id}`}
          aria-label={`Solicitar orçamento via WhatsApp para ${item.nome}`}
          className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-[#FFC107] px-4 py-2.5 text-sm font-bold text-slate-900 shadow-sm hover:bg-[#E6AC00] transition-colors duration-200"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Solicitar orçamento
        </a>
      </div>
    </article>
  );
};
