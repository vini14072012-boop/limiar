# LIMIAR · Landing page da coleção Devir

Landing page de apresentação do TCC da marca **LIMIAR**, de moda brasileira autoral, e da coleção **Devir**, inspirada na lenda da Iara.

O site é **estático**: HTML, CSS e JavaScript puros. Não tem banco de dados, framework, etapa de build nem custo. Abre direto no navegador e pode ser hospedado de graça.

---

## 1. Estrutura de arquivos

```
limiar/
├── index.html              ← todo o conteúdo (textos, peças, seções)
├── README.md               ← este guia
├── .nojekyll               ← necessário para o GitHub Pages
└── assets/
    ├── css/style.css       ← visual (cores, fontes, layout, responsividade)
    ├── js/main.js          ← interações (menu, fluxograma, filtro, ficha da peça)
    └── img/                ← imagens otimizadas (WebP), logo, favicon
```

## 2. Seções da página

| Seção | O que mostra |
|---|---|
| Abertura | Logo, frase de apresentação e foto editorial |
| Quem somos | Texto institucional da marca |
| Essência | Missão, visão e valores |
| Processo | Números do processo, **fluxograma de 6 etapas** (a faixa de algodão cru é "tingida" conforme a rolagem), fotos e cartela de insumos |
| Coleção Devir | Conceito da coleção e a lenda da Iara |
| Peças | As 6 peças, com **filtro por insumo** e **ficha ampliada** ao clicar |

## 3. Como usar na apresentação (modo apresentação)

| Tecla | Ação |
|---|---|
| `PageDown` ou `→` | Próxima seção |
| `PageUp` ou `←` | Seção anterior |
| `F11` | Tela cheia no navegador (recomendado no projetor) |
| `Esc` | Fecha a ficha de uma peça |
| `←` `→` com a ficha aberta | Passa entre as peças |

Passadores de slides (os controles de apresentação) enviam `PageUp`/`PageDown`, então funcionam com a página.

O indicador de pontos na lateral direita mostra em qual seção você está. Clique em um ponto para ir direto àquela seção.

**Dica para o dia:** abra o link publicado com antecedência, aperte `F11` e role a página uma vez para deixar as imagens carregadas. Leve também a pasta do projeto num pendrive. Dá para abrir o `index.html` com duplo clique, mesmo sem internet (nesse caso as fontes trocam por equivalentes do sistema).

---

## 4. Como rodar no computador

**Opção simples:** dê dois cliques em `index.html`.

**Opção com servidor local** (reproduz o comportamento do site publicado):

```bash
# Dentro da pasta do projeto, com Python instalado:
python -m http.server 8000
# Abra http://localhost:8000
```

ou, com Node.js:

```bash
npx serve .
```

---

## 5. Publicação gratuita (link público, sem domínio e sem custo)

### Recomendado: GitHub Pages

É gratuito e permanente, guarda o histórico de versões e dá para atualizar pelo próprio navegador. Não precisa instalar nada.

1. Crie uma conta gratuita em <https://github.com> (se ainda não tiver).
2. Clique em **New repository** (botão verde ou o **+** no canto superior direito).
   - **Repository name:** `limiar` (esse nome vai aparecer no link)
   - Marque **Public**
   - Clique em **Create repository**
3. Na página do repositório, clique em **uploading an existing file** (ou **Add file → Upload files**).
4. Abra a pasta `limiar` no seu computador, **selecione todo o conteúdo de dentro dela** (`index.html`, `README.md`, `.nojekyll` e a pasta `assets`) e arraste para a área de upload.
   - Arraste o *conteúdo* da pasta, não a pasta em si. O `index.html` precisa ficar na raiz do repositório.
   - O `.nojekyll` é um arquivo oculto. No Mac, aperte `Cmd + Shift + .` para exibi-lo. No Windows, ative "Itens ocultos" na aba Exibir. Se ele não for enviado, o site funciona do mesmo jeito.
5. Clique em **Commit changes**.
6. Vá em **Settings → Pages** (menu lateral).
   - Em **Source**, escolha **Deploy from a branch**
   - Em **Branch**, escolha **main** e a pasta **/ (root)** → **Save**
7. Espere de 1 a 3 minutos e recarregue a página. O endereço aparece no topo:
   **`https://SEU-USUARIO.github.io/limiar/`**

