// Prefixo público (necessário para GitHub Pages: /catalogo-loca)
export const BASE = process.env.PUBLIC_URL || '';

// ============================================================
// CATÁLOGO DE EQUIPAMENTOS — LOCA Equipamentos
// Para adicionar/remover itens, edite as listas abaixo.
// Campos: nome (obrigatório), categoria (id da categoria),
// imagem (opcional — se omitida, usa a imagem da categoria).
// NUNCA adicione preços: o site não exibe valores.
// ============================================================

export const CATEGORIAS = [
  { id: 'domestico', nome: 'Doméstico' },
  { id: 'eletricas', nome: 'Elétricas' },
  { id: 'jardinagem', nome: 'Jardinagem' },
  { id: 'obras', nome: 'Obras' },
  { id: 'pintura', nome: 'Pintura' },
  { id: 'ferramentas', nome: 'Ferramentas e Acessórios' },
];

// Imagem local gerada por categoria (fallback automático para foto de acervo)
export const IMAGEM_CATEGORIA = {
  domestico: BASE + '/assets/categorias/domestico.png',
  eletricas: BASE + '/assets/categorias/eletricas.png',
  jardinagem: BASE + '/assets/categorias/jardinagem.png',
  obras: BASE + '/assets/categorias/obras.png',
  pintura: BASE + '/assets/categorias/pintura.png',
  ferramentas: BASE + '/assets/categorias/ferramentas.png',
  pesadas: BASE + '/assets/categorias/pesadas.png',
};

// Fotos de acervo usadas como fallback caso a imagem local não exista
export const IMAGEM_CATEGORIA_FALLBACK = {
  domestico:
    'https://images.unsplash.com/photo-1782235869457-069673be2dc3?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  eletricas:
    'https://images.unsplash.com/photo-1590635023142-73c3d34f2805?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  jardinagem:
    'https://images.unsplash.com/photo-1590820292118-e256c3ac2676?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  obras:
    'https://images.unsplash.com/photo-1770822662967-7f66605f9103?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  pintura:
    'https://images.unsplash.com/photo-1674485190969-4347f72aad0e?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  ferramentas:
    'https://images.pexels.com/photos/20791/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
  pesadas:
    'https://images.unsplash.com/photo-1575642975010-983c53b3eeb9?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
};

export const IMAGEM_HERO = BASE + '/assets/hero.png';
export const IMAGEM_SOBRE =
  'https://images.unsplash.com/photo-1652396669401-db1bc4c4457d?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200';

// ---------- DOMÉSTICO ----------
const DOMESTICO = [
  'Lavadora 4400 Buffalo 15CV Gasolina',
  'Lavadora Buffalo BFG3000 Gasolina 7HP',
];

// ---------- ELÉTRICAS ----------
const ELETRICAS = [
  'Aspirador de Pó e Água 22L 1100W DWV106',
  'Esmerilhadeira Angular 7" DWE 491',
  'Esmerilhadeira Angular Pequena 4 1/2" 800W DWE 4020',
  'Furadeira de Impacto 1/2" DWD502',
  'Lixadeira de Cinta 900W 220V SB90',
  'Lixadeira Orbital 1/4 de Folha',
  'Lixadeira Orbital 280W 1/3 de Folha SS28',
  'Lixadeira Roto Orbital 5"',
  'Parafusadeira/Furadeira 20V Max Lítio 2 Baterias DCD7781',
  'Plaina 1.5 a 1.6mm',
  'Politriz/Lixadeira 7"/9" 1250W DWP849',
  'Serra Circular 7 1/4" 1400W DWE 560',
  'Serra de Corte Rápido 14" 2300W',
  'Serra Esquadria de 10" 1650W',
  'Serra Mármore 125mm 1400W',
  'Serra Tico-Tico Orbital 650W',
];

// ---------- JARDINAGEM ----------
const JARDINAGEM = [
  'Cortador de Grama BFG53 3 Rodas Buffalo 6,5HP',
  'Cortador de Grama BFG40R Buffalo 4,0HP Gasolina',
  'Cortador de Grama BFGT53 Buffalo 6,5HP Tracionado',
  'Podador de Lança BFG 26 2T',
  'Rachador de Lenha Horizontal 13 Toneladas',
  'Motosserra MS 170 Stihl',
  'Roçadeira Stihl FS 291',
  'Soprador BFG 260 SB 2T',
  'Soprador Costal BFG 600 2T',
];

