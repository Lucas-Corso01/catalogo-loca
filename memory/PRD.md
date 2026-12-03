# PRD — LOCA Equipamentos (Catálogo Digital de Locação)

## Problema original
Site/catálogo digital profissional de máquinas e equipamentos para locação da "LOCA Equipamentos". Sem preços em lugar nenhum; conversão via botão "Solicitar orçamento" que abre WhatsApp com mensagem pronta. Conteúdo 100% pt-BR, mobile-first, estilo industrial moderno.

## Respostas do discovery (fatos do negócio)
- WhatsApp de orçamentos: **(54) 9.9939-3686** (wa.me/5554999393686)
- Diferencial (hero): **"Equipamento revisado e pronto pra trabalhar"**
- Área de atendimento: **Sarandi - RS e região**
- Contato: placeholders editáveis (e-mail, endereço, horário)
- Logo oficial enviada: amarelo vibrante + azul royal + grafite (salva em /app/frontend/public/assets/logo.png)

## Arquitetura
- Frontend React (SPA single-page com âncoras): Header fixo, Hero, Diferenciais, Catálogo (busca + filtros + grid + modal), Máquinas Pesadas, Sobre, Contato, Footer, botão flutuante WhatsApp.
- Dados em arquivo único editável: `frontend/src/data/equipamentos.js` (nomes, categorias, imagens) e `frontend/src/data/config.js` (WhatsApp, contatos, textos).
- PDF do catálogo gerado no cliente (jsPDF + jspdf-autotable): capa com logo + seções por categoria, sem preços.
- Imagens de categoria geradas por IA (Gemini Nano Banana via EMERGENT_LLM_KEY): `frontend/public/assets/categorias/*.png` (7 imagens). Script: `/app/scripts/gerar_imagens.py`.
- Imagens por tipo de equipamento: script `/app/scripts/gerar_imagens_itens.py` (48 prompts em `assets/itens/`) — PENDENTE: saldo da chave universal esgotado em 09/10/2026. Cards têm cadeia de fallback (imagem do item → categoria → acervo), então basta re-rodar o script após recarregar o saldo.
- Backend FastAPI mantido apenas com endpoints padrão (não há dados dinâmicos; catálogo é estático).

## Implementado (09/10/2026)
- [x] Header fixo amarelo (#FFC107) com logo oficial em destaque (h-14, ring, sombra) e botão WhatsApp grafite — pedido do usuário
- [x] Catálogo sincronizado com a tabela oficial do cliente: adicionados Gerador GG 10000 DTF Kawashima, Guincho de Coluna H-A 107-1 2100W e Cortador de Parede TS 420 Stihl — 94 equipamentos + 6 serviços pesados. Preços NÃO entram no site (regra do brief)
- [x] Fotos REAIS do catálogo PDF oficial do cliente: 90 fotos extraídas de `/tmp/catalogo_real.pdf`, emolduradas em canvas 4:3 branco sem cortes (`/app/frontend/public/assets/reais/`), mapeadas por nome em `src/data/imagens_reais.js`. Cards/modal/pesadas usam `object-contain` para nunca cortar. Script: `/app/scripts/extrair_fotos_pdf.py`
- [x] Nova logo oficial (capacete azul/amarelo) substituída em header, footer, favicon e PDF
- [x] Removida a seção "Quem somos/Sobre" (seção, link do menu e do rodapé); seção Máquinas Pesadas simplificada para lista em texto sem imagens ("Também alugamos máquinas de grande porte, como:" + 6 nomes + botão de orçamento); texto do hero ajustado para "pronto para trabalhar" (hero e modal)
- [x] Endereço oficial: Rua Senador Alberto Pasqualini, 1451 - Centro, Sarandi - RS; horário a partir das 8h (seg-sex 8h-18h, sáb 8h-12h)
- [x] Adicionado "Nível a Laser com Tripé e Mira" (Obras, com foto real enviada) — total 94 equipamentos
- [x] ZIP do projeto regenerado com todas as mudanças (baixar em /loca-equipamentos.zip)
- [x] Removido "Cortador de Grama Toyama 4HP Gasolina" (Jardinagem = 9); adicionadas fotos reais enviadas pelo cliente: Gerador Motomil MG 8000, Cortador de Asfalto e Concreto 350mm, Inserto Diamantado 0 AR Super, Broca SDS Plus 10mm — total 93 equipamentos, todos com foto real. Máquinas Pesadas mantidas como estavam (pedido do cliente)
- [x] Catálogo completo: 91 equipamentos em 6 categorias + 6 serviços de máquinas pesadas (nomes exatos do brief)
- [x] Busca com normalização de acentos + filtros por categoria + contador de resultados + estado vazio
- [x] Modal de detalhes por equipamento (shadcn Dialog)
- [x] Botão "Solicitar orçamento" em todos os cards/modais → wa.me com mensagem "Olá! Gostaria de um orçamento para locação de [NOME]."
- [x] "Baixar catálogo em PDF" com capa profissional e seções por categoria (validado: zero preços)
- [x] Botão flutuante WhatsApp, header com logo oficial, seções Sobre/Contato/Footer
- [x] Responsivo mobile (menu hambúrguer testado em 390px)
- [x] 7 imagens de categoria geradas por IA em estilo coerente (fundo claro, studio)

## Backlog priorizado
- P0: Gerar imagens por tipo de equipamento (re-rodar gerar_imagens_itens.py após recarga da chave universal: Profile → Manage plan → Universal Key → Add Balance)
- P1: Substituir placeholders de contato (e-mail, endereço, horário) pelos dados reais em `config.js`
- P1: Fotos reais dos equipamentos (campo `imagem` por item em equipamentos.js)
- P2: SEO local (schema.org LocalBusiness), Google Business, domínio próprio
- P2: Formulário de orçamento com lista de itens (carrinho de cotação)

## Sem autenticação
Site público, sem login. Não há credenciais de teste.