Esse link abre em qualquer celular, tablet ou computador, sem login.

### Alternativa: Vercel

1. Crie uma conta gratuita (plano Hobby) em <https://vercel.com>.
2. Acesse <https://vercel.com/drop> e arraste a pasta `limiar` (ou o .zip).
3. A Vercel publica e entrega um link `https://limiar-xxxx.vercel.app`. Em **Settings → Domains** você pode trocar o prefixo por um nome livre, por exemplo `limiar-tcc.vercel.app`.

### Outras opções

A Netlify (<https://app.netlify.com/drop>) e o Cloudflare Pages também funcionam com arrastar e soltar. **Atenção:** sites enviados sem estar logado nessas plataformas expiram em pouco tempo. Crie a conta e "reivindique" (claim) o site para ele ficar permanente.

---

## 6. Como atualizar o site publicado

**No GitHub Pages:**
1. No repositório, clique no arquivo que quer trocar (por exemplo `index.html`) e depois no ícone de lápis (**Edit**). Ou use **Add file → Upload files** e envie a nova versão com o mesmo nome e no mesmo lugar.
2. Clique em **Commit changes**.
3. Em 1 a 2 minutos o link mostra a versão nova. Se não aparecer, recarregue com `Ctrl + F5` (ou `Cmd + Shift + R` no Mac).

**Na Vercel:** arraste a pasta atualizada de novo no projeto (aba **Deployments**).

---

## 7. Guia de alterações

### Trocar textos
Todos os textos ficam em `index.html`, em português e na ordem em que aparecem no site. Basta editar o que está entre as tags. Por exemplo, o texto de Quem somos fica logo abaixo do comentário `<!-- QUEM SOMOS -->`.

### Trocar cores
No começo de `assets/css/style.css`, no bloco `:root`:

```css
--terra: #784E43;
--cru:   #F2EBBF;
--noite: #2A354F;
--mata:  #203018;
```

Ao mudar um valor ali, a cor muda no site inteiro.

### Trocar ou adicionar uma foto
1. Converta a imagem para WebP (por exemplo em <https://squoosh.app>, que é gratuito), com cerca de 1066 px de largura para fotos verticais. Gere também uma versão com 640 px.
2. Salve em `assets/img/` seguindo o padrão `peca-nome-sm.webp` (640 px) e `peca-nome-lg.webp` (versão maior).
3. No `index.html`, troque o nome do arquivo e o texto `alt`, que é a descrição da imagem usada por leitores de tela.

### Adicionar uma peça
Copie um bloco `<li class="piece" ...> ... </li>` inteiro na seção `<!-- PEÇAS -->` e ajuste:
- `data-pigments="repolho indigo curcuma cafe bicarbonato"`: os insumos usados (é isso que faz o filtro funcionar)
- a imagem (`src` e `data-full`), o nome e a linha de insumos
- o texto completo dentro de `<template data-piece-text>`, que aparece na ficha ampliada

Se o novo insumo for usado em peças, atualize também a contagem ("3 peças") nos cartões da cartela de cores, na seção Processo.

### Fontes
As fontes (Bodoni Moda e Albert Sans) vêm do Google Fonts, carregadas no `<head>` do `index.html`. Para trocar, gere um novo link em <https://fonts.google.com> e atualize as variáveis `--serif` e `--sans` no `style.css`.

---

## 8. Detalhes técnicos

- **Responsivo:** celulares, tablets, notebooks, monitores grandes e projetores (1280×720 e 1920×1080 testados). No celular, o fluxograma fica na vertical.
- **Acessibilidade:** HTML semântico, link "Pular para o conteúdo", textos alternativos em todas as fotos, navegação completa pelo teclado, foco visível, ficha da peça em `<dialog>` nativo (o foco fica preso na ficha e o `Esc` fecha) e animações desativadas para quem prefere movimento reduzido.
- **Performance:** imagens em WebP com tamanhos responsivos (`srcset`), carregamento tardio (`loading="lazy"`) fora da primeira tela, nenhuma biblioteca externa de JavaScript e cerca de 2,4 MB de imagens no total.
- **Compatibilidade:** Chrome, Edge, Firefox e Safari em versões atuais.
