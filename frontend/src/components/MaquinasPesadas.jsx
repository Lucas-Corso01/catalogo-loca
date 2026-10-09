import { useState } from 'react';
import { CONFIG, whatsappLink } from '../data/config';
import {
  IMAGEM_CATEGORIA,
  IMAGEM_CATEGORIA_FALLBACK,
  MAQUINAS_PESADAS,
} from '../data/equipamentos';
import { WhatsAppIcon } from './WhatsAppIcon';

const CardPesada = ({ item, index }) => {
  const [fontes] = useState(() =>
    [item.imagem, IMAGEM_CATEGORIA.pesadas, IMAGEM_CATEGORIA_FALLBACK.pesadas].filter(Boolean)
  );
  const [indice, setIndice] = useState(0);
  const proxima = () => setIndice((i) => Math.min(i + 1, fontes.length - 1));

  return (
    <article
      data-testid={`pesada-card-${index}`}
      className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-slate-800/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="h-40 w-full overflow-hidden bg-slate-700">
        <img
          src={fontes[indice]}
          onError={proxima}
          alt={item.nome}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-base font-bold text-white leading-snug">
          {item.nome}
        </h3>
        <p className="mt-1 text-sm text-slate-400">{item.detalhe}</p>
        <a
          href={whatsappLink(CONFIG.whatsappMsgOrcamento(item.nome))}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`pesada-quote-btn-${index}`}
          aria-label={`Solicitar orçamento via WhatsApp para ${item.nome}`}
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-[#FFC107] px-4 py-2.5 text-sm font-bold text-slate-900 shadow-sm hover:bg-[#E6AC00] transition-colors duration-200"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Solicitar orçamento
        </a>
      </div>
    </article>
  );
};

export const MaquinasPesadas = () => (
  <section
    id="maquinas-pesadas"
    data-testid="maquinas-pesadas-section"
    className="bg-slate-900 py-16 md:py-24"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wider text-[#FFC107]">
        Serviços com operador
      </p>
      <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
        Máquinas Pesadas e Serviços
      </h2>
      <p className="mt-2 max-w-2xl text-base text-slate-300">
        Retroescavadeira, caminhões, plataformas aéreas e containers para obra.
        Orçamento sob consulta, direto no WhatsApp.
      </p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MAQUINAS_PESADAS.map((item, i) => (
          <CardPesada key={item.nome} item={item} index={i} />
        ))}
      </div>
    </div>
  </section>
);
