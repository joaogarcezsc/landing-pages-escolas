# Landing pages para escolas

Sites institucionais de uma página para escolas particulares, em HTML, CSS e JavaScript puro. Um gerador em Node.js, sem dependências, produz páginas estáticas que podem ser hospedadas de graça no GitHub Pages.

## Objetivo e modelo comercial

Muitas escolas de bairro dependem só de redes sociais e páginas de links. A proposta é mostrar primeiro e vender depois:

1. Estudamos a identidade visual pública da escola.
2. Criamos uma demonstração sob medida.
3. A escola recebe o link e vê como seria a sua presença digital.
4. Se contratar, a página recebe dados confirmados, fotos autorizadas, o WhatsApp oficial e o domínio próprio do cliente.

As demonstrações são **independentes e não oficiais**: nenhuma escola contratou ou aprovou o material. Toda página traz esse aviso e pede aos buscadores que não a indexem. Valores e condições ficam em documento interno, fora deste repositório público.

## Organização

```text
lading/
├── .github/workflows/publicar.yml   publicação automática
├── scripts/montar-site.mjs          monta e confere a pasta site/
├── template/template-landing/template-landing/
│   ├── build.mjs                    gerador
│   ├── README.md                    manual do modelo-base
│   ├── src/                         partes comuns do modelo-base
│   ├── src/demo/                    partes comuns das páginas sob medida
│   └── clients/<cliente>/           uma pasta por cliente
├── clientes/        (só local)      briefings, capturas e projeto já entregue
├── documentação/    (só local)      registros internos
├── backcups/        (só local)      cópias e ferramentas
├── dist/ e site/    (gerados)       não editar
```

O que está marcado como "só local" não vai para o GitHub (ver `.gitignore`). Faça backup dessas pastas por outro meio.

## Como o gerador funciona

`build.mjs` lê `clients/<cliente>/` e escreve `dist/<cliente>/`. Há dois tipos de cliente:

- **Modelo-base:** só `config.js`. A página é montada com as seções prontas de `src/sections/`. Ver o README do template.
- **Página sob medida:** tem também `pagina.mjs`. É o caso de `ceos`, `elshaday` e `alternativo`.

| Arquivo | Conteúdo |
|---|---|
| `config.js` | Textos, SEO, WhatsApp, fontes e logo |
| `pagina.mjs` | Estrutura e composição |
| `arte.mjs` | Ilustrações em SVG |
| `style.css` | Aparência |
| `assets/` | `images/`, `fonts/` e `icons/` |

Em comum (`src/demo/`): `kit.mjs` (cabeçalho, ícones, títulos animados, metadados, aviso), `atendimento.mjs/.js/.css` (formulário que monta a mensagem do WhatsApp), `base.css` e `demo.js` (menu, entradas, rolagem, ponteiro).

## Comandos

Requer Node.js 18 ou mais recente. Na pasta do gerador:

    node build.mjs ceos              gera uma página
    node build.mjs ceos --servir     gera e abre em http://localhost:8000

Na raiz do projeto:

    node scripts/montar-site.mjs     gera as três, monta site/ e confere tudo

A conferência interrompe o processo se encontrar arquivo ausente, caminho absoluto, âncora sem destino, telefone, menção a outro cliente ou falta do aviso.

## Adicionar um cliente

1. Guarde o briefing e as referências em `clientes/<cliente>/`.
2. Crie `clients/<cliente>/` no gerador com os arquivos da tabela acima. Use uma demonstração existente para entender as peças, não para copiar o visual.
3. Inclua o cliente em `DEMOS`, em `scripts/montar-site.mjs`.
4. Gere, teste no celular e no desktop e crie `assets/images/social.jpg` (1200x630).

## Atualizar uma página

- **Texto:** `config.js`. Em títulos, `*palavra*` destaca e `|` quebra a linha.
- **WhatsApp:** `contato.whatsapp`, só números, com 55 e DDD. Vazio, o atendimento vai até a conferência, avisa que o número não está conectado e oferece copiar a mensagem; preenchido, o último botão abre o WhatsApp com a mensagem pronta. A conferência procura telefones no formato escrito, então o link não a aciona.
- **Atendimento:** textos, etapas de ensino e assuntos em `atendimento`, no `config.js`; aparência no fim do `style.css` de cada escola.
- **Fotos:** substitua as ilustrações da galeria em `pagina.mjs` por `<img>` com `alt`, `width` e `height`. Só com autorização de uso de imagem dos responsáveis.
- **Site contratado:** remova o aviso e o `noindex` (em `src/demo/kit.mjs`) somente para o cliente que contratou, e ajuste `url`.

## Publicação

Um push na `main` executa `.github/workflows/publicar.yml`, que monta `site/`, confere e publica no GitHub Pages. Também pode ser iniciado à mão em **Actions > Publicar demonstrações > Run workflow**.

| Página | Endereço |
|---|---|
| Índice | https://joaogarcezsc.github.io/landing-pages-escolas/ |
| CEOS | https://joaogarcezsc.github.io/landing-pages-escolas/ceos/ |
| El Shadday | https://joaogarcezsc.github.io/landing-pages-escolas/elshaday/ |
| Alternativo | https://joaogarcezsc.github.io/landing-pages-escolas/alternativo/ |

Use sempre caminhos relativos: as páginas ficam em subpastas.

## Padrões

- Sem frameworks nem dependências; fontes hospedadas no próprio site (todas com licença SIL OFL).
- Mobile primeiro, contraste adequado, navegação por teclado e `prefers-reduced-motion`.
- Cada escola com composição, ilustração e movimento próprios.
- Nenhum dado institucional inventado; na dúvida, omitir.
