import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { CONFIG } from '../data/config';
import { CATEGORIAS, EQUIPAMENTOS, MAQUINAS_PESADAS } from '../data/equipamentos';

const BASE = process.env.PUBLIC_URL || '';

const GRAFITE = [31, 41, 55];
const AMARELO = [255, 193, 7];
const AZUL = [30, 58, 138];

const carregarLogo = async () => {
  try {
    const resp = await fetch(`${BASE}/assets/logo.png`);
    const blob = await resp.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
};

const rodape = (doc) => {
  const paginas = doc.getNumberOfPages();
  for (let i = 2; i <= paginas; i += 1) {
    doc.setPage(i);
    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);
    doc.text(
      `LOCA Equipamentos · Orçamentos pelo WhatsApp ${CONFIG.whatsappExibicao} · ${CONFIG.regiao}`,
      105,
      290,
      { align: 'center' }
    );
  }
};

export const baixarCatalogoPDF = async () => {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const logo = await carregarLogo();

  // ---------- CAPA ----------
  doc.setFillColor(...GRAFITE);
  doc.rect(0, 0, 210, 297, 'F');
  doc.setFillColor(...AMARELO);
  doc.rect(0, 150, 210, 4, 'F');

  if (logo) {
    doc.addImage(logo, 'PNG', 75, 55, 60, 60);
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(30);
  doc.setTextColor(255, 255, 255);
  doc.text('Catálogo de Equipamentos', 105, 175, { align: 'center' });

  doc.setFontSize(14);
  doc.setTextColor(...AMARELO);
  doc.text('LOCA Equipamentos · Locação de máquinas e equipamentos', 105, 188, {
    align: 'center',
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(220, 220, 220);
  doc.text(`Atendemos ${CONFIG.regiao}`, 105, 205, { align: 'center' });
  doc.text(
    `Orçamentos pelo WhatsApp ${CONFIG.whatsappExibicao}`,
    105,
    213,
    { align: 'center' }
  );

  // ---------- CATEGORIAS ----------
  const secoes = [
    ...CATEGORIAS.map((c) => ({
      titulo: c.nome,
      itens: EQUIPAMENTOS.filter((e) => e.categoria === c.id).map((e) => e.nome),
    })),
    {
      titulo: 'Máquinas Pesadas e Serviços',
      itens: MAQUINAS_PESADAS.map((m) => `${m.nome} — ${m.detalhe}`),
    },
  ];

  secoes.forEach((secao) => {
    doc.addPage();
    doc.setFillColor(...GRAFITE);
    doc.rect(0, 0, 210, 26, 'F');
    doc.setFillColor(...AMARELO);
    doc.rect(0, 26, 210, 1.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.setTextColor(255, 255, 255);
    doc.text(secao.titulo.toUpperCase(), 14, 17);

    autoTable(doc, {
      startY: 36,
      head: [['#', 'Equipamento']],
      body: secao.itens.map((nome, i) => [String(i + 1), nome]),
      theme: 'striped',
      styles: { fontSize: 10, cellPadding: 2.6, textColor: [40, 40, 40] },
      headStyles: { fillColor: AZUL, textColor: [255, 255, 255], fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [245, 246, 248] },
      columnStyles: { 0: { cellWidth: 12, halign: 'center' } },
      margin: { left: 14, right: 14 },
    });
  });

  rodape(doc);
  doc.save('catalogo-loca-equipamentos.pdf');
};