// ---------- OBRAS ----------
const OBRAS = [
  'Andaime Tubular 1,0 x 1,5 m Galvanizado',
  'Piso para Andaime 0,37 x 1,5 m Galvanizado',
  'Diagonal 2,18 para Andaime Tubular 1,0 x 1,54 m',
  'Conjunto Guarda-Corpo 1,00 x 1,50 m para Andaime',
  'Rodízio 6" Emborrachado 90mm',
  'Sapata Ajustável 15x15 45cm para Andaime',
  'Escora Metálica 1,7 a 3,00 m Galvanizada',
  'Escora Metálica 2,2 a 4,0 m Galvanizada',
  'Betoneira 250L com Motor Mono 1CV 220V',
  'Betoneira 400L Rental Max com Motor Mono 2CV 220V',
  'Compactador de Solo BFG 75B',
  'Placa Vibratória BFG60 Buffalo 6,5HP Gasolina',
  'Vibrador de Concreto 2,5 m 220V',
  'Régua Vibratória Niveladora 2,4 m Buffalo com Motor a Gasolina',
  'Gerador BFGE 13.000 kVA Buffalo Gasolina',
  'Gerador BFGE 6.500 kVA Buffalo Diesel',
  'Gerador Motomil MG 8000 Gasolina',
  'Gerador GG 10000 DTF Kawashima Gasolina',
  'Guincho de Coluna H-A 107-1 2100W',
  'Martelete SDS Plus 800W + Kitbox',
  'Martelo Rompedor 10 kg Eletropneumático D25899K',
  'Martelo Rompedor 15 kg SDS Max D25966',
  'Martelo Rompedor SDS Max 1050W 5 kg D5810',
  'Martelo Rompedor SDS Max 1500W 8 kg D5733',
  'Martelo Rompedor Woker 6 kg 15J',
  'Motobomba 7.0 cv Gasolina',
  'Perfurador de Solo Buffalo BFG520',
  'Perfurador de Solo Kawaschima RD52',
  'Cortador de Asfalto 400mm Weber Gasolina 13CV',
  'Cortador de Asfalto e Concreto 350mm Gasolina',
  'Cortador de Parede TS 420 Stihl',
  'Politriz de Pisos/Cantos FP3 Eberle 4 CV 220V',
  'Alisadora de Superfície Simples GX270 Honda',
  'Nível a Laser com Tripé e Mira',
];

// ---------- PINTURA ----------
const PINTURA = [
  'Escada Extensiva 6,00 a 10,80 m',
  'Máquina de Pintura Airless Lynus 1000W 220V',
  'Compressor Motomil 10PL/100L Monofásico',
];

// ---------- FERRAMENTAS E ACESSÓRIOS ----------
const FERRAMENTAS = [
  'Ponteiro Sextavado 17mm 280mm',
  'Talhadeira SDS Plus 250mm x 20mm',
  'Talhadeira SDS Plus 250mm x 40mm',
  'Talhadeira Sextavada 17mm 20mm x 280mm',
  'Talhadeira 1 1/2" x 20" Encaixe Sextavado 1 1/8"',
  'Talhadeira SDS Max 400 x 25mm',
  'Ponteira SDS Max 280mm',
  'Inserto Diamantado 36 AR Super',
  'Inserto Diamantado 0 AR Super',
  '5 Discos de Lixa 5" Sortidos',
  'Broca SDS Max 18x340 4 Cortantes',
  'Broca SDS Max 24x340 4 Cortantes',
  'Broca SDS Plus 6mm x 160mm',
  'Broca SDS Plus 8mm x 210mm',
  'Broca SDS Plus 10mm x 210mm',
  'Broca SDS Plus 14mm x 160mm',
  'Broca SDS Plus 20mm x 210mm',
  'Conjunto de Brocas Stanley MD 5 Peças 4 a 10mm',
  'Conjunto de Brocas Stanley 7 Peças 2,00 a 6,00mm',
  'Disco de Corte Inox/Ferro 4 1/2"',
  'Disco de Corte Inox/Ferro 7"',
  'Disco de Corte Inox/Ferro 9"',
  'Disco Diamantado 4" Contínuo',
  'Disco Diamantado 4" Segmentado',
  'Disco Diamantado 4" Turbo',
  'Jogo de Lâminas de Serra Tico-Tico 16 Peças Stanley',
  'Lâmina de Serra Sabre 6" x 24DPP',
  'Lâmina de Serra Circular 7 1/4" 24 Dentes',
  'Lâmina de Serra Sabre 6" para Madeira',
  'Ponta PH2 3-1/2" Elite Series',
];

