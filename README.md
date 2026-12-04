# Aura Studio

Site de página única com currículo digital, logotipo, landing page, planner, controle financeiro, posts e cartão de visita.

Origem: artefato "Aura Studio" no Claude (https://claude.ai/artifact/94Ryk7hDLY31N7w9y8TWUr).

## Estrutura

```
index.html                 marcação (HTML5 semântico) + conjunto de ícones
assets/css/site.css        estilos originais, já na paleta neutra (camada "legacy")
assets/css/tailwind.css    GERADO: utilitários e componentes novos (não editar à mão)
assets/js/main.js          comportamento: serviços, formulário, menu, rolagem
assets/img/                logo (máscara que assume a cor do texto) e foto do início
src/tailwind.css           fonte do Tailwind: paleta, fontes e componentes novos
```

## Como ver

Abra `index.html` por um servidor local (o logo usa máscara CSS, que não funciona em `file://`):

```
python3 -m http.server
```

## Como editar estilos

Os estilos novos ficam em `src/tailwind.css` e nas classes do `index.html`. Depois de mudar, gere o CSS:

```
npm install
npm run build:css      # ou npm run watch:css enquanto edita
```

## Configuração rápida

No topo de `assets/js/main.js`, preencha `CONFIG`:

```js
var CONFIG = { whatsapp: '5511999999999', instagram: '', email: '' };
```

Sem número, os botões de WhatsApp abrem o app com a mensagem pronta, mas sem destinatário.

## Interações

- **Serviços (coverflow):** com animação ativa, a seção fica fixa e a rolagem passa as pastas;
  pontos, setas, teclado (← →), deslize no celular e clique na pasta lateral também navegam.
  As pastas diminuem sozinhas em telas baixas. Com `prefers-reduced-motion` ou tela com menos
  de 600px de altura, vira carrossel (celular) ou grade.
- **Pasta de vidro:** o contorno (corpo + aba + rampa) é calculado no JS (`folderPath`) e aplicado
  como `clip-path`, então a frente é uma peça só em qualquer largura.
- **Voltar ao topo:** aparece depois de rolar; o anel mostra quanto da página já foi lido.
- **WhatsApp:** aviso uma vez por visita ao chegar nos serviços e pulso discreto a cada 20 s.
- **Entradas:** `data-reveal` (sobe e desfoca), `data-reveal="scale"` e `data-split` (título palavra a palavra).
- **Rolagem suave:** [Lenis](https://github.com/darkroomengineering/lenis) pela CDN; sem ele, tudo funciona com a rolagem nativa.

## Tipografia

| Uso | Fonte |
|---|---|
| Títulos | Plus Jakarta Sans 800 |
| Destaques em itálico (serviços, diferenciais, Criatividade…) | Instrument Serif itálico |
| Textos | Nunito |

## Paleta

| Nome | Hex | Uso |
|---|---|---|
| white | #FFFFFF | fundos e texto sobre escuro |
| paper | #F5F5F5 | fundo de papel |
| mist | #E8E8E8 | superfícies e divisões |
| silver | #CCCCCC | bordas e texto de apoio sobre escuro |
| gray | #878787 | detalhes e texto grande |
| gray-text | #5C5C5C | texto pequeno de apoio |
| charcoal | #171717 | textos e contrastes principais |
| charcoal-2 | #2B2B2B | superfícies escuras secundárias |

Ícones: desenhos do [Lucide](https://lucide.dev) (licença ISC), copiados só os usados.

Lista de testes manuais: [docs/checklist-de-testes.md](docs/checklist-de-testes.md).
