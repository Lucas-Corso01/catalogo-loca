import { BadgeCheck, CalendarClock, Truck, Zap } from 'lucide-react';

const ITENS = [
  {
    icone: BadgeCheck,
    titulo: 'Equipamentos revisados',
    texto: 'Frota inspecionada e pronta para trabalhar com segurança.',
  },
  {
    icone: Zap,
    titulo: 'Atendimento rápido',
    texto: 'Orçamento ágil, direto no WhatsApp, sem burocracia.',
  },
  {
    icone: CalendarClock,
    titulo: 'Períodos flexíveis',
    texto: 'Locação diária, semanal, quinzenal ou mensal.',
  },
  {
    icone: Truck,
    titulo: 'Entrega disponível',
    texto: 'Levamos o equipamento até você (sob consulta).',
  },
];

export const Diferenciais = () => (
  <section data-testid="diferenciais-section" className="bg-white py-16 md:py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ITENS.map((item, i) => (
          <div
            key={item.titulo}
            data-testid={`diferencial-card-${i}`}
            className="rounded-xl border border-slate-200 bg-slate-50/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-900 text-[#FFC107]">
              <item.icone className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">{item.titulo}</h3>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.texto}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
