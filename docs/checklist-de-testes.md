# Checklist de testes — Aura Studio

Marque cada item ao conferir. Teste em pelo menos um celular de verdade (Android ou iPhone)
e em um computador (Chrome, Safari ou Edge).

## 1. Início (cabeçalho e foto)
- [ ] A foto do notebook aparece nítida e sem o logo por cima.
- [ ] "Criatividade," em itálico, sem negrito; título e texto legíveis.
- [ ] Menu: o item da seção atual fica destacado ao rolar.
- [ ] Celular: o botão ☰ abre e fecha o menu; tocar num item leva à seção e fecha o menu.

## 2. Qual solução é ideal para você?
- [ ] Os três selos aparecem e cada botão leva ao contato com a opção preenchida.

## 3. Nossos serviços (coverflow)
- [ ] Ao rolar, a seção para e as pastas passam uma a uma; a do centro fica em foco.
- [ ] As pastas laterais ficam menores, giradas e mais escuras.
- [ ] Os pontos acompanham a pasta atual; clicar num ponto leva até ela.
- [ ] As setas ← → funcionam e ficam apagadas na primeira e na última pasta.
- [ ] Clicar numa pasta lateral traz ela para o centro.
- [ ] Celular: deslizar para o lado troca de pasta; as setas não ficam atrás dos botões flutuantes.
- [ ] Notebook com tela baixa: título, pasta e indicadores cabem inteiros na tela.
- [ ] "Contratar" leva ao formulário com o serviço (e a opção escolhida) selecionado.
- [ ] Links de serviços no rodapé levam direto à pasta certa.
- [ ] A pasta aparece como uma peça só (sem emendas entre aba e corpo).

## 4. Quem somos, Nossos diferenciais, Perguntas frequentes
- [ ] Títulos no mesmo estilo (parte grossa + parte em itálico).
- [ ] Pílulas dos diferenciais caem ao aparecer e não cobrem o texto umas das outras.
- [ ] Perguntas abrem e fecham; o ícone gira de + para −.

## 5. Contato
- [ ] Campos obrigatórios mostram erro em vermelho quando vazios.
- [ ] "Gerar Resumo do Pedido" mostra o resumo e os botões "Enviar no WhatsApp", "Copiar resumo" e "Editar".
- [ ] Em 320px de largura os textos dos campos não aparecem cortados.

## 6. Botões flutuantes
- [ ] "Voltar ao topo" só aparece depois de rolar; o anel cresce com a leitura da página.
- [ ] O aviso "Fale com a gente no WhatsApp" aparece uma vez ao chegar nos serviços e fecha no ×.
- [ ] Com o número configurado em `CONFIG.whatsapp`, o botão abre a conversa certa.

## 7. Acessibilidade e preferências
- [ ] Teclado: o primeiro Tab mostra "Pular para o conteúdo"; o foco é sempre visível.
- [ ] Com "Reduzir movimento" ligado no sistema, nada se mexe e os serviços viram carrossel/grade.
- [ ] Zoom do navegador em 200%: nada se sobrepõe nem some.

## 8. Publicação
- [ ] Abrir pelo endereço publicado (não por `file://`) para o logo aparecer.
- [ ] Rodar `npm run build:css` depois de qualquer mudança em `src/tailwind.css`.
