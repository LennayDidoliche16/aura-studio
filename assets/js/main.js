(function () {
  'use strict';

  /* ==========================================================
     CONFIGURAÇÃO: preencha seus contatos e imagens aqui.
     - whatsapp: só números com DDI e DDD (ex.: "5511999999999").
       Vazio = o WhatsApp abre e você escolhe o contato.
     - instagram: usuário sem @. email: endereço de e-mail.
       Campos vazios não aparecem na página.
     - images: troque pelas imagens reais (caminho ou endereço).
       hero = foto do início (a do notebook); sobre = foto da seção Quem somos.
       Vazio = fica a ilustração padrão.
     ========================================================== */
  var CONFIG = { whatsapp: '', instagram: '', email: '' };
  var IMAGES = { hero: '', sobre: '' };

  /* ---------- Serviços: para adicionar um, copie uma linha e mude os dados ---------- */
  var GROUPS = { curriculos: 'Currículos', identidade: 'Design Gráfico', sites: 'Soluções Digitais' };
  /* Ícone de cada serviço (ids do conjunto de ícones no fim do index.html) */
  /* Sem preços: o valor é combinado no atendimento. t1/t2 = título em duas linhas na vitrine. */
  var SERVICES = [
    { id: 'curriculo', cat: 'curriculos', t1: 'Currículo', t2: 'Digital', name: 'Currículo Digital',
      desc: 'Um PDF limpo, bem estruturado e pronto para enviar por WhatsApp ou e-mail sem perder a formatação.',
      options: ['Simples', 'Personalizado'] },
    { id: 'logotipo', cat: 'identidade', t1: 'Logotipo', t2: '', name: 'Logotipo',
      desc: 'A identidade visual essencial para dar cara e profissionalismo ao seu negócio desde o primeiro contato.' },
    { id: 'landing', cat: 'sites', t1: 'Landing', t2: 'Page', name: 'Landing Page',
      desc: 'Sua trajetória, projetos e links reunidos em um só lugar, com navegação simples e apresentação profissional.' },
    { id: 'planner', cat: 'sites', t1: 'Planner', t2: '', name: 'Planner',
      desc: 'Organize metas, compromissos e rotinas em um só lugar, com estrutura prática para manter o foco no dia a dia.' },
    { id: 'financeiro', cat: 'sites', t1: 'Controle', t2: 'Financeiro', name: 'Controle Financeiro',
      desc: 'Planilha ou sistema prático para acompanhar entradas, saídas e ter clareza real sobre o dinheiro do negócio.' },
    { id: 'post', cat: 'identidade', t1: 'Posts', t2: 'e Stories', name: 'Posts e Stories',
      desc: 'Artes criativas e alinhadas à sua marca para chamar atenção no feed e fortalecer sua presença digital.' },
    { id: 'cartao', cat: 'identidade', t1: 'Cartão', t2: 'de Visita', name: 'Cartão de Visita',
      desc: 'Prático e objetivo para facilitar o contato rápido com clientes em reuniões, entregas ou no balcão.' }
  ];
  var OTHER_OPTION = 'Ainda não sei, quero conversar';

  var DIFERENCIAIS = [
    ['Criatividade', 'i-bulb'],
    ['Organização', 'i-check-square'],
    ['Personalização', 'i-heart'],
    ['Funcionalidade', 'i-monitor'],
    ['Compromisso com cada projeto', 'i-shield'],
    ['Soluções digitais acessíveis', 'i-gem']
  ];

  /* ---------- Perguntas frequentes: edite os textos quando definir suas regras ---------- */
  var FAQ = [
    ['Como faço para contratar um serviço?', 'Escolha o serviço em “Nossos serviços” e clique em Contratar Serviço. O formulário já abre com o serviço selecionado: é só preencher, gerar o resumo e enviar pelo WhatsApp para receber seu orçamento.'],
    ['Qual o valor dos serviços e como pagar?', 'O valor de cada serviço é combinado no atendimento, de acordo com o que você precisa, e o orçamento é sem compromisso. As formas de pagamento também são combinadas por lá.'],
    ['Posso personalizar os serviços?', 'Sim. O Currículo Digital tem as versões Simples e Personalizado e, no formulário, você conta o que precisa, prazos e referências para o trabalho ser feito do seu jeito.'],
    ['Qual o prazo de entrega?', 'O prazo depende do serviço escolhido e é combinado no atendimento, antes de começar. Prazos claros fazem parte do meu jeito de trabalhar.'],
    ['Como funciona o atendimento?', 'Você envia o pedido pelo formulário ou chama no WhatsApp, conversamos sobre o que você precisa e seguimos para a criação do seu material.']
  ];

  /* ---------- Utilidades ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  /* icon('i-nome') usa o conjunto de ícones; também aceita desenho SVG direto */
  function icon(id) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + (id.charAt(0) === '<' ? id : '<use href="#' + id + '"/>') + '</svg>'; }
  var ARROW = icon('i-arrow-right');

  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3200);
  }

  function waUrl(text) {
    var num = (CONFIG.whatsapp || '').replace(/\D/g, '');
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(text);
  }
  $$('[data-wa]').forEach(function (a) { a.href = waUrl('Olá! Vim pelo site do Aura Studio.'); });

  function serviceLabel(s, optIndex) {
    return s.options ? s.name + ' · ' + s.options[optIndex || 0] : s.name;
  }


  /* ---------- Imagens trocáveis ---------- */
  function applyImages() {
    if (IMAGES.hero) { $('#heroPhoto').src = IMAGES.hero; }
    if (IMAGES.sobre) {
      $('#aboutSlot').innerHTML = '<img src="' + IMAGES.sobre + '" alt="Aura Studio" loading="lazy">';
      $('#aboutSlot').hidden = false;
    }
  }
  applyImages();

  /* ---------- Faixa, diferenciais, FAQ, rodapé ---------- */
  (function () {
    var words = ['Criatividade', 'Organização', 'Personalização', 'Funcionalidade', 'Compromisso', 'Soluções digitais acessíveis'];
    var one = words.map(function (w) { return '<span>' + w + '<svg class="ico ico-fill" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-spark"/></svg></span>'; }).join('');
    $$('.band-track').forEach(function (b) { b.innerHTML = one + one + one + one; });
    var TILT = [-8, 6, -3, 7, -6, 4];
    $('#difList').innerHTML = DIFERENCIAIS.map(function (d, i) {
      return '<li class="dif-chip" data-reveal style="--r:' + TILT[i % TILT.length] + 'deg;--d:' + (120 + i * 90) + 'ms">' + d[0] + '</li>';
    }).join('');
    $('#faqList').innerHTML = FAQ.map(function (q, i) {
      return '<div class="qa" data-reveal style="--d:' + (i * 70) + 'ms"><h3><button type="button" aria-expanded="false" aria-controls="ans' + i + '" id="q' + i + '">' + q[0] + '<span class="pm" aria-hidden="true"></span></button></h3>' +
        '<div class="ans" id="ans' + i + '" role="region" aria-labelledby="q' + i + '"><div><p>' + q[1] + '</p></div></div></div>';
    }).join('');
    $('#faqList').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var qa = b.closest('.qa'), open = !qa.classList.contains('open');
      qa.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $('#footServices').innerHTML = SERVICES.map(function (s) { return '<li><a href="#servicos" data-svc="' + s.id + '">' + s.name + '</a></li>'; }).join('');
    var soc = '<a data-wa href="' + waUrl('Olá! Vim pelo site do Aura Studio.') + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + icon('i-wa') + '</a>';
    if (CONFIG.instagram) soc += '<a href="https://instagram.com/' + CONFIG.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + icon('i-instagram') + '</a>';
    if (CONFIG.email) soc += '<a href="mailto:' + CONFIG.email + '" aria-label="E-mail">' + icon('i-mail') + '</a>';
    $('#socials').innerHTML = soc;
  })();

  /* ---------- Cartões de serviços ---------- */
  var V = '#171717', V2 = '#2B2B2B', R = '#E8E8E8', B2 = '#FFFFFF';
  var BG = '#CCCCCC'; // fundo da ilustração no topo de cada card
  function art(inner) {
    return '<svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + inner + '</svg>';
  }
  var calendarCells = '';
  for (var r = 0; r < 4; r++) {
    for (var c = 0; c < 5; c++) {
      calendarCells += '<rect x="' + (80 + c * 17) + '" y="' + (62 + r * 20) + '" width="13" height="15" fill="' +
        (((r * 5 + c) % 4 === 1) ? V : B2) + '" stroke="' + V + '" stroke-opacity=".25"/>';
    }
  }
  var ART = {
    curriculo: art(
      `<rect width="300" height="180" fill="${BG}"/><rect x="88" y="16" width="124" height="190" fill="${B2}" stroke="${V}" stroke-opacity=".2"/>` +
      `<circle cx="116" cy="46" r="15" fill="${V}"/><rect x="138" y="34" width="56" height="7" fill="${V}"/><rect x="138" y="47" width="38" height="5" fill="${V}" opacity=".5"/>` +
      `<rect x="100" y="76" width="100" height="4" fill="${V}" opacity=".3"/><rect x="100" y="88" width="84" height="4" fill="${V}" opacity=".3"/>` +
      `<rect x="100" y="106" width="44" height="6" fill="${V}"/><rect x="100" y="120" width="100" height="4" fill="${V}" opacity=".3"/>` +
      `<rect x="100" y="132" width="92" height="4" fill="${V}" opacity=".3"/><rect x="100" y="144" width="70" height="4" fill="${V}" opacity=".3"/>`),
    logotipo: art(
      `<rect width="300" height="180" fill="${BG}"/><circle cx="150" cy="90" r="60" fill="${V}"/>` +
      `<circle cx="150" cy="90" r="50" fill="none" stroke="${R}" stroke-width="1.5"/>` +
      `<text x="150" y="112" text-anchor="middle" font-size="72" fill="${R}" style="font-family:'Plus Jakarta Sans',sans-serif;font-weight:800">A</text>`),
    cartao: art(
      `<rect width="300" height="180" fill="${BG}"/>` +
      `<g transform="rotate(8 150 90)"><rect x="92" y="56" width="136" height="80" fill="${B2}" stroke="${V}" stroke-opacity=".25"/><rect x="110" y="76" width="60" height="5" fill="${V}" opacity=".5"/><rect x="110" y="88" width="44" height="4" fill="${V}" opacity=".3"/></g>` +
      `<g transform="rotate(-7 150 90)"><rect x="72" y="44" width="136" height="80" fill="${V}"/><circle cx="96" cy="66" r="9" fill="${R}"/><rect x="114" y="62" width="62" height="5" fill="${R}"/><rect x="90" y="96" width="74" height="4" fill="${R}" opacity=".6"/><rect x="90" y="106" width="52" height="4" fill="${R}" opacity=".6"/></g>`),
    post: art(
      `<rect width="300" height="180" fill="${BG}"/><rect x="95" y="16" width="110" height="110" fill="${V}"/><circle cx="170" cy="48" r="14" fill="${R}"/>` +
      `<path d="M95 126L130 84L160 108L185 88L205 126Z" fill="${R}"/>` +
      `<rect x="95" y="138" width="62" height="5" fill="${V}" opacity=".55"/><rect x="95" y="150" width="40" height="4" fill="${V}" opacity=".3"/><circle cx="195" cy="146" r="7" fill="${V}"/>`),
    landing: art(
      `<rect width="300" height="180" fill="${BG}"/><rect x="62" y="22" width="176" height="150" fill="${B2}" stroke="${V}" stroke-opacity=".25"/><rect x="62" y="22" width="176" height="16" fill="${V}"/>` +
      `<circle cx="73" cy="30" r="2.5" fill="${R}"/><circle cx="82" cy="30" r="2.5" fill="${R}"/><circle cx="91" cy="30" r="2.5" fill="${R}"/>` +
      `<rect x="76" y="54" width="84" height="10" fill="${V}"/><rect x="76" y="70" width="62" height="5" fill="${V}" opacity=".5"/><rect x="76" y="88" width="46" height="14" rx="7" fill="${V}"/>` +
      `<circle cx="204" cy="80" r="24" fill="${R}"/><rect x="76" y="118" width="148" height="4" fill="${V}" opacity=".3"/><rect x="76" y="130" width="120" height="4" fill="${V}" opacity=".3"/>`),
    planner: art(
      `<rect width="300" height="180" fill="${BG}"/><rect x="70" y="26" width="112" height="128" fill="${B2}" stroke="${V}" stroke-opacity=".25"/><rect x="70" y="26" width="112" height="22" fill="${V}"/>` +
      calendarCells +
      [0, 1, 2].map(function (i) {
        return `<rect x="198" y="${44 + i * 34}" width="14" height="14" fill="${V}"/><rect x="218" y="${46 + i * 34}" width="44" height="5" fill="${V}" opacity=".6"/><rect x="218" y="${56 + i * 34}" width="30" height="4" fill="${V}" opacity=".3"/>`;
      }).join('')),
    financeiro: art(
      `<rect width="300" height="180" fill="${BG}"/><rect x="66" y="22" width="168" height="140" fill="${B2}" stroke="${V}" stroke-opacity=".25"/>` +
      [30, 52, 40, 74, 92].map(function (h, i) {
        return `<rect x="${86 + i * 28}" y="${148 - h}" width="16" height="${h}" fill="${i === 4 ? V2 : V}"/>`;
      }).join('') +
      `<polyline points="94,108 122,88 150,96 178,66 206,46" fill="none" stroke="${V}" stroke-width="2"/>` +
      `<circle cx="206" cy="46" r="5" fill="${R}" stroke="${V}" stroke-width="2"/><rect x="66" y="148" width="168" height="1.5" fill="${V}" opacity=".4"/>`)
  };


  /* ---------- Formulário: opções ---------- */
  var select = $('#servico');
  (function () {
    var html = '<option value="">Selecione um serviço</option>';
    Object.keys(GROUPS).forEach(function (key) {
      html += '<optgroup label="' + GROUPS[key] + '">';
      SERVICES.filter(function (s) { return s.cat === key; }).forEach(function (s) {
        if (s.options) s.options.forEach(function (o, i) { html += '<option>' + serviceLabel(s, i) + '</option>'; });
        else html += '<option>' + serviceLabel(s) + '</option>';
      });
      html += '</optgroup>';
    });
    select.innerHTML = html + '<option>' + OTHER_OPTION + '</option>';
  })();

  /* ---------- Serviços em cards (referência 2) ----------
     Cada card: ilustração no topo, aba de pasta com nome e categoria, descrição,
     número de posição e botão Contratar. A animação de rolagem entra na Etapa 3. */
  var svcTrack = $('#svcTrack');
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  svcTrack.innerHTML = SERVICES.map(function (s, i) {
    var opts = '';
    if (s.options) {
      opts = '<fieldset class="fd-opts"><legend class="sr-only">Escolha o modelo de ' + s.name + '</legend>' +
        s.options.map(function (o, k) {
          return '<label class="fd-opt"><input class="sr-only" type="radio" name="opt-' + s.id + '" value="' + k + '"' + (k === 0 ? ' checked' : '') + '>' + o + '</label>';
        }).join('') + '</fieldset>';
    }
    /* Pasta de vidro (referência): fundo escuro, folhas saindo e frente translúcida com aba */
    return '<li class="svc-item" data-reveal style="--d:' + (i * 70) + 'ms">' +
      '<article class="fd" id="svc-' + s.id + '" aria-labelledby="svc-t-' + s.id + '">' +
        '<div class="fd-back" aria-hidden="true"></div>' +
        '<div class="fd-papers" aria-hidden="true">' +
          '<div class="fd-paper fd-p1">' + ART[s.id] + '</div>' +
          '<div class="fd-paper fd-p2"><i></i><i></i><i></i></div>' +
          '<div class="fd-paper fd-p3"><i></i><i></i></div>' +
        '</div>' +
        '<div class="fd-front">' +
          '<svg class="fd-edge" aria-hidden="true" focusable="false"><path/></svg>' +
          '<header class="fd-tab"><h3 class="fd-title" id="svc-t-' + s.id + '">' + s.name + '</h3><p class="fd-cat">' + GROUPS[s.cat] + '</p></header>' +
          '<p class="fd-desc">' + s.desc + '</p>' + opts +
          '<footer class="fd-foot">' +
            '<p class="fd-num"><span class="n">' + pad2(i + 1) + '</span><span class="t">/ ' + pad2(SERVICES.length) + '</span></p>' +
            '<button type="button" class="fd-cta" data-request="' + s.id + '">Contratar ' + ARROW + '</button>' +
          '</footer>' +
        '</div>' +
      '</article></li>';
  }).join('');
  /* Frente da pasta numa peça só: o contorno (corpo + aba + rampa) é calculado a partir
     do tamanho real do card e do título, e vira um clip-path; o mesmo traçado desenha o brilho da borda. */
  function folderPath(w, h, tw, th) {
    var R = 22, r = 18, sw = 38;
    tw = Math.max(r + 40, Math.min(tw, w - R - sw - 4));
    return 'M0 ' + (h - R) + 'V' + r + 'A' + r + ' ' + r + ' 0 0 1 ' + r + ' 0' +
      'H' + tw + 'C' + (tw + sw * .5) + ' 0 ' + (tw + sw * .5) + ' ' + th + ' ' + (tw + sw) + ' ' + th +
      'H' + (w - R) + 'A' + R + ' ' + R + ' 0 0 1 ' + w + ' ' + (th + R) +
      'V' + (h - R) + 'A' + R + ' ' + R + ' 0 0 1 ' + (w - R) + ' ' + h +
      'H' + R + 'A' + R + ' ' + R + ' 0 0 1 0 ' + (h - R) + 'Z';
  }
  function shapeFolder(front) {
    var w = front.offsetWidth, h = front.offsetHeight, tab = front.querySelector('.fd-tab');
    if (!w || !h || !tab) return;
    var d = folderPath(w, h, tab.offsetLeft + tab.offsetWidth, tab.offsetHeight);
    front.style.clipPath = "path('" + d + "')";
    var svg = front.querySelector('.fd-edge');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.firstChild.setAttribute('d', d);
    front.classList.add('is-shaped');
  }
  var fronts = Array.prototype.slice.call(svcTrack.querySelectorAll('.fd-front'));
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(function (entries) { entries.forEach(function (e) { shapeFolder(e.target); }); });
    fronts.forEach(function (f) { ro.observe(f); });
  } else {
    fronts.forEach(shapeFolder);
    window.addEventListener('resize', function () { fronts.forEach(shapeFolder); });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fronts.forEach(shapeFolder); });

  function findService(id) { return SERVICES.filter(function (x) { return x.id === id; })[0]; }
  /* Links de serviço do rodapé: leva até a seção e centraliza o card no carrossel do celular */
  $$('[data-svc]').forEach(function (a) {
    a.addEventListener('click', function () {
      var card = $('#svc-' + a.getAttribute('data-svc'));
      closeMenu();
      if (!card) return;
      var item = card.parentNode;
      /* com o coverflow ativo, a própria rolagem leva até a pasta */
      if (svcFlow && svcFlow.isOn()) {
        setTimeout(function () {
          svcFlow.goTo($$('.svc-item', svcTrack).indexOf(item));
          setTimeout(function () { card.classList.remove('is-pinged'); void card.offsetWidth; card.classList.add('is-pinged'); }, 1400);
        }, 50);
        return;
      }
      setTimeout(function () {
        svcTrack.scrollTo({ left: item.offsetLeft - (svcTrack.clientWidth - item.offsetWidth) / 2, behavior: 'smooth' });
        card.classList.remove('is-pinged'); void card.offsetWidth; card.classList.add('is-pinged');
      }, 700);
    });
  });

  /* ---------- Ir para o formulário com o serviço escolhido ---------- */
  function goContact(label, message, toastMsg) {
    showForm();
    select.value = label; setError(select, '');
    if (message && !$('#mensagem').value.trim()) $('#mensagem').value = message;
    scrollToEl($('#contato'));
    setTimeout(function () {
      select.classList.remove('flash'); void select.offsetWidth; select.classList.add('flash');
      ($('#nome').value.trim() ? $('#mensagem') : $('#nome')).focus({ preventScroll: true });
    }, 600);
    if (toastMsg) toast(toastMsg);
  }
  svcTrack.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-request]'); if (!btn) return;
    var s = findService(btn.getAttribute('data-request')), ch = $('input[type="radio"]:checked', btn.closest('.fd'));
    goContact(serviceLabel(s, ch ? +ch.value : 0), '', 'Serviço selecionado: ' + s.name);
  });
  $$('[data-sol]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-sol');
      if (k === 'landing') {
        var s = findService('landing');
        goContact(serviceLabel(s), '', 'Serviço selecionado: Landing Page');
      } else {
        goContact(OTHER_OPTION, 'Tenho interesse em um ' + (k === 'sistema' ? 'Site de Sistema' : 'Site Convencional') + '. ', 'Conte sua necessidade abaixo.');
      }
    });
  });

  /* ---------- Efeito de toque nos botões ---------- */
  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest('.btn'); if (!b) return;
    var r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, s = document.createElement('span');
    s.className = 'ripple'; s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
    b.appendChild(s); setTimeout(function () { s.remove(); }, 650);
  });

  /* ---------- Menu mobile ---------- */
  var menuBtn = $('#menuBtn'), mobileNav = $('#mobileNav');
  function setMenu(open) {
    mobileNav.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    $('#iconOpen').classList.toggle('hidden', open); $('#iconClose').classList.toggle('hidden', !open);
  }
  function closeMenu() { setMenu(false); }
  menuBtn.addEventListener('click', function () { setMenu(mobileNav.hidden); });
  $$('#mobileNav a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', function () { if (window.innerWidth >= 1024) closeMenu(); });

  /* ---------- Link ativo ---------- */
  if ('IntersectionObserver' in window) {
    var navLinks = $$('[data-nav]');
    var nio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (l) { l.setAttribute('aria-current', l.getAttribute('href') === '#' + en.target.id ? 'true' : 'false'); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['inicio', 'servicos', 'quem-somos', 'diferenciais', 'faq', 'contato'].forEach(function (id) { var el = document.getElementById(id); if (el) nio.observe(el); });
  }

  /* ---------- Formulário ---------- */
  var form = $('#contactForm'), summary = $('#summary');
  function setError(el, msg) {
    var err = $('#err-' + el.name);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false'); if (err) err.textContent = msg;
  }
  function validateField(el) {
    var v = el.value.trim(), msg = '';
    if (el.name === 'nome' && v.length < 2) msg = 'Informe seu nome (mínimo 2 letras).';
    if (el.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'Informe um e-mail válido.';
    if (el.name === 'servico' && !v) msg = 'Escolha o serviço de interesse.';
    if (el.name === 'mensagem' && v.length < 10) msg = 'Conte um pouco do que você precisa (mínimo 10 caracteres).';
    setError(el, msg); return !msg;
  }
  var FIELDS = ['nome', 'email', 'servico', 'mensagem'];
  FIELDS.forEach(function (n) {
    var el = form.elements[n];
    el.addEventListener('blur', function () { validateField(el); });
    ['input', 'change'].forEach(function (ev) { el.addEventListener(ev, function () { if (el.getAttribute('aria-invalid') === 'true') validateField(el); }); });
  });
  function showForm() { form.hidden = false; summary.hidden = true; }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.elements.company.value) return; // campo-armadilha para robôs
    var first = null;
    FIELDS.forEach(function (n) { var el = form.elements[n]; if (!validateField(el) && !first) first = el; });
    if (first) { first.focus(); toast('Revise os campos destacados.'); return; }
    var text = 'Olá! Vim pelo site do Aura Studio e gostaria de contratar um serviço.\n\n' +
      'Nome: ' + form.elements.nome.value.trim() + '\n' +
      'E-mail: ' + form.elements.email.value.trim() + '\n' +
      'Serviço: ' + form.elements.servico.value + '\n' +
      'Mensagem: ' + form.elements.mensagem.value.trim();
    $('#summaryText').textContent = text; $('#waLink').href = waUrl(text);
    form.hidden = true; summary.hidden = false; $('#summaryText').focus({ preventScroll: true });
  });
  $('#editBtn').addEventListener('click', function () { showForm(); form.elements.mensagem.focus(); });
  $('#copyBtn').addEventListener('click', function () {
    var text = $('#summaryText').textContent;
    function fallback() {
      var range = document.createRange(); range.selectNodeContents($('#summaryText'));
      var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
      var ok = false; try { ok = document.execCommand('copy'); } catch (err) {}
      toast(ok ? 'Resumo copiado.' : 'Texto selecionado. Use o copiar do seu aparelho.');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { toast('Resumo copiado.'); }, fallback);
    else fallback();
  });

  /* ---------- Atalhos de contato ---------- */
  (function () {
    var box = $('#quickLinks'), html = '';
    if (CONFIG.whatsapp) html += '<div class="quick"><span class="v">WhatsApp: ' + CONFIG.whatsapp + '</span></div>';
    if (CONFIG.instagram) html += '<div class="quick"><span class="v">Instagram: @' + CONFIG.instagram + '</span></div>';
    if (CONFIG.email) html += '<div class="quick"><span class="v">' + CONFIG.email + '</span><button type="button" class="btn btn-line-claro" style="min-height:40px;padding:.4rem 1.1rem" data-copy="' + CONFIG.email + '">Copiar</button></div>';
    box.innerHTML = html;
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-copy]'); if (!b) return;
      var v = b.getAttribute('data-copy');
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(function () { toast('E-mail copiado.'); }, function () { toast(v); });
      else toast(v);
    });
  })();

  /* ---------- Rolagem: entradas, títulos palavra a palavra, contagem, Lenis ---------- */
  var animOn = document.documentElement.classList.contains('anim'), lenis = null;
  function scrollToEl(el, offset) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: offset == null ? -70 : offset });
    else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function splitWords(el) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            var sp = document.createElement('span'); sp.textContent = part; sp.style.setProperty('--i', i++);
            w.appendChild(sp); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    })(el);
  }
  function countUp(el) {
    var end = +el.getAttribute('data-count'), t0 = performance.now();
    el.textContent = '0';
    (function tick(t) {
      var p = Math.min(1, (t - t0) / 1300);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  if (animOn) $$('[data-split]').forEach(splitWords);
  var targets = $$('[data-reveal], [data-split]');
  function markVisible(el) {
    if (el.classList.contains('is-visible')) return;
    el.classList.add('is-visible');
    $$('[data-count]', el).forEach(countUp);
    setTimeout(function () { el.classList.add('is-done'); }, 2200);
  }
  if (!animOn) {
    targets.forEach(function (el) { el.classList.add('is-visible', 'is-done'); });
  } else {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (!en.isIntersecting) return; markVisible(en.target); rio.unobserve(en.target); });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (el) { rio.observe(el); });

    var progressEl = $('#progress'), navShell = $('.nav-shell'), ticking = false;
    function update() {
      var y = window.pageYOffset || 0, max = document.documentElement.scrollHeight - window.innerHeight;
      progressEl.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(4) : '0');
      navShell.classList.toggle('scrolled', y > 20);
      ticking = false;
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();

    if (window.Lenis) {
      lenis = new window.Lenis({ duration: 1.2, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
      $$('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
          var id = a.getAttribute('href'); if (id.length < 2) return;
          var t = document.querySelector(id); if (!t) return;
          e.preventDefault();
          if (id === '#topo') lenis.scrollTo(0); else lenis.scrollTo(t, { offset: -70 });
          if (t.hasAttribute('tabindex')) t.focus({ preventScroll: true });
        });
      });
    }
  }

  /* ---------- Etapa 3: coverflow dos serviços guiado pela rolagem ----------
     A seção ganha altura extra e o palco fica fixo (sticky). Cada trecho de rolagem passa uma pasta:
     a do centro fica em foco, as vizinhas diminuem, giram e escurecem. Pontos, setas, teclado e
     deslize lateral levam a página até a posição da pasta escolhida. Sem animação (prefers-reduced-motion)
     ou em telas muito baixas, fica o carrossel/grade normal. */
  var svcFlow = (function () {
    var section = $('#servicos'), track = svcTrack, items = $$('.svc-item', track);
    var nav = $('#svcNav'), dotsBox = $('#svcDots'), live = $('#svcLive');
    var n = items.length, on = false, fit = 1, step = 0, top0 = 0, cardW = 0, gap = 0, active = -1, lastW = 0, lastH = 0, raf = 0;
    if (!section || !n) return null;

    dotsBox.innerHTML = items.map(function (it, i) {
      var name = $('.fd-title', it).textContent;
      return '<button type="button" class="svc-dot" data-i="' + i + '" aria-label="Ir para ' + name + ' (' + (i + 1) + ' de ' + n + ')"></button>';
    }).join('');
    var dots = $$('.svc-dot', dotsBox), arrows = $$('.svc-arrow', nav);

    function canFlow() { return animOn && window.innerHeight >= 600 && window.innerWidth >= 340; }
    function absTop(el) { var y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; }

    function measure() {
      var w = window.innerWidth, h = window.innerHeight;
      cardW = Math.min(w * (w < 640 ? .78 : .5), w < 640 ? 330 : 360);
      gap = cardW * (w < 640 ? .64 : w < 1024 ? .7 : .78);
      track.style.setProperty('--card-w', cardW + 'px');
      items.forEach(function (it) { it.style.height = ''; });
      var maxH = 0;
      items.forEach(function (it) { maxH = Math.max(maxH, it.offsetHeight); });
      items.forEach(function (it) { it.style.height = maxH + 'px'; });
      /* telas baixas: diminui as pastas até título + pastas + indicadores caberem no palco */
      fit = 1;
      track.style.setProperty('--track-h', maxH + 'px');
      var stage = section.firstElementChild, wrap = stage.firstElementChild;
      var cs = getComputedStyle(stage), room = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - 8;
      var extra = wrap.offsetHeight - room;
      if (extra > 0) fit = Math.max(.6, (maxH - extra) / maxH);
      track.style.setProperty('--track-h', Math.round(maxH * fit) + 'px');
      gap *= fit;
      step = Math.round(h * (w < 640 ? .6 : .5));
      section.style.height = (h + step * (n - 1)) + 'px';
      top0 = absTop(section);
      lastW = w; lastH = h;
    }

    /* pausa em cada pasta: o miolo de cada trecho de rolagem anda, as pontas ficam paradas */
    function settle(p) {
      var i = Math.floor(p), f = p - i;
      var t = Math.min(1, Math.max(0, (f - .2) / .6));
      return i + t * t * (3 - 2 * t);
    }
    function progress() {
      var y = window.pageYOffset || 0;
      return Math.min(n - 1, Math.max(0, (y - top0) / step));
    }

    function render() {
      raf = 0;
      if (!on) return;
      var raw = progress(), p = settle(raw), wide = window.innerWidth >= 640;
      items.forEach(function (it, i) {
        var o = i - p, a = Math.abs(o), sgn = o < 0 ? -1 : 1;
        var x = o * gap + sgn * Math.max(0, a - 1) * gap * -.18;
        var rot = -sgn * Math.min(a, 1) * (wide ? 34 : 26);
        var sc = (1 - Math.min(a, 2) * .1) * fit, z = -Math.min(a, 3) * 140;
        it.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,' + z.toFixed(1) + 'px) rotateY(' + rot.toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';
        it.style.opacity = a > 2.6 ? 0 : Math.min(1, 1 - Math.max(0, a - 1.6)).toFixed(3);
        it.style.filter = a < .02 ? 'none' : 'brightness(' + (1 - Math.min(a, 2) * .09).toFixed(3) + ')';
        it.style.zIndex = String(100 - Math.round(a * 10));
        it.style.visibility = a > 2.8 ? 'hidden' : '';
      });
      var cur = Math.round(p);
      if (cur !== active) setActive(cur);
      var d = dots[cur]; if (d) d.style.setProperty('--fill', (1 - Math.min(1, Math.abs(raw - cur) * 2)).toFixed(3));
    }
    function setActive(i) {
      active = i;
      items.forEach(function (it, k) {
        it.classList.toggle('is-active', k === i);
        it.setAttribute('aria-current', k === i ? 'true' : 'false');
      });
      dots.forEach(function (d, k) { d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      arrows[0].disabled = i === 0; arrows[1].disabled = i === n - 1;
      live.textContent = 'Serviço ' + (i + 1) + ' de ' + n + ': ' + $('.fd-title', items[i]).textContent;
    }
    function schedule() { if (!raf) raf = requestAnimationFrame(render); }

    function goTo(i) {
      i = Math.max(0, Math.min(n - 1, i));
      if (!on) return false;
      var y = top0 + i * step + 1;
      if (lenis) lenis.scrollTo(y, { duration: Math.min(1.6, .7 + Math.abs(i - active) * .18) });
      else window.scrollTo({ top: y, behavior: 'smooth' });
      return true;
    }

    function enable() {
      on = true;
      section.classList.add('is-flow');
      nav.hidden = false;
      items.forEach(function (it) { it.classList.add('is-visible', 'is-done'); });
      measure(); active = -1; render();
    }
    function disable() {
      on = false;
      section.classList.remove('is-flow');
      section.style.height = ''; nav.hidden = true;
      items.forEach(function (it) {
        it.style.cssText = it.style.cssText.replace(/(transform|opacity|filter|z-index|visibility|height):[^;]*;?/g, '');
        it.classList.remove('is-active'); it.removeAttribute('aria-current');
      });
    }
    function sync() {
      var want = canFlow();
      if (want && !on) enable();
      else if (!want && on) disable();
      else if (on && (window.innerWidth !== lastW || Math.abs(window.innerHeight - lastH) > 120)) { measure(); render(); }
    }

    window.addEventListener('scroll', schedule, { passive: true });
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(sync, 150); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (on) { measure(); render(); } });
    window.addEventListener('load', function () { if (on) { top0 = absTop(section); render(); } });

    /* clique numa pasta lateral: traz para o centro (em vez de abrir o pedido) */
    track.addEventListener('click', function (e) {
      if (!on) return;
      var it = e.target.closest('.svc-item');
      if (it && !it.classList.contains('is-active')) { e.preventDefault(); e.stopPropagation(); goTo(items.indexOf(it)); }
    }, true);
    dotsBox.addEventListener('click', function (e) { var d = e.target.closest('.svc-dot'); if (d) goTo(+d.getAttribute('data-i')); });
    arrows.forEach(function (b) { b.addEventListener('click', function () { goTo(active + +b.getAttribute('data-step')); }); });
    /* teclado: setas quando o foco está nos serviços; Tab numa pasta lateral traz ela para o centro */
    section.addEventListener('keydown', function (e) {
      if (!on || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(active + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(active - 1); }
    });
    track.addEventListener('focusin', function (e) {
      if (!on) return;
      var it = e.target.closest('.svc-item'), i = items.indexOf(it);
      if (i > -1 && i !== active) goTo(i);
    });
    /* celular: deslizar para o lado também troca de pasta */
    var sx = 0, sy = 0;
    track.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    track.addEventListener('touchend', function (e) {
      if (!on) return;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) goTo(active + (dx < 0 ? 1 : -1));
    }, { passive: true });

    sync();
    return { goTo: function (i) { return goTo(i); }, isOn: function () { return on; } };
  })();

  /* ---------- Voltar ao topo (aparece depois de rolar, anel de progresso) e aviso do WhatsApp ---------- */
  (function () {
    var topBtn = $('#toTop'), ring = $('.fab-ring', topBtn), waFab = $('#waFab'), hint = $('#waHint'), queued = false;
    function upd() {
      queued = false;
      var y = window.pageYOffset || 0, max = document.documentElement.scrollHeight - window.innerHeight;
      topBtn.classList.toggle('is-on', y > window.innerHeight * .6);
      ring.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(4) : '0');
    }
    window.addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
    topBtn.addEventListener('click', function () { setTimeout(function () { var h = $('.brand'); if (h) h.focus({ preventScroll: true }); }, 900); });

    var KEY = 'aura-wa-hint';
    var seen = false; try { seen = sessionStorage.getItem(KEY) === '1'; } catch (e) {}
    function hideHint() {
      if (hint.hidden) return;
      hint.classList.add('is-off');
      setTimeout(function () { hint.hidden = true; }, 400);
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    }
    function showHint() {
      if (seen || !hint.hidden) return;
      seen = true;
      hint.hidden = false; hint.classList.add('is-off');
      requestAnimationFrame(function () { requestAnimationFrame(function () { hint.classList.remove('is-off'); }); });
      waFab.classList.remove('is-pulse'); void waFab.offsetWidth; waFab.classList.add('is-pulse');
      setTimeout(hideHint, 7000);
    }
    $('.wa-hint-x', hint).addEventListener('click', hideHint);
    waFab.addEventListener('click', hideHint);
    /* mostra quando a pessoa chega aos serviços (momento em que costuma surgir a dúvida) */
    var svcSec = $('#servicos');
    if ('IntersectionObserver' in window && svcSec) {
      var wio = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { setTimeout(showHint, 1200); wio.disconnect(); }
      }, { threshold: .25 });
      wio.observe(svcSec);
    }
    /* pulso discreto a cada 20 s enquanto o aviso já foi visto */
    setInterval(function () {
      if (document.hidden || !hint.hidden) return;
      waFab.classList.remove('is-pulse'); void waFab.offsetWidth; waFab.classList.add('is-pulse');
    }, 20000);
  })();


})();
