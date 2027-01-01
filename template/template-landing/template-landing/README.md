# Template de landing pages

HTML, CSS e JavaScript puro, sem bibliotecas. Um cliente = uma pasta em `clients/`.

## 1. Como o projeto está organizado

```
build.mjs            gera o site pronto
clients/
  joana-joao/        cliente real
    config.js        TODAS as informações e textos
    assets/          images/, icons/, fonts/
  _exemplo/          cliente fictício, base para copiar
    custom.css       (opcional) estilos só deste cliente
src/                 parte comum a todos os clientes
  layout.mjs         head/SEO, cabeçalho, rodapé, barra de contato, janela dos formulários
  sections/          hero, pillars, offer, gallery, cta
  css/  js/          estilos e comportamento
dist/<cliente>/      SITE PRONTO (gerado; é o que se publica)
```

O `config.js` é lido duas vezes: pelo `build.mjs`, que escreve o HTML, e pelo navegador, que usa os formulários.
Por isso o título, a descrição e a imagem de compartilhamento já vão prontos no HTML.

## 2. Para que serve cada arquivo

| Arquivo | Função |
|---|---|
| `build.mjs` | Valida o config, gera HTML e CSS, copia os arquivos para `dist/` |
| `src/layout.mjs` | Partes presentes em toda página e campos dos formulários |
| `src/sections/hero.mjs` | Abertura: título, foto, botões |
| `src/sections/pillars.mjs` | Ideias centrais com foto |
| `src/sections/offer.mjs` | Destaque, trilha por etapas e modalidades (cada bloco é opcional) |
| `src/sections/gallery.mjs` | Galeria |
| `src/sections/cta.mjs` | Chamada final, endereço, horário e mapa |
| `src/helpers.mjs` | Escape de texto, links e botões |
| `src/icons.mjs` | Ícones: `calendar`, `book`, `chat`, `pin`, `clock` e WhatsApp |
| `src/theme.mjs` | Transforma cores e fontes em variáveis CSS |
| `src/image-size.mjs` | Lê o tamanho das imagens (você não precisa informar) |
| `src/css/1-base.css` a `5-forms.css` | Estilos; a numeração define a ordem |
| `src/js/main.js` | Liga os módulos |
| `src/js/modules/navigation.js` | Menu do topo |
| `src/js/modules/contact-menu.js` | Botão e menu de contato |
| `src/js/modules/forms.js` | Formulários em etapas |
| `src/js/modules/validation.js` | Regras de campos, datas e horários |
| `src/js/modules/whatsapp.js` | Resumo e mensagem |

## 3. Criar um novo cliente

