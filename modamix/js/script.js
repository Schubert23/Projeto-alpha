"use strict";
/* ModaMix — dados reais coletados da loja em 12/12/2026 (conhecimento.json).
   Foto real: troque o placeholder em fotoHTML() por <img src="..."> quando houver foto. */
var WHATS = "5521976239283";
var LOJA = "https://modamixrj.lojavirtualnuvem.com.br";
var PRODUTOS = [{"id": "chinelo-slide-nuvem", "nome": "Chinelo Slide Nuvem Confortável — Verão", "preco": 59.9, "categoria": "Calçados", "link": "https://modamixrj.lojavirtualnuvem.com.br/produtos/chinelo-slide-nuvem-confortavel-verao-1dw6z/", "cores": ["Marinho", "Preto", "Cor de Rosa", "Azul BB", "Lilás", "Marrom"], "tamanhos": ["27/28", "29/30", "31/32", "33/34", "35/36", "37/38", "39/40", "41/42"]}, {"id": "top-feminina-com-filete-colorido-ej-0013-p", "nome": "Top Feminina com Filete Colorido (EJ-0013-P)", "preco": 79.9, "categoria": "Feminino", "link": "https://modamixrj.lojavirtualnuvem.com.br/feminino-41mmo/"}, {"id": "body-ombro-unico-cor-azul", "nome": "Body Ombro Único Cor Azul", "preco": 69.9, "categoria": "Feminino", "link": "https://modamixrj.lojavirtualnuvem.com.br/feminino-41mmo/"}, {"id": "conjunto-blusa-moletom-c-calca-legging-rosa-cha-1495rc", "nome": "Conjunto Blusa Moletom C/ Calça Legging Rosa Chá (1495RC)", "preco": 119.9, "categoria": "Feminino", "link": "https://modamixrj.lojavirtualnuvem.com.br/feminino-41mmo/"}, {"id": "conjunto-jeans-hi-barbie-com-laco-festas-luxo-casual-0266jb", "nome": "Conjunto Jeans Hi Barbie Com Laço Festas Luxo Casual (0266JB)", "preco": 147.5, "categoria": "Feminino", "link": "https://modamixrj.lojavirtualnuvem.com.br/feminino-41mmo/"}, {"id": "vestido-longo-branco-renda-com-forro-e-bojo", "nome": "Vestido Longo Branco Renda com Forro e Bojo", "preco": 119.9, "categoria": "Feminino", "link": "https://modamixrj.lojavirtualnuvem.com.br/feminino-41mmo/"}, {"id": "regata-feminina-especial-tie-dye", "nome": "Regata Feminina Especial Tie Dye", "preco": 59.9, "categoria": "Feminino", "link": "https://modamixrj.lojavirtualnuvem.com.br/feminino-41mmo/"}, {"id": "blusa-manga-japonesa-estampa-flores-feeling", "nome": "Blusa Manga Japonesa Estampa Flores Feeling", "preco": 50.78, "categoria": "Feminino", "link": "https://modamixrj.lojavirtualnuvem.com.br/feminino-41mmo/"}, {"id": "blusa-branca-feminina-de-um-ombro-com-franzido-lateral", "nome": "Blusa Branca Feminina de um Ombro com Franzido Lateral", "preco": 50.0, "categoria": "Feminino", "link": "https://modamixrj.lojavirtualnuvem.com.br/feminino-41mmo/"}, {"id": "body-feminino-nude-segunda-pele-com-bojo-e-alca-regulavel", "nome": "Body Feminino Nude Segunda Pele com Bojo e Alça Regulável", "preco": 37.5, "categoria": "Feminino", "link": "https://modamixrj.lojavirtualnuvem.com.br/feminino-41mmo/"}, {"id": "bermuda-agua-c-bolso-20-low-down", "nome": "Bermuda Água c/ bolso 20\" Low Down", "preco": 89.9, "categoria": "Masculino", "link": "https://modamixrj.lojavirtualnuvem.com.br/masculino-1xedo/"}, {"id": "bermuda-jeans-faos", "nome": "Bermuda Jeans Faos", "preco": 133.15, "categoria": "Masculino", "link": "https://modamixrj.lojavirtualnuvem.com.br/masculino-1xedo/"}, {"id": "camiseta-brasil-dry-fit-amarela-e-azul", "nome": "Camiseta Brasil Dry Fit Amarela e Azul", "preco": 74.75, "categoria": "Masculino", "link": "https://modamixrj.lojavirtualnuvem.com.br/masculino-1xedo/"}, {"id": "essager-carregador-magnetico-sem-fio-para-iwatch-apple-watch", "nome": "Essager Carregador Magnético Sem Fio para iWatch Apple Watch 10 9 8 7 6 5 4 3 2 SE", "preco": 62.98, "categoria": "Acessórios", "link": "https://modamixrj.lojavirtualnuvem.com.br/acessorios-1dmvn/"}, {"id": "capa-capinha-anti-impacto-galaxy-para-a01-transparente-lindo", "nome": "Capa Capinha Anti Impacto Galaxy para a01 transparente lindo", "preco": 25.0, "categoria": "Acessórios", "link": "https://modamixrj.lojavirtualnuvem.com.br/acessorios-1dmvn/"}, {"id": "cabo-usb-3-em-1-com-luz-led-brilhante-nnbili-para-samsung-ga", "nome": "Cabo USB 3 em 1 com luz LED brilhante NNBILI para Samsung Galaxy S24 Ultra S23 A55 A54 A34 A14 Xiaomi", "preco": 33.5, "categoria": "Acessórios", "link": "https://modamixrj.lojavirtualnuvem.com.br/acessorios-1dmvn/"}, {"id": "lenovo-lp5-fones-sem-fio-bluetooth-5-0-tws-fones-de-ouvido-i", "nome": "Lenovo-LP5 Fones Sem Fio Bluetooth 5.0 TWS Fones de Ouvido Intra-auriculares Com Microfone", "preco": 31.48, "categoria": "Acessórios", "link": "https://modamixrj.lojavirtualnuvem.com.br/acessorios-1dmvn/"}, {"id": "relogio-inteligente-2024-bluetooth-chamada-musica-2-01-full-", "nome": "Relógio inteligente 2024 bluetooth chamada música 2.01 full touch", "preco": 54.28, "categoria": "Acessórios", "link": "https://modamixrj.lojavirtualnuvem.com.br/acessorios-1dmvn/"}, {"id": "brinco-trio-estrela-ponto-de-luz-02024722", "nome": "Brinco Trio Estrela Ponto de Luz (02024722)", "preco": 62.5, "categoria": "Acessórios", "link": "https://modamixrj.lojavirtualnuvem.com.br/acessorios-1dmvn/"}, {"id": "pulseira-trevo-negro-03049336", "nome": "Pulseira Trevo Negro (03049336)", "preco": 124.75, "categoria": "Acessórios", "link": "https://modamixrj.lojavirtualnuvem.com.br/acessorios-1dmvn/"}, {"id": "bolsa-termica-feminina-trabalho-academia-viagem-fitness-04-0", "nome": "Bolsa Térmica Feminina Trabalho Academia Viagem Fitness (04.03 - Bolsa Fitness pai)", "preco": 74.75, "categoria": "Acessórios", "link": "https://modamixrj.lojavirtualnuvem.com.br/acessorios-1dmvn/"}, {"id": "bolsa-tiracolo-medio-c-alca-ajustavel-varias-cores-luxo-1948", "nome": "Bolsa Tiracolo Médio C/ Alça Ajustável Varias Cores Luxo (1948VC)", "preco": 112.5, "categoria": "Acessórios", "link": "https://modamixrj.lojavirtualnuvem.com.br/acessorios-1dmvn/"}, {"id": "lige-relogio-inteligente-para-homens-e-mulheres-carregamento", "nome": "LIGE-Relógio inteligente para homens e mulheres, carregamento sem fio Smartwatch, chamadas Bluetooth", "preco": 240.5, "categoria": "Acessórios", "link": "https://modamixrj.lojavirtualnuvem.com.br/acessorios-1dmvn/"}, {"id": "relogio-masculino-de-luxo-ultrafino-de-marca-top-relogio-de-", "nome": "Relógio Masculino de Luxo Ultrafino de Marca Top - Relógio de Pulso Masculino", "preco": 54.5, "categoria": "Acessórios", "link": "https://modamixrj.lojavirtualnuvem.com.br/acessorios-1dmvn/"}, {"id": "oculos-aviador", "nome": "Óculos de sol aviador preto fosco", "preco": 41.68, "categoria": "Acessórios", "link": "https://modamixrj.lojavirtualnuvem.com.br/acessorios-1dmvn/"}];