// ---------- MÁQUINAS PESADAS E SERVIÇOS (seção separada) ----------
export const MAQUINAS_PESADAS = [
  {
    nome: 'Retroescavadeira',
    detalhe: 'Concha, rompedor e broca helicoidal',
    imagem: BASE + '/assets/itens/retroescavadeira.png',
  },
  {
    nome: 'Caminhão Munk',
    detalhe: 'Içamento e cesto',
    imagem: BASE + '/assets/itens/caminhao-munk.png',
  },
  {
    nome: 'PTA (Plataforma de Trabalho Aéreo)',
    detalhe: 'Trabalho em altura com segurança',
    imagem: BASE + '/assets/itens/pta.png',
  },
  {
    nome: 'Máquinas de Polimento de Piso',
    detalhe: 'Simples, dupla pequena e dupla grande',
    imagem: BASE + '/assets/itens/polimento-piso.png',
  },
  {
    nome: 'Caminhão Basculante',
    detalhe: 'Toco e truck',
    imagem: BASE + '/assets/itens/caminhao-basculante.png',
  },
  {
    nome: 'Containers de 6,00 m',
    detalhe: 'Escritório com banheiro, obra/materiais e vestiário de obra',
    imagem: BASE + '/assets/itens/container.png',
  },
];

// Imagens por tipo de equipamento (geradas por IA — rode
// /app/scripts/gerar_imagens_itens.py para gerar as que faltarem).
// A primeira regra que combinar com o nome do item é usada.
export const FAMILIA_IMAGENS = [
  { match: /lavadora/i, img: BASE + '/assets/itens/lavadora-pressao.png' },
  { match: /aspirador/i, img: BASE + '/assets/itens/aspirador.png' },
  { match: /esmerilhadeira/i, img: BASE + '/assets/itens/esmerilhadeira.png' },
  { match: /parafusadeira/i, img: BASE + '/assets/itens/parafusadeira.png' },
  { match: /furadeira de impacto/i, img: BASE + '/assets/itens/furadeira-impacto.png' },
  { match: /lixadeira de cinta/i, img: BASE + '/assets/itens/lixadeira-cinta.png' },
  { match: /lixadeira orbital/i, img: BASE + '/assets/itens/lixadeira-orbital.png' },
  { match: /lixadeira roto/i, img: BASE + '/assets/itens/lixadeira-roto.png' },
  { match: /plaina/i, img: BASE + '/assets/itens/plaina.png' },
  { match: /politriz\/lixadeira/i, img: BASE + '/assets/itens/politriz.png' },
  { match: /serra circular/i, img: BASE + '/assets/itens/serra-circular.png' },
  { match: /serra de corte r[aá]pido/i, img: BASE + '/assets/itens/serra-corte-rapido.png' },
  { match: /serra esquadria/i, img: BASE + '/assets/itens/serra-esquadria.png' },
  { match: /serra m[aá]rmore/i, img: BASE + '/assets/itens/serra-marmore.png' },
  { match: /serra tico/i, img: BASE + '/assets/itens/serra-tico-tico.png' },
  { match: /cortador de grama/i, img: BASE + '/assets/itens/cortador-grama.png' },
  { match: /podador/i, img: BASE + '/assets/itens/podador.png' },
  { match: /rachador/i, img: BASE + '/assets/itens/rachador-lenha.png' },
  { match: /motosserra/i, img: BASE + '/assets/itens/motosserra.png' },
  { match: /ro[cç]adeira/i, img: BASE + '/assets/itens/rocadeira.png' },
  { match: /soprador costal/i, img: BASE + '/assets/itens/soprador-costal.png' },
  { match: /soprador/i, img: BASE + '/assets/itens/soprador.png' },
  { match: /andaime|guarda-corpo|diagonal/i, img: BASE + '/assets/itens/andaime.png' },
  { match: /rod[ií]zio/i, img: BASE + '/assets/itens/rodizio.png' },
  { match: /escora|sapata/i, img: BASE + '/assets/itens/escora-sapata.png' },
  { match: /betoneira/i, img: BASE + '/assets/itens/betoneira.png' },
  { match: /compactador|placa vibrat[oó]ria/i, img: BASE + '/assets/itens/compactador.png' },
  { match: /vibrador de concreto/i, img: BASE + '/assets/itens/vibrador-concreto.png' },
  { match: /r[eé]gua vibrat[oó]ria/i, img: BASE + '/assets/itens/regua-vibratoria.png' },
  { match: /gerador/i, img: BASE + '/assets/itens/gerador.png' },
  { match: /martelete/i, img: BASE + '/assets/itens/martelete.png' },
  { match: /martelo rompedor/i, img: BASE + '/assets/itens/martelo-rompedor.png' },
  { match: /motobomba/i, img: BASE + '/assets/itens/motobomba.png' },
  { match: /perfurador de solo/i, img: BASE + '/assets/itens/perfurador-solo.png' },
  { match: /guincho/i, img: BASE + '/assets/itens/guincho-coluna.png' },
  { match: /cortador de parede/i, img: BASE + '/assets/itens/cortador-parede.png' },
  { match: /cortador de asfalto/i, img: BASE + '/assets/itens/cortador-asfalto.png' },
  { match: /politriz de pisos/i, img: BASE + '/assets/itens/politriz-piso.png' },
  { match: /alisadora/i, img: BASE + '/assets/itens/alisadora.png' },
  { match: /escada/i, img: BASE + '/assets/itens/escada.png' },
  { match: /airless/i, img: BASE + '/assets/itens/airless.png' },
  { match: /compressor/i, img: BASE + '/assets/itens/compressor.png' },
  { match: /ponteiro|ponteira|talhadeira/i, img: BASE + '/assets/itens/ponteiro-talhadeira.png' },
  { match: /inserto/i, img: BASE + '/assets/itens/inserto.png' },
  { match: /discos de lixa/i, img: BASE + '/assets/itens/lixa-discos.png' },
  { match: /broca/i, img: BASE + '/assets/itens/broca-sds.png' },
  { match: /disco de corte/i, img: BASE + '/assets/itens/disco-corte.png' },
  { match: /disco diamantado/i, img: BASE + '/assets/itens/disco-diamantado.png' },
  { match: /l[aâ]mina/i, img: BASE + '/assets/itens/laminas-serra.png' },
  { match: /ponta ph2/i, img: BASE + '/assets/itens/ponta-ph2.png' },
];

