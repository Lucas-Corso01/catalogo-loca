// ============================================================
// CONFIGURAÇÃO DO SITE — LOCA Equipamentos
// Edite os valores abaixo para atualizar contato, textos e WhatsApp.
// ============================================================

export const CONFIG = {
  nomeEmpresa: 'LOCA Equipamentos',

  // WhatsApp que recebe os pedidos de orçamento (somente números, com DDI+DDD)
  whatsappNumero: '5554999393686',
  whatsappExibicao: '(54) 9.9939-3686',

  // Mensagem automática ao pedir orçamento de um equipamento
  whatsappMsgOrcamento: (nomeEquipamento) =>
    `Olá! Gostaria de um orçamento para locação de ${nomeEquipamento}.`,
  // Mensagem genérica (botões do topo, hero, contato e flutuante)
  whatsappMsgGeral: 'Olá! Gostaria de um orçamento para locação de equipamentos.',

  // Dados de contato exibidos na seção Contato (edite livremente)
  telefone: '(54) 9.9939-3686',
  email: 'locaequipamentos8@gmail.com',
  endereco: 'Rua Senador Alberto Pasqualini, 1451 - Centro, Sarandi - RS',
  horario: 'Seg. a sex. das 8h às 18h • Sáb. das 8h às 12h',
  regiao: 'Sarandi - RS e região',

  // Texto institucional da seção "Sobre a LOCA" (edite livremente)
  sobre:
    'A LOCA Equipamentos é uma locadora de máquinas e equipamentos que atende construtoras, pedreiros, jardineiros, pintores e pessoas físicas em Sarandi - RS e região. Nossa frota é revisada e está pronta para trabalhar, com atendimento rápido direto no WhatsApp e opções de locação diária, semanal, quinzenal e mensal. Entrega disponível sob consulta.',
};

export const whatsappLink = (mensagem) =>
  `https://wa.me/${CONFIG.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