function norm(s){return (s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
function brl(v){return "R$ " + v.toFixed(2).replace(".", ",");}
function precoPix(v){return Math.round(v * 95) / 100;}

function filtrar(produtos, categoria, busca){
  var q = norm(busca).trim();
  return produtos.filter(function(p){
    if (categoria && categoria !== "Todas" && p.categoria !== categoria) return false;
    if (q && norm(p.nome + " " + p.categoria).indexOf(q) < 0) return false;
    return true;
  });
}

/* Carrinho: {id: quantidade} */
function adicionar(carrinho, id){ carrinho[id] = (carrinho[id] || 0) + 1; return carrinho; }
function alterarQtd(carrinho, id, delta){
  carrinho[id] = (carrinho[id] || 0) + delta;
  if (carrinho[id] <= 0) delete carrinho[id];
  return carrinho;
}
function remover(carrinho, id){ delete carrinho[id]; return carrinho; }
function itensDoCarrinho(carrinho, produtos){
  return Object.keys(carrinho).map(function(id){
    var p = produtos.filter(function(x){ return x.id === id; })[0];
    return p ? { produto: p, qtd: carrinho[id], subtotal: p.preco * carrinho[id] } : null;
  }).filter(Boolean);
}
function totalCarrinho(carrinho, produtos){
  return itensDoCarrinho(carrinho, produtos).reduce(function(s, i){ return s + i.subtotal; }, 0);
}
function qtdCarrinho(carrinho){
  return Object.keys(carrinho).reduce(function(s, id){ return s + carrinho[id]; }, 0);
}
function linkPedidoWhats(carrinho, produtos){
  var itens = itensDoCarrinho(carrinho, produtos);
  if (!itens.length) return "https://wa.me/" + WHATS + "?text=" + encodeURIComponent("Olá! Quero ajuda pra escolher na ModaMix.");
  var linhas = itens.map(function(i){
    return "• " + i.qtd + "x " + i.produto.nome + " — " + brl(i.subtotal);
  });
  var total = totalCarrinho(carrinho, produtos);
  var msg = "Olá! Quero fazer este pedido na ModaMix:\n" + linhas.join("\n") +
    "\nTotal: " + brl(total) + " (no Pix: " + brl(precoPix(total)) + ")" +
    "\nPode me passar o frete pelo meu CEP e como pagar?";
  return "https://wa.me/" + WHATS + "?text=" + encodeURIComponent(msg);
}
function validarWhats(numero){
  var d = (numero || "").replace(/\D/g, "");
  if (d.length >= 12 && d.indexOf("55") === 0) d = d.slice(2);
  if (d.length < 10 || d.length > 11) return null;
  var ddd = parseInt(d.slice(0, 2), 10);
  if (ddd < 11 || ddd > 99) return null;
  if (/^(\d)\1+$/.test(d)) return null;
  if (d.length === 11 && d[2] !== "9") return null;
  return d;
}
function linkCadastroPromo(nome, whatsFormatado){
  var msg = "Quero receber promoções da ModaMix! Nome: " + nome + ", WhatsApp: " + whatsFormatado +
    ". Autorizo receber promoções e cupons.";
  return "https://wa.me/" + WHATS + "?text=" + encodeURIComponent(msg);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { PRODUTOS: PRODUTOS, filtrar: filtrar, adicionar: adicionar, alterarQtd: alterarQtd,
    remover: remover, totalCarrinho: totalCarrinho, qtdCarrinho: qtdCarrinho,
    linkPedidoWhats: linkPedidoWhats, validarWhats: validarWhats, linkCadastroPromo: linkCadastroPromo,
    precoPix: precoPix, brl: brl };
}

if (typeof document !== "undefined") {
  var GRADIENTES = {
    "Feminino": "linear-gradient(140deg,#0f9d58,#35c47c)",
    "Masculino": "linear-gradient(140deg,#0b6e4f,#0f9d58)",
    "Acessórios": "linear-gradient(140deg,#12805c,#2fbf71)",
    "Calçados": "linear-gradient(140deg,#0b8043,#7ed957)"
  };
  var carrinho = {};
  var categoriaAtual = "Todas";
  var grid = document.getElementById("grid");
  var buscaEl = document.getElementById("busca");
  var resultadoEl = document.getElementById("resultado");
  var vazioEl = document.getElementById("vazio");

  function fotoHTML(p){
    var inicial = p.nome.replace(/^[^A-Za-zÀ-ÿ]+/, "").charAt(0).toUpperCase() || "M";
    return '<div class="card-foto" style="background:' + (GRADIENTES[p.categoria] || GRADIENTES["Acessórios"]) +
      '" aria-hidden="true">' + inicial + '<small>foto em breve · ver na loja</small></div>';
  }
  function cardHTML(p){
    var variacoes = "";
    if (p.cores && p.tamanhos) {
      variacoes = '<p class="card-var">' + p.cores.join(", ") + "<br>Tamanhos " +
        p.tamanhos[0] + " a " + p.tamanhos[p.tamanhos.length - 1] + "</p>";
    }
    return '<article class="card">' + fotoHTML(p) +
      '<div class="card-corpo"><span class="card-cat">' + p.categoria + "</span>" +
      '<h3 class="card-nome">' + p.nome + "</h3>" + variacoes +
      '<p class="card-preco">' + brl(p.preco) + '</p>' +
      '<p class="card-pix">Pix ' + brl(precoPix(p.preco)) + " (5% off)</p>" +
      '<div class="card-acoes"><button class="btn-add" data-add="' + p.id + '">Adicionar ao carrinho</button>' +
      '<a class="btn-loja" href="' + p.link + '" target="_blank" rel="noopener">Ver na loja oficial</a></div>' +
      "</div></article>";
  }
  function renderCatalogo(){
    var lista = filtrar(PRODUTOS, categoriaAtual, buscaEl.value);
    grid.innerHTML = lista.map(cardHTML).join("");
    resultadoEl.textContent = lista.length + (lista.length === 1 ? " produto" : " produtos") +
      (categoriaAtual !== "Todas" ? " em " + categoriaAtual : "");
    vazioEl.hidden = lista.length > 0;
    grid.querySelectorAll("[data-add]").forEach(function(btn){
      btn.addEventListener("click", function(){
        adicionar(carrinho, btn.getAttribute("data-add"));
        renderCarrinho();
        abrirDrawer();
      });
    });
  }
  function renderCarrinho(){
    document.getElementById("cartCount").textContent = qtdCarrinho(carrinho);
    var itens = itensDoCarrinho(carrinho, PRODUTOS);
    var box = document.getElementById("drawerItens");
    if (!itens.length) {
      box.innerHTML = '<p class="carrinho-vazio">Carrinho vazio por enquanto.<br>Que tal o chinelo nuvem? 🩴</p>';
    } else {
      box.innerHTML = itens.map(function(i){
        return '<div class="item"><div><p class="item-nome">' + i.produto.nome + "</p>" +
          '<p class="item-preco">' + brl(i.produto.preco) + " cada · subtotal " + brl(i.subtotal) + "</p>" +
          '<button class="item-remover" data-remover="' + i.produto.id + '">remover</button></div>' +
          '<div class="item-qtd"><button data-menos="' + i.produto.id + '" aria-label="Diminuir">−</button>' +
          "<strong>" + i.qtd + '</strong><button data-mais="' + i.produto.id + '" aria-label="Aumentar">+</button></div></div>';
      }).join("");
      box.querySelectorAll("[data-mais]").forEach(function(b){ b.addEventListener("click", function(){ alterarQtd(carrinho, b.getAttribute("data-mais"), 1); renderCarrinho(); }); });
      box.querySelectorAll("[data-menos]").forEach(function(b){ b.addEventListener("click", function(){ alterarQtd(carrinho, b.getAttribute("data-menos"), -1); renderCarrinho(); }); });
      box.querySelectorAll("[data-remover]").forEach(function(b){ b.addEventListener("click", function(){ remover(carrinho, b.getAttribute("data-remover")); renderCarrinho(); }); });
    }
    var total = totalCarrinho(carrinho, PRODUTOS);
    document.getElementById("cartTotal").textContent = brl(total);
    document.getElementById("cartPix").textContent = total > 0 ? "· Pix " + brl(precoPix(total)) : "";
    document.getElementById("finalizarWhats").href = linkPedidoWhats(carrinho, PRODUTOS);
  }
  var drawer = document.getElementById("drawer");
  var overlay = document.getElementById("overlay");
  function abrirDrawer(){ drawer.classList.add("aberto"); drawer.setAttribute("aria-hidden", "false"); overlay.hidden = false; }
  function fecharDrawer(){ drawer.classList.remove("aberto"); drawer.setAttribute("aria-hidden", "true"); overlay.hidden = true; }
  document.getElementById("cartBtn").addEventListener("click", abrirDrawer);
  document.getElementById("drawerFechar").addEventListener("click", fecharDrawer);
  overlay.addEventListener("click", fecharDrawer);

  function selecionarCategoria(cat){
    categoriaAtual = cat;
    document.querySelectorAll("#filtros .chip").forEach(function(c){
      c.classList.toggle("ativo", c.getAttribute("data-cat") === cat);
    });
    renderCatalogo();
  }
  document.querySelectorAll("#filtros .chip").forEach(function(chip){
    chip.addEventListener("click", function(){ selecionarCategoria(chip.getAttribute("data-cat")); });
  });
  document.querySelectorAll("[data-cat-link]").forEach(function(a){
    a.addEventListener("click", function(){ selecionarCategoria(a.getAttribute("data-cat-link")); fecharMenu(); });
  });
  buscaEl.addEventListener("input", renderCatalogo);

  var nav = document.getElementById("nav");
  var menuBtn = document.getElementById("menuBtn");
  function fecharMenu(){ nav.classList.remove("aberta"); menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", function(){
    var aberta = nav.classList.toggle("aberta");
    menuBtn.setAttribute("aria-expanded", String(aberta));
  });
  nav.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", fecharMenu); });

  document.getElementById("promoForm").addEventListener("submit", function(ev){
    ev.preventDefault();
    var nome = document.getElementById("promoNome").value.trim();
    var whats = validarWhats(document.getElementById("promoWhats").value);
    var optin = document.getElementById("promoOptin").checked;
    var erro = document.getElementById("promoErro");
    if (!nome) { erro.textContent = "Me fala seu nome pra cadastrar. 🙂"; return; }
    if (!whats) { erro.textContent = "Confere o WhatsApp: precisa do DDD + número (ex.: 21 98765-4321)."; return; }
    if (!optin) { erro.textContent = "Marca a autorização pra gente poder te mandar as promoções."; return; }
    erro.textContent = "";
    var formatado = "(" + whats.slice(0, 2) + ") " + whats.slice(2, whats.length - 4) + "-" + whats.slice(-4);
    window.open(linkCadastroPromo(nome, formatado), "_blank", "noopener");
  });

  renderCatalogo();
  renderCarrinho();
}
