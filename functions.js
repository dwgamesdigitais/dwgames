$(window).on('load', function () {

    // Move o banner 2 para dentro do holder-main-banner
    var $target = $('.main-banner .holder-main-banner');
    var $elementToMove = $('section.banner-2.banner_2-3');
    if ($target.length && $elementToMove.length) {
      $target.append($elementToMove);
    }
  
    // Adiciona classe de inicialização
    $('html').addClass('js-initialized');
  
    // --- Criação da Seção de Categorias em Destaque ---
    function criarCategoriesHighlight() {
      // Array com os dados dos jogos (imagens e links)
      var games = [
        {
          name: 'Call of Duty',
          image: 'https://dwgamesdigitais.github.io/dwgames/assets/gamescat/cod.png',
          alt: 'Call of Duty',
          link: 'https://dwgames.com.br/busca?q=call+of+duty'
        },
        {
          name: 'God of War',
          image: 'https://dwgamesdigitais.github.io/dwgames/assets/gamescat/gow.png',
          alt: 'God of War',
          link: 'https://dwgames.com.br/busca?q=god+of+war'
        },
        {
          name: 'FC 25',
          image: 'https://dwgamesdigitais.github.io/dwgames/assets/gamescat/fc.png',
          alt: 'FC 25',
          link: 'https://dwgames.com.br/busca?q=fc+25'
        },
        {
          name: 'Forza',
          image: 'https://dwgamesdigitais.github.io/dwgames/assets/gamescat/forza.png',
          alt: 'Forza',
          link: 'https://dwgames.com.br/busca?q=forza'
        },
        {
          name: 'Grand Theft Auto',
          image: 'https://dwgamesdigitais.github.io/dwgames/assets/gamescat/gta.png',
          alt: 'Grand Theft Auto',
          link: 'https://dwgames.com.br/busca?q=grand+theft+auto'
        },
        {
          name: 'UFC',
          image: 'https://dwgamesdigitais.github.io/dwgames/assets/gamescat/ufc.png',
          alt: 'UFC',
          link: 'https://dwgames.com.br/busca?q=ufc'
        },
        {
          name: 'Formula 1',
          image: 'https://dwgamesdigitais.github.io/dwgames/assets/gamescat/fone.png',
          alt: 'Formula 1',
          link: 'https://dwgames.com.br/busca?q=f1'
        }
      ];
  
      // Encontra o elemento .categories_highlight existente
      var $existingHighlight = $('.categories_highlight');
  
      if ($existingHighlight.length) {
        // Cria o novo container
        var $container = $('<div>', { 'class': 'container' });
  
        // Cria a seção de categorias
        var $categoriesSection = $('<div>', { 'class': 'categories-highlight' });
  
        // Cria os cards dos jogos
        $.each(games, function (index, game) {
          var $gameCard = $('<div>', { 'class': 'game-card' });
          var $gameLink = $('<a>', { 
            href: game.link, 
            title: game.name 
          });
          var $gameImage = $('<img>', {
            src: game.image,
            alt: game.alt
          });
  
          $gameLink.append($gameImage);
          $gameCard.append($gameLink);
          $categoriesSection.append($gameCard);
        });
  
        $container.append($categoriesSection);
  
        // Substitui o conteúdo existente
        $existingHighlight.empty().append($container);
      }
    }
  
    // --- Organização dos Banners ---
    requestAnimationFrame(function () {
      var $banner1 = $('.home .banner-1.banner_1-2');
      var $mainBanner = $('.home .main-banner');
  
      if ($banner1.length && $mainBanner.length) {
        $banner1.insertBefore($mainBanner);
      }
    });
  
    // --- Movimentação de Containers de Especificações (apenas desktop > 701px) ---
    if ($(window).width() > 701) {
      requestAnimationFrame(function () {
        var $containers = $('.product-specifications .container');
        var $containerToMove = $containers.eq(1); // segundo container
        var $containerToMoveFirst = $containers.eq(0); // primeiro container
        var $targetInfo = $('.main-product-content .main-product-info');
        var $mainProductImages = $('.main-product-images');
  
        // Move o segundo container para dentro de .main-product-info
        if ($containerToMove.length && $targetInfo.length) {
          $targetInfo.append($containerToMove);
        }
  
        // Move o primeiro container para dentro de .main-product-images
        if ($containerToMoveFirst.length && $mainProductImages.length) {
          $mainProductImages.append($containerToMoveFirst);
        }
      });
    }
  
    // --- Execução da criação das categorias ---
    requestAnimationFrame(function () {
      criarCategoriesHighlight();
    });
  
  // FAQ - Loja de Jogos
  // Array com as perguntas e respostas do FAQ
  var faqData = [
    {
      question: "Quais formas de pagamento vocês aceitam?",
      answer: "Aceitamos cartão de crédito, débito, Pix e boleto bancário."
    },
    {
      question: "Como recebo meu jogo após a compra?",
      answer: "Você receberá o seu jogo por e-mail logo após a confirmação do pagamento, lembre sempre de verificar o seu email, inclusive caixa de spam."
    },
    {
      question: "Os jogos são originais?",
      answer: "Sim. Todos os jogos vendidos são originais, são comprados direto da playstation store, com suporte vitalício da dw games 💚"
    },
    {
      question: "Posso comprar um jogo de PS4 e usar no PS5?",
      answer: "Não. Cada jogo comprado em nosso site é exclusivo para o console informado no momento da compra. Caso o jogo seja utilizado em outro console, ele não funcionará. Além disso, não realizamos troca de jogos, pois nossa logística não permite esse tipo de alteração :)."
    },
    {
      question: "Não recebi meu jogo. O que faço?",
      answer: "Verifique todo seu email inclusive caixa de spam. Caso não encontre, entre em contato pelo nosso suporte com o número do pedido."
    },
    {
      question: "Posso pedir reembolso?",
      answer: "Sim, desde que o jogo não tenha sido enviado. como se trata de produto digital (licença única), não é possível reembolso após o envio da conta com o jogo. A licença funciona como um gift card: uma vez enviada, já pode ser usada e não pode ser reutilizada."
    }
  ];
  
  // Função para criar o FAQ
  function criarFAQ() {
    // Cria o container principal do FAQ
    var $faqContainer = $('<div>', {
      'class': 'faq-container',
      id: 'faq-section'
    });
  
    // Título da seção
    var $faqTitle = $('<h2>', {
      'class': 'faq-title',
      text: 'FAQ (Perguntas frequentes)'
    });
  
    // Container das perguntas
    var $faqList = $('<div>', {
      'class': 'faq-list'
    });
  
    // Cria cada item do FAQ
    $.each(faqData, function (index, item) {
      var $faqItem = $('<div>', {
        'class': 'faq-item',
        'data-index': index
      });
  
      // Cabeçalho da pergunta
      var $faqHeader = $('<div>', {
        'class': 'faq-header'
      }).on('click', function () {
        toggleFAQ(index);
      });
  
      // Texto da pergunta
      var $faqQuestion = $('<h3>', {
        'class': 'faq-question',
        text: item.question
      });
  
      // Ícone de expansão
      var $faqIcon = $('<span>', {
        'class': 'faq-icon',
        html: '+'
      });
  
      $faqHeader.append($faqQuestion, $faqIcon);
  
      // Conteúdo da resposta
      var $faqContent = $('<div>', {
        'class': 'faq-content'
      });
  
      var $faqAnswer = $('<p>', {
        'class': 'faq-answer',
        text: item.answer
      });
  
      $faqContent.append($faqAnswer);
  
      // Monta o item
      $faqItem.append($faqHeader, $faqContent);
  
      // Adiciona à lista
      $faqList.append($faqItem);
    });
  
    // Monta o FAQ completo
    $faqContainer.append($faqTitle, $faqList);
  
    return $faqContainer;
  }
  
  // Função para alternar a exibição das respostas
  function toggleFAQ(index) {
    var $faqItem = $('.faq-item[data-index="' + index + '"]');
    var $faqContent = $faqItem.find('.faq-content');
    var $faqIcon = $faqItem.find('.faq-icon');
    var isOpen = $faqItem.hasClass('active');
  
    // Fecha todos os outros itens
    $('.faq-item').each(function () {
      var $item = $(this);
      $item.removeClass('active');
      $item.find('.faq-content').css('max-height', '0px');
      $item.find('.faq-icon').html('+');
    });
  
    // Abre o item clicado se não estava aberto
    if (!isOpen) {
      $faqItem.addClass('active');
      $faqContent.css('max-height', $faqContent.prop('scrollHeight') + 'px');
      $faqIcon.html('−');
    }
  }
  
  // Função para inserir o FAQ na página
  function inserirFAQ(tentativas) {
    tentativas = tentativas || 0;
  
    // Garante que não insere duplicado
    if ($('#faq-section').length) return;
  
    var $topRatingsSection = $('.home .top-ratings');
    var $footerSection = $('.footer');
  
    if ($topRatingsSection.length) {
      // Insere o FAQ antes da seção .home .top-ratings
      var $faqSection = criarFAQ();
      $faqSection.insertBefore($topRatingsSection);
    } else if ($footerSection.length) {
      // Se não existir .top-ratings, insere antes do .footer
      var $faqSectionFooter = criarFAQ();
      $faqSectionFooter.insertBefore($footerSection);
    } else if (tentativas < 10) {
      // Tenta novamente após um pequeno delay, até 10 vezes
      setTimeout(function () {
        inserirFAQ(tentativas + 1);
      }, 200);
    }
  }
  
  // Função para atualizar o FAQ (útil para modificar perguntas/respostas)
  function atualizarFAQ(novoFAQData) {
    // Remove o FAQ existente
    var $faqExistente = $('#faq-section');
    if ($faqExistente.length) {
      $faqExistente.remove();
    }
  
    // Atualiza os dados (substitui o conteúdo do array)
    faqData.length = 0;
    Array.prototype.push.apply(faqData, novoFAQData);
  
    // Recria o FAQ
    inserirFAQ();
  }
  
  // Função para adicionar uma nova pergunta ao FAQ
  function adicionarPergunta(pergunta, resposta) {
    faqData.push({
      question: pergunta,
      answer: resposta
    });
  
    // Recria o FAQ com a nova pergunta
    var $faqExistente = $('#faq-section');
    if ($faqExistente.length) {
      $faqExistente.remove();
    }
    inserirFAQ();
  }
  
  // Função para remover uma pergunta do FAQ
  function removerPergunta(index) {
    if (index >= 0 && index < faqData.length) {
      faqData.splice(index, 1);
  
      // Recria o FAQ sem a pergunta removida
      var $faqExistente = $('#faq-section');
      if ($faqExistente.length) {
        $faqExistente.remove();
      }
      inserirFAQ();
    }
  }
  
  // Inicializa o FAQ quando a página carregar (DOM pronto)
  $(document).ready(function () {
    setTimeout(function () {
      inserirFAQ();
    }, 100);
  });
  
  // Também tenta inserir quando a página estiver totalmente carregada
  $(window).on('load', function () {
    if (!$('#faq-section').length) {
      setTimeout(function () {
        inserirFAQ();
      }, 200);
    }
  });
  
  // Exporta as funções para uso externo (se necessário)
  window.FAQ = {
    criarFAQ: criarFAQ,
    inserirFAQ: inserirFAQ,
    atualizarFAQ: atualizarFAQ,
    adicionarPergunta: adicionarPergunta,
    removerPergunta: removerPergunta,
    toggleFAQ: toggleFAQ,
    faqData: faqData
  };
  
});
  
  // Adiciona a seção de comparação de preços após .home .collection-6
  // Tente até conseguir

  // Definição das variáveis e dados
  const leftImageUrl = 'https://dwgamesdigitais.github.io/dwgames/assets/banners/bfsix.png';
  const leftImageLink = 'https://www.dwgames.com.br/busca?q=BATTLEFIELD';
  const rightImageUrl = 'https://dwgamesdigitais.github.io/dwgames/assets/banners/crash.jpg';
  const rightImageLink = 'https://www.dwgames.com.br/busca?q=crash';
  const prices = [
    { value: 'R$ 10', link: '/busca?q=ps&max=10' },
    { value: 'R$ 20', link: '/busca?q=ps&max=20' },
    { value: 'R$ 30', link: '/busca?q=ps&max=30' },
    { value: 'R$ 40', link: '/busca?q=ps&max=40' },
    { value: 'R$ 50', link: '/busca?q=ps&max=50' },
    { value: 'R$ 100', link: '/busca?q=ps&max=100' },
    { value: 'R$ 200', link: '/busca?q=ps&max=200' },
    { value: 'R$ 300', link: '/busca?q=ps&max=300' }
  ];

  function PriceComparisonSection() {
    return `
      <div class="comparison-container">
        <div class="img-left">
          <a href="${leftImageLink}">
            <img src="${leftImageUrl}" alt="Battlefield 6">
          </a>
        </div>
        <div class="center-content">
          <h3>Compare jogos por faixa de preço</h3>
          <span>Escolha o valor e veja os jogos nesta faixa</span>
          <ul>
            ${prices.map(
              price =>
                `<li>
                  <a href="${price.link}">${price.value}</a>
                </li>`
            ).join('')}
          </ul>
        </div>
        <div class="img-right">
          <a href="${rightImageLink}">
            <img src="${rightImageUrl}" alt="Crash Bandicoot 4">
          </a>
        </div>
      </div>
    `;
  }

  // Função que tenta inserir até conseguir
  function tryInsertPriceComparison() {
    const $collection6 = $('.home .collection-6');
    if ($collection6.length > 0 && $('.comparison-container').length === 0) {
      const $comparisonSection = $(PriceComparisonSection());
      $collection6.after($comparisonSection);
      // Confirma se inseriu, senão tenta novamente
      if ($('.comparison-container').length === 0) {
        setTimeout(tryInsertPriceComparison, 300);
      }
    } else if ($('.comparison-container').length === 0) {
      // Se não achou o alvo, tenta novamente
      setTimeout(tryInsertPriceComparison, 300);
    }
  }

  // Tente até conseguir inserir quando o DOM estiver carregado
  $(document).ready(function() {
    tryInsertPriceComparison();
  });
  
  // Variáveis configuráveis
  const ctRumblePrice = 'R$ 143,91';
  const ctRumbleLink = 'https://www.dwgames.com.br/ghost-of-yotei-ps5-edicao-standard-midia-digital/p';
  
  // Gera o HTML do card com imagem para desktop e mobile
  function CrashTeamRumbleCard() {
    return `
      <a href="${ctRumbleLink}" class="ctrumble-card-link">
        <div class="ctrumble-card">
          <div class="price-yt-video">
            <div class="price-yt">
              <div>
                ${ctRumblePrice} <span>no pix</span>
              </div>
            </div>
            <div class="cta-yt-video">
              <span>
                Comprar agora <span>↗</span>
              </span>
            </div>
          </div>
        </div>
      </a>
    `;
  }
  
  // Exemplo de inserção do card na página usando jQuery
  // Altere o seletor conforme o local desejado
  function insertCrashTeamRumbleCard() {
    // Exemplo: insere no início do body
    $('.home .video .yt-video').append(CrashTeamRumbleCard());
  }
  
  // Chama a função ao carregar o DOM
  $(document).ready(function() {
    insertCrashTeamRumbleCard();
  });
  
  
  // --- Função modificada para BLACK NOVEMBER (Cupom tracejado + Moeda Laranja) ---
  function renderDWPromosHero() {
    return `
      <section class="dw-promos-hero black-november-theme">
      <!-- O estilo filter abaixo muda a cor da moeda de verde para laranja vivo -->
      <img class="percent-promo" src="https://dwgamesdigitais.github.io/dwgames/assets/banners/percent-promo.png" alt="Porcentagem DW Promo" style="filter: hue-rotate(-80deg) saturate(2) brightness(1.2);"/>
          <div class="append-promo-content">
        <div>
          <h1 style="color: #FF7300; font-size: 3rem; font-weight: 900; line-height: 1; margin-bottom: 15px; text-shadow: 2px 2px 10px rgba(255, 115, 0, 0.4);">
            BLACK NOVEMBER
          </h1>
          <p>
            O mês mais esperado do ano chegou! Bem-vindo à <span>BLACK NOVEMBER DW GAMES</span> — estoques limitados com o menor preço da história em jogos originais de PS4 e PS5.
          </p>
        </div>
        <div style="margin: 15px 0;">
          <!-- Estilo tracejado laranja da Black November -->
          <div class="coupon-promo" style="border: 2px dashed #FF7300; background-color: rgba(0, 0, 0, 0.6); padding: 12px 25px; border-radius: 8px; display: inline-block;">
            <span style="color: #FFFFFF; font-weight: 700; font-size: 1.1rem; letter-spacing: 0.5px;">
              JOGOS COM ATÉ <span style="color: #FF7300; font-weight: 900;">80% DE DESCONTO</span>
            </span>
          </div>
        </div>
        <div style="margin-top: 10px;">
          <div style="color: #FF7300; font-weight: bold; text-transform: uppercase;">Corra antes que o estoque acabe!</div>
          <div style="color: #FF7300;">↓</div>
        </div>
        </div>
      </section>
    `;
  }

  // Tente até conseguir inserir o conteúdo no local correto
  function tryInsertDWPromosHero(retries = 15, delay = 300) {
    var $holderResults = $('.promotion .holder-results');
    if ($holderResults.length && $holderResults.find('.dw-promos-hero').length === 0) {
      $holderResults.prepend(renderDWPromosHero());
      
    } else if (retries > 0) {
      setTimeout(function() {
        tryInsertDWPromosHero(retries - 1, delay);
      }, delay);
    }
  }

  $(document).ready(function() {
    tryInsertDWPromosHero();
  });
  