// ---------- Lista única do catálogo ----------
const montar = (nomes, categoria) =>
  nomes.map((nome, i) => ({
    id: `${categoria}-${i + 1}`,
    nome,
    categoria,
  }));

export const EQUIPAMENTOS = [
  ...montar(DOMESTICO, 'domestico'),
  ...montar(ELETRICAS, 'eletricas'),
  ...montar(JARDINAGEM, 'jardinagem'),
  ...montar(OBRAS, 'obras'),
  ...montar(PINTURA, 'pintura'),
  ...montar(FERRAMENTAS, 'ferramentas'),
];

export const nomeCategoria = (id) =>
  CATEGORIAS.find((c) => c.id === id)?.nome ?? id;

import { IMAGENS_REAIS } from './imagens_reais';

// Cadeia de imagens: foto real do catalogo -> imagem especifica do item ->
// imagem da categoria -> foto de acervo.
// Se uma imagem ainda nao existir, o card usa a proxima automaticamente.
export const imagensDoItem = (item) => {
  const real = IMAGENS_REAIS[item.nome];
  const especifica =
    item.imagem || FAMILIA_IMAGENS.find((f) => f.match.test(item.nome))?.img;
  return [
    real,
    especifica,
    IMAGEM_CATEGORIA[item.categoria],
    IMAGEM_CATEGORIA_FALLBACK[item.categoria],
  ].filter(Boolean);
};
