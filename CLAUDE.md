# Instruções permanentes

Leia `README-GERAL.md` antes de começar e, se existir, `documentação/CONTINUIDADE.md` (local).

## Regras inegociáveis

- **Projeto já entregue** (`clientes/*-publicar/` e `backcups/`, fora do Git): não sobrescrever nem apagar. A página nova do cliente real fica em `clients/` (também fora do Git) e é publicada em pasta separada; alterar só a pedido. Não usar `build.mjs --todos`.
- **Repositório público:** não versionar `clientes/`, `documentação/`, `backcups/`, capturas, telefones, preços nem fotos de crianças. Não excluir arquivos locais para contornar isso.
- **Push:** informar o conteúdo exato e obter autorização antes. Cada push na `main` publica o site.
- **Veracidade:** não inventar dados das escolas. O briefing em `clientes/<escola>/README.md` define o que pode ser dito.
- **WhatsApp:** nunca publicar número não confirmado. `contato.whatsapp` vazio é o estado correto até lá.
- **Acesso rápido:** itens apenas visuais, sem link nem botão.
- Manter o aviso "Demonstração conceitual — proposta independente, não oficial." e o `noindex`.

## Técnica

- HTML, CSS e JavaScript puro. Sem frameworks, sem `npm install` no projeto.
- Gerador: `template/template-landing/template-landing/`. Páginas sob medida usam `src/demo/`; o modelo-base usa o restante de `src/`.
- Mudou `build.mjs` ou `src/` fora de `src/demo/`? Compare a saída do modelo-base antes e depois, em uma cópia temporária.
- Mudou `src/demo/`? Reveja as três demonstrações e o cliente real (`oficial: true` no config.js: sem aviso e sem `noindex`).
- Caminhos sempre relativos. `dist/` e `site/` são gerados: não editar.
- Cada escola tem linguagem própria (CEOS: fluxo; El Shadday: constelações e arcos; Alternativo: circuito e diagonais). Não misturar.

## Antes de concluir

1. `node scripts/montar-site.mjs` sem erros.
2. Ver a página em 360, 390, 768, 1024 e 1440 px; conferir console, menu, teclado e movimento reduzido.
3. Não afirmar que testou o que não testou.

Mensagens de commit em português, no padrão `feat:`, `fix:`, `docs:`, `ci:`, `chore:`.