// Tente até conseguir inserir o bloco após .main-product-buy-button-holder
function tryInsertRatingTotal(retries = 12, delay = 250) {
  var $holder = $('.main-product-buy-button-holder');
  // Tentar apenas se ainda não inserido
  if ($holder.length && $('.rating-total').length === 0) {
    $holder.after(`
      <div class="rating-total">
          <a href="https://www.instagram.com/stories/highlights/18277528633168627/">
              <span>+1000 avaliações</span>
              <strong><span>Clique aqui</span> para ver os comentários de nossos clientes!</strong>
          </a>
      </div>
    `);
    return;
  }
  if (retries > 0) {
    setTimeout(function() {
      tryInsertRatingTotal(retries - 1, delay);
    }, delay);
  }
}

$(document).ready(function(){
  tryInsertRatingTotal();
});

  
  (function($){
    function tryInsertIconSearch(retries = 10, delay = 200) {
      if ($(window).width() >= 768) return;
      var $mini = $('.header-content .rkt-header-shopping-page-redirect');
      if ($mini.length && !$('.icon-search.i-s-header').length) {
        $mini.before('<div class="icon-search i-s-header" role="button" tabindex="0"></div>');
        $('.icon-search.i-s-header').on('click', function(){
          $('.holder-search').toggleClass('open');
        });
        return;
      }
      if (retries > 0) setTimeout(function(){ tryInsertIconSearch(retries - 1, delay); }, delay);
    }
  
    $(function(){ // DOM ready
      tryInsertIconSearch();
      // opcional: re-tentar ao redimensionar para mobile
      $(window).on('resize', function(){ if ($(window).width() < 768) tryInsertIconSearch(); });
    });
  })(jQuery);

  // Script para identificar opção Primária/Secundária e adicionar textos explicativos - com tentativas

  function tryInsertVariantHints(retries = 15, delay = 250) {
    var $holders = $('.holder-variant-button');
    if ($holders.length === 0) {
      if (retries > 0) {
        setTimeout(function () {
          tryInsertVariantHints(retries - 1, delay);
        }, delay);
      }
      return;
    }

    $holders.each(function () {
      var $holder = $(this);
      var $buttons = $holder.children('.variant-button');
      if ($buttons.length === 0) {
        // fallback: buscar descendentes
        $buttons = $holder.find('.variant-button');
      }
      $buttons.each(function () {
        var $btn = $(this);

        // O texto pode estar diretamente, ou dentro de um .text, ou até atributo title, ou texto puro do botão
        var btnText =
          $.trim($btn.find('.text').text()) ||
          $.trim($btn.attr('title')) ||
          $.trim($btn.text());

        // Normaliza para ascii para diminuir problemas com acento visual/exibir (caso class .text não existe)
        var normalized = btnText.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        // Verifica se já existe o p explicativo para evitar duplicar
        if ($btn.find('.variant-hint').length === 0) {
          if (/primaria/i.test(normalized)) {
            $btn.append('<p class="variant-hint" style="opacity:0.6; font-size:12px; margin:0;">Jogue em seu perfil</p>');
          } else if (/secundaria/i.test(normalized)) {
            $btn.append('<p class="variant-hint" style="opacity:0.6; font-size:12px; margin:0;">Jogue em nosso perfil</p>');
          }
        }
      });
    });
  }

  // Tenta ao carregar e também após mudanças no DOM
  $(function () {
    tryInsertVariantHints();
    // Re-tentar por eventuais mudanças AJAX ou quick add/reload
    var mo = new MutationObserver(function() {
      tryInsertVariantHints();
    });
    mo.observe(document.body, { childList: true, subtree: true });
  });


  $(function () {

    function inserirComoFunciona() {
        const $collection = $('.collection-10').first();

        if (!$collection.length) {
            return false;
        }

        if ($('.how-works').length) {
            return true;
        }

        $collection.before(`
            <div class="how-works">

                <div class="h-video">

                    <div class="h-title">
                        <p>VEJA COMO FUNCIONA</p>

                        <h3>
                            Seu próximo jogo está a poucos cliques.
                            <span>É rápido, fácil e seguro!</span>
                        </h3>
                    </div>

                    <div class="h-video-frame">
                        <iframe
                            src="https://www.youtube.com/embed/z9hRK_YRa8E"
                            title="Como comprar na DW Games"
                            frameborder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerpolicy="strict-origin-when-cross-origin"
                            allowfullscreen>
                        </iframe>
                    </div>

                </div>

                <div class="h-steps">

                    <div class="h-title">
                        <p>POR QUE COMPRAR NA</p>
                        <h3>DW Games?</h3>
                    </div>

                    <ul>

                        <li>
                            <strong>1</strong>

                            <div>
                                <span>Escolha o seu jogo</span>
                                <p>Encontre seu próximo título e adicione-o ao carrinho.</p>
                            </div>
                        </li>

                        <li>
                            <strong>2</strong>

                            <div>
                                <span>Faça o pagamento</span>
                                <p>Finalize sua compra em um ambiente seguro e protegido.</p>
                            </div>
                        </li>

                        <li>
                            <strong>3</strong>

                            <div>
                                <span>Receba os dados de acesso</span>
                                <p>Envio imediato após a compra.</p>
                            </div>
                        </li>

                        <li>
                            <strong>4</strong>

                            <div>
                                <span>Ative e comece a jogar</span>

                                <p>
                                    Siga as instruções, acesse seu jogo e
                                    <em>divirta-se!</em>
                                </p>
                            </div>
                        </li>

                    </ul>

                </div>

            </div>
        `);

        return true;
    }

    // Tenta inserir imediatamente caso a coleção já esteja disponível.
    if (inserirComoFunciona()) {
        return;
    }

    // Observa a página até a coleção ser carregada.
    const observer = new MutationObserver(function () {
        if (inserirComoFunciona()) {
            observer.disconnect();
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

});


// Remove os dados antigos de identificação exibidos pela plataforma.
// Executa em todas as páginas que carregam este arquivo, inclusive após AJAX.
(function () {
    'use strict';

    var padroes = [
        /Avenida\s+Dom\s+Lu[ií]s\s*,?\s*300\s*,?\s*CEP\s*:?\s*60160\s*[-–—]?\s*196\s*[-–—,]?\s*Aldeota\s*[-–—,]?\s*Fortaleza/gi,
        /(?:©\s*2026\s*)?(?:61\s*\.\s*662\s*\.\s*160\s*)?JANDERSON\s+DIAS\s+VIDAL\s+REGO(?:\s*[-–—,|]?\s*CNPJ\s*:?\s*61\s*\.?\s*662\s*\.?\s*160\s*\/?\s*0001\s*[-–—]?\s*90)?/gi,
        /(?:CNPJ\s*:?\s*)?61\s*\.?\s*662\s*\.?\s*160\s*\/?\s*0001\s*[-–—]?\s*90/gi
    ];

    function removerDados() {
        if (!document.body) return;

        // Mapeia o texto de volta aos seus nós para preservar links, ícones e HTML.
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
            acceptNode: function (node) {
                var parent = node.parentElement;
                return parent && !parent.closest('script, style, noscript, template, textarea, input, select, [contenteditable], svg') && node.data.trim()
                    ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
            }
        });
        var nodes = [], chunks = [], length = 0, node;
        while ((node = walker.nextNode())) {
            if (chunks.length) { chunks.push(' '); length++; }
            nodes.push({ node: node, start: length, end: length + node.data.length });
            chunks.push(node.data);
            length += node.data.length;
        }
        var text = chunks.join(''), ranges = [];
        padroes.forEach(function (pattern) {
            pattern.lastIndex = 0;
            var match;
            while ((match = pattern.exec(text))) {
                ranges.push([match.index, match.index + match[0].length]);
            }
        });
        if (!ranges.length) return;
        ranges.sort(function (a, b) { return a[0] - b[0]; });
        var merged = [];
        ranges.forEach(function (range) {
            var last = merged[merged.length - 1];
            if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
            else merged.push(range);
        });
        var index = 0;
        nodes.forEach(function (entry) {
            while (index < merged.length && merged[index][1] <= entry.start) index++;
            var original = entry.node.data, updated = '', cursor = 0;
            for (var j = index; j < merged.length && merged[j][0] < entry.end; j++) {
                var start = Math.max(0, merged[j][0] - entry.start);
                var end = Math.min(original.length, merged[j][1] - entry.start);
                updated += original.slice(cursor, start);
                cursor = end;
            }
            updated += original.slice(cursor);
            if (updated !== original) entry.node.data = updated;
        });
    }

    function iniciar() {
        removerDados();
        var pending = false;
        var observer = new MutationObserver(function () {
            if (pending) return;
            pending = true;
            requestAnimationFrame(function () {
                pending = false;
                removerDados();
            });
        });
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar, { once: true });
    else iniciar();
})();
