import { useMemo, useState } from 'react';
import { Download, Search } from 'lucide-react';
import { CATEGORIAS, EQUIPAMENTOS } from '../data/equipamentos';
import { baixarCatalogoPDF } from '../utils/pdf';
import { EquipmentCard } from './EquipmentCard';
import { EquipmentModal } from './EquipmentModal';

const normalizar = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

export const Catalogo = () => {
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('todos');
  const [selecionado, setSelecionado] = useState(null);
  const [gerandoPdf, setGerandoPdf] = useState(false);

  const filtrados = useMemo(() => {
    const termo = normalizar(busca.trim());
    return EQUIPAMENTOS.filter((item) => {
      const okCategoria = categoria === 'todos' || item.categoria === categoria;
      const okBusca = !termo || normalizar(item.nome).includes(termo);
      return okCategoria && okBusca;
    });
  }, [busca, categoria]);

  const handlePdf = async () => {
    setGerandoPdf(true);
    try {
      await baixarCatalogoPDF();
    } finally {
      setGerandoPdf(false);
    }
  };

  return (
    <section id="catalogo" data-testid="catalogo-section" className="bg-slate-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-900">
              Frota completa
            </p>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Catálogo de equipamentos
            </h2>
            <p className="mt-2 text-base text-slate-600 max-w-xl">
              Busque pelo nome ou filtre por categoria. Toque em um equipamento
              para ver detalhes ou pedir orçamento.
            </p>
          </div>
          <button
            type="button"
            onClick={handlePdf}
            disabled={gerandoPdf}
            data-testid="baixar-catalogo-pdf-btn"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-blue-900 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-blue-950 disabled:opacity-60 transition-colors duration-200"
          >
            <Download className="h-4 w-4" />
            {gerandoPdf ? 'Gerando PDF...' : 'Baixar catálogo em PDF'}
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar equipamento pelo nome..."
              data-testid="catalogo-busca-input"
              className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-base text-slate-900 shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FFC107]"
            />
          </div>

          <div className="flex flex-wrap gap-2" data-testid="catalogo-filtros">
            {[{ id: 'todos', nome: 'Todos' }, ...CATEGORIAS].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategoria(c.id)}
                data-testid={`filtro-${c.id}`}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  categoria === c.id
                    ? 'bg-slate-900 text-[#FFC107] shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400'
                }`}
              >
                {c.nome}
              </button>
            ))}
          </div>

          <p className="text-sm text-slate-500" data-testid="catalogo-contador">
            {filtrados.length}{' '}
            {filtrados.length === 1
              ? 'equipamento encontrado'
              : 'equipamentos encontrados'}
          </p>
        </div>

        {filtrados.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtrados.map((item) => (
              <EquipmentCard key={item.id} item={item} onDetalhes={setSelecionado} />
            ))}
          </div>
        ) : (
          <div
            data-testid="catalogo-vazio"
            className="mt-10 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center"
          >
            <p className="font-heading text-lg font-bold text-slate-800">
              Nenhum equipamento encontrado
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Tente outro termo ou fale com a gente no WhatsApp — podemos ter o
              que você precisa.
            </p>
          </div>
        )}
      </div>

      <EquipmentModal item={selecionado} onClose={() => setSelecionado(null)} />
    </section>
  );
};