Você precisa do [Node.js](https://nodejs.org) 18 ou mais recente (versão LTS). Não há `npm install`.

1. Copie `clients/_exemplo` para `clients/nome-do-cliente` (minúsculas, sem espaços ou acentos).
2. Troque as imagens em `assets/`.
3. Edite o `config.js` de cima para baixo. Se não usar o `custom.css`, apague.
4. Gere e veja: `node build.mjs nome-do-cliente --servir`
5. Faça a lista de conferência do item 10.

Cuidados ao editar: mantenha aspas e vírgulas. Para aspas dentro de um texto use `\"`; para quebrar linha, `\n`.
O `config.js` é **público** no site publicado.

## 4. Logotipo, cores, fontes e fotos

- **Logotipo:** salve em `assets/images/` (PNG, WebP ou SVG, sem margens sobrando) e ajuste `logo.arquivo`.
- **Favicon:** `favicon`. **Imagem de compartilhamento:** `seo.imagemSocial`, 1200×630.
- **Cores:** `tema.cores` (formato `#rrggbb`). Os demais tons são calculados. Para fixar um, use `tema.ajustes`
  (nomes em `src/theme.mjs`). No exemplo não há `ajustes`; **não copie os da Joana João**.
  Use `primariaEscura` e `secundariaEscura` bem escuras: são usadas em textos.
- **Fontes:** coloque o `.woff2` em `assets/fonts/` e preencha `tema.fontes.titulo` e `.texto`. Sem `arquivo`, usa a fonte do sistema.
- **Fotos:** `{ arquivo, alt }`. O `alt` (descrição) é obrigatório.
  `foco: "50% 30%"` escolhe o ponto que não pode ser cortado. `proporcao` (largura ÷ altura) muda a largura na galeria.
  `menor` é uma versão reduzida para celular (só no destaque).
  Ideal: WebP ou JPG, cerca de 1200 px no lado maior e até 250 KB. O [Squoosh](https://squoosh.app) faz isso.
- **Visual muito diferente:** crie `clients/x/custom.css`. Ele é aplicado por último.

## 5. Textos e informações

Tudo no `config.js`: `seo`, `contato`, `redes`, `endereco`, `horario`, `secoes`, `listas`, `barraContato`, `credito`.

- `listas` alimentam a página **e** os formulários: edite uma vez.
- `horario.dias`: 0 = domingo até 6 = sábado. `periodos` aceita pausa para almoço.
  Ao mudar o horário, ajuste também `textoHoras`, `erroHora`, a `ajuda` da etapa e o `aviso` da barra de contato.
- Rótulos fixos e raros ("Voltar", "Continuar", "Endereço") ficam em `src/layout.mjs` e `src/sections/`.

## 6. Ligar, desligar e reordenar

- **Seção:** `ativo: false`. O link do menu e os botões que apontam para ela somem.
- **Ordem:** mude a ordem dentro de `secoes`. Os fundos foram desenhados para a ordem atual; confira o visual.
- **Item do menu:** sem `menu`, a seção não aparece no menu.
- **Blocos da oferta:** apague `destaque`, `trilha` ou `modalidades`.
- **Barra de contato:** `barraContato.ativo: false`.
- **Formulário:** apague-o de `fluxos`; os botões dele somem.
- **Novo tipo de seção:** crie o arquivo em `src/sections/` e registre em `SECTIONS`, no `build.mjs`.

## 7. WhatsApp e formulários

`contato.whatsapp`: só números, `55` + DDD + número. `telefoneExibido` é o texto mostrado.

Um formulário (`fluxos`) é uma lista de `etapas`. Tipos: `texto`, `opcoes` (usa uma lista), `dataHora`, `textoLongo`.
Na `mensagem`, `{id-da-etapa}` vira a resposta; `{id.tag}` é o título da opção; data e hora são `{date}` e `{time}`.
Só pode haver **uma** etapa `dataHora` por formulário.

## 8. Testar no computador

    node build.mjs nome-do-cliente --servir

Abra http://localhost:8000. Depois de editar: Ctrl+C e rode de novo.
Não teste abrindo o `index.html` com duplo clique: o navegador bloqueia as fontes nesse modo.

## 9. Publicar no Cloudflare Pages

**Forma simples (arrastar e soltar)**
1. `node build.mjs nome-do-cliente`
2. No painel da Cloudflare: **Workers & Pages** > criar aplicação Pages > **Drag and drop your files**.
3. Dê um nome ao projeto e envie a pasta `dist/nome-do-cliente` (a pasta gerada, não o template).
4. Para atualizar: gere de novo e faça um novo deploy no mesmo projeto.

**Forma automática (Git)**
Suba o template em um repositório e conecte no Cloudflare Pages, um projeto por cliente, com
*Build command* `node build.mjs nome-do-cliente` e *Build output directory* `dist/nome-do-cliente`.

Escolha antes: a Cloudflare não deixa converter um projeto de upload direto em projeto Git.
Os nomes dos menus podem mudar; veja a [documentação](https://developers.cloudflare.com/pages/get-started/direct-upload/).

Com o domínio definido, preencha `url` no config, gere e publique de novo.

## 10. Conferência antes de publicar

- [ ] Nenhum texto, foto ou número de outro cliente (cuidado ao copiar pastas)
- [ ] WhatsApp testado com uma mensagem real
- [ ] Cada formulário, o menu e o mapa testados no celular
- [ ] Autorização de uso de imagem (para crianças, dos responsáveis)
- [ ] Afirmações como "o único da cidade" confirmadas pelo cliente
- [ ] `url` preenchida
- [ ] Licença das fontes permite o uso (as da Joana João são SIL OFL)
