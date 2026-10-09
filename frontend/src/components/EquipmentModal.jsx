import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { CONFIG, whatsappLink } from '../data/config';
import { imagensDoItem, nomeCategoria } from '../data/equipamentos';
import { WhatsAppIcon } from './WhatsAppIcon';

export const EquipmentModal = ({ item, onClose }) => {
  const [fontes, setFontes] = useState([]);
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    setFontes(item ? imagensDoItem(item) : []);
    setIndice(0);
  }, [item]);

  if (!item) return null;
  const proxima = () => setIndice((i) => Math.min(i + 1, fontes.length - 1));

  return (
    <Dialog open={!!item} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        data-testid="equipment-modal"
        className="sm:max-w-lg p-0 overflow-hidden"
      >
        <div className="h-64 w-full bg-slate-100">
          <img
            src={fontes[indice]}
            onError={proxima}
            alt={item.nome}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="p-6">
          <DialogHeader>
            <span
              data-testid="equipment-modal-badge"
              className="inline-flex w-fit rounded-full bg-blue-900/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-900"
            >
              {nomeCategoria(item.categoria)}
            </span>
            <DialogTitle
              data-testid="equipment-modal-title"
              className="font-heading text-xl font-bold text-slate-900 leading-snug text-left"
            >
              {item.nome}
            </DialogTitle>
            <DialogDescription className="text-sm text-slate-600 text-left">
              Equipamento revisado e pronto pra trabalhar. Solicite seu
              orçamento pelo WhatsApp — respondemos rápido.
            </DialogDescription>
          </DialogHeader>
          <a
            href={whatsappLink(CONFIG.whatsappMsgOrcamento(item.nome))}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="equipment-modal-quote-btn"
            aria-label={`Solicitar orçamento via WhatsApp para ${item.nome}`}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFC107] px-4 py-3 text-base font-bold text-slate-900 shadow-sm hover:bg-[#E6AC00] transition-colors duration-200"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Solicitar orçamento
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
};
