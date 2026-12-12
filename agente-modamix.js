(function(){var st=document.createElement('style');st.textContent='\n#mm-btn{position:fixed;left:1rem;bottom:1rem;z-index:99998;background:#0b8043;color:#fff;border:2px solid #b7e1cd;padding:.85rem 1.05rem;border-radius:999px;font-weight:800;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.35);font-family:system-ui,sans-serif;font-size:.95rem}\n#mm-chat{position:fixed;left:1rem;bottom:4.6rem;z-index:99999;width:min(360px,calc(100vw - 2rem));max-height:min(560px,calc(100vh - 6rem));display:none;flex-direction:column;background:#fff;color:#123524;border-radius:16px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.4);font-family:system-ui,sans-serif}\n#mm-chat.aberto{display:flex}\n#mm-topo{background:linear-gradient(135deg,#0b8043,#0f9d58);color:#fff;padding:.85rem 1rem;font-weight:800;display:flex;justify-content:space-between;align-items:center}\n#mm-topo small{display:block;font-weight:600;opacity:.9}\n#mm-topo button{background:none;border:0;color:#fff;font-size:1.2rem;cursor:pointer}\n#mm-msgs{padding:1rem;overflow-y:auto;display:flex;flex-direction:column;gap:.6rem;background:#eaf7ef;flex:1;min-height:220px}\n.mm-msg{max-width:87%;padding:.65rem .85rem;border-radius:14px;line-height:1.4;font-size:.95rem;white-space:pre-wrap;word-break:break-word}\n.mm-bot{background:#fff;align-self:flex-start;border:1px solid #cdeeda}\n.mm-user{background:#0f9d58;color:#fff;align-self:flex-end}\n.mm-msg a{color:#0b8043;font-weight:800}\n.mm-chips{display:flex;flex-wrap:wrap;gap:.4rem}\n.mm-chip{background:#dcf5e6;border:1px solid #0f9d58;color:#0b5c31;border-radius:999px;padding:.4rem .7rem;cursor:pointer;font-size:.85rem;font-weight:700}\n#mm-form{display:flex;gap:.5rem;padding:.7rem;background:#fff;border-top:1px solid #d7ecdf}\n#mm-input{flex:1;border:1px solid #b9dcc6;border-radius:999px;padding:.65rem .9rem;font-size:1rem;min-width:0}\n#mm-enviar{background:#0f9d58;color:#fff;border:0;border-radius:999px;padding:.65rem 1rem;font-weight:800;cursor:pointer}\n';document.head.appendChild(st);var d=document.createElement('div');d.innerHTML='\n<button id="mm-btn" type="button" aria-label="Abrir assistente da ModaMix">🤖 Pergunte ao assistente</button>\n<div id="mm-chat" role="dialog" aria-label="Assistente ModaMix">\n<div id="mm-topo"><div>Assistente ModaMix<small>Ajudo você a escolher 💚</small></div><button id="mm-fechar" type="button" aria-label="Fechar">✕</button></div>\n<div id="mm-msgs"></div>\n<form id="mm-form"><input id="mm-input" autocomplete="off" placeholder="Ex.: chinelo 37/38, frete, troca..."><button id="mm-enviar" type="submit">Enviar</button></form>\n</div>\n';document.body.appendChild(d);})();

(function(){
"use strict";
var LOJA="https://modamixrj.lojavirtualnuvem.com.br",WA="https://wa.me/5521976239283";
var CATS=[["Feminino",LOJA+"/feminino-41mmo/"],["Masculino",LOJA+"/masculino-1xedo/"],["Acessórios",LOJA+"/acessorios-1dmvn/"],["Calçados",LOJA+"/calcados-119jh/"]];
/* [nome, preco, categoria, linkDireto] — base real 2026-12-12; valor final é o da loja no fechamento */
var P=[["Chinelo Slide Nuvem Confortável — Verão",59.9,3,"https://modamixrj.lojavirtualnuvem.com.br/produtos/chinelo-slide-nuvem-confortavel-verao-1dw6z/"],["Top Feminina com Filete Colorido (EJ-0013-P)",79.9,0,""],["Body Ombro Único Cor Azul",69.9,0,""],["Conjunto Blusa Moletom C/ Calça Legging Rosa Chá (1495RC)",119.9,0,""],["Conjunto Jeans Hi Barbie Com Laço Festas Luxo Casual (0266JB)",147.5,0,""],["Vestido Longo Branco Renda com Forro e Bojo",119.9,0,""],["Regata Feminina Especial Tie Dye",59.9,0,""],["Blusa Manga Japonesa Estampa Flores Feeling",50.78,0,""],["Blusa Branca Feminina de um Ombro com Franzido Lateral",50.0,0,""],["Body Feminino Nude Segunda Pele com Bojo e Alça Regulável",37.5,0,""],["Bermuda Água c/ bolso 20\" Low Down",89.9,1,""],["Bermuda Jeans Faos",133.15,1,""],["Camiseta Brasil Dry Fit Amarela e Azul",74.75,1,""],["Essager Carregador Magnético Sem Fio para iWatch Apple Watch 10 9 8 7 6 5 4 3 2 SE",62.98,2,""],["Capa Capinha Anti Impacto Galaxy para a01 transparente lindo",25.0,2,""],["Cabo USB 3 em 1 com luz LED brilhante NNBILI para Samsung Galaxy S24 Ultra S23 A55 A54 A34 A14 Xiaomi",33.5,2,""],["Lenovo-LP5 Fones Sem Fio Bluetooth 5.0 TWS Fones de Ouvido Intra-auriculares Com Microfone",31.48,2,""],["Relógio inteligente 2024 bluetooth chamada música 2.01 full touch",54.28,2,""],["Brinco Trio Estrela Ponto de Luz (02024722)",62.5,2,""],["Pulseira Trevo Negro (03049336)",124.75,2,""],["Bolsa Térmica Feminina Trabalho Academia Viagem Fitness (04.03 - Bolsa Fitness pai)",74.75,2,""],["Bolsa Tiracolo Médio C/ Alça Ajustável Varias Cores Luxo (1948VC)",112.5,2,""],["LIGE-Relógio inteligente para homens e mulheres, carregamento sem fio Smartwatch, chamadas Bluetooth",240.5,2,""],["Relógio Masculino de Luxo Ultrafino de Marca Top - Relógio de Pulso Masculino",54.5,2,""],["Óculos de sol aviador preto fosco",41.68,2,""]];
function norm(s){return (s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
function brl(v){return "R$ "+v.toFixed(2).replace(".",",");}
function pix(v){return Math.round(v*95)/100;}
function linkP(p){return p[3]||CATS[p[2]][1];}
function linha(p){return "• "+p[0]+" — "+brl(p[1])+" (Pix "+brl(pix(p[1]))+")\n"+linkP(p);}
function wa(txt){return WA+"?text="+encodeURIComponent(txt||"Olá! Preciso de ajuda na ModaMix.");}
var CHIPS=["Me ajuda a escolher","Receber promoções 🎁","Chinelo nuvem","Frete e retirada","Troca","Falar com humano"];
/* Cadastro de promoções: sem backend; dados só na sessão do chat, conclusão pelo wa.me */
function validarWhats(txt){
  var d=(txt||"").replace(/\D/g,"");
  if((d.length===12||d.length===13)&&d.indexOf("55")===0)d=d.slice(2);
  if(d.length!==10&&d.length!==11)return null;
  if(/^(\d)\1+$/.test(d))return null;
  var ddd=parseInt(d.slice(0,2),10);
  if(ddd<11||ddd>99)return null;
  if(d.length===11&&d.charAt(2)!=="9")return null;
  if(d.length===10&&"2345".indexOf(d.charAt(2))<0)return null;
  return d;
}
function formatarWhats(d){
  return d.length===11?"("+d.slice(0,2)+") "+d.slice(2,7)+"-"+d.slice(7):"("+d.slice(0,2)+") "+d.slice(2,6)+"-"+d.slice(6);
}
function resp(t,e){return {texto:t,estado:e||{},chips:CHIPS};}
function buscar(q){
  var palavras=norm(q).split(/[^a-z0-9]+/).filter(function(w){return w.length>2&&["quanto","custa","preco","valor","tem","quero","produto","pix"].indexOf(w)<0;});
  var achados=P.map(function(p){var n=norm(p[0]);var s=0;palavras.forEach(function(w){if(n.indexOf(w)>=0)s++;});return [s,p];}).filter(function(x){return x[0]>0;}).sort(function(a,b){return b[0]-a[0]||a[1][1]-b[1][1];});
  return achados.map(function(x){return x[1];});
}
function recomendar(e){
  var lista=P.filter(function(p){return e.cat==null||p[2]===e.cat;});
  if(e.orcamento)lista=lista.filter(function(p){return p[1]<=e.orcamento;});
  lista=lista.sort(function(a,b){return a[1]-b[1];}).slice(0,3);
  if(!lista.length)return resp("Não achei produto nessa faixa na base da loja. Quer ver outras opções ou falar com humano no WhatsApp (21) 97623-9283?\n"+wa(),{});
  var extra="";
  if(e.cat===3||lista.some(function(p){return norm(p[0]).indexOf("chinelo")>=0;}))extra="\nChinelo: cores Marinho, Preto, Cor de Rosa, Azul BB, Lilás e Marrom; tamanhos 27/28 a 41/42."+(e.tamanho?" Você pediu "+e.tamanho+" — confirme a disponibilidade na página do produto, pois não tenho estoque ao vivo.":"");
  return resp("Separei pra você"+(e.quem?" ("+e.quem+")":"")+":\n"+lista.map(linha).join("\n")+extra+"\nValor final é o da loja no fechamento. Quer ajuda com tamanho/cor ou frete?",{});
}
function responder(texto,estado){
  var e=estado||{},q=norm(texto),orig=(texto||"").trim();
  if(/\b(cartao|cpf|senha|cvv|dados bancarios)\b/.test(q))return resp("Por segurança, nunca envie cartão, CPF ou senha por aqui. O pagamento é feito só no fechamento seguro da loja. Precisa de ajuda com algum produto?",e);
  if(e.etapa==="promo_nome"||e.etapa==="promo_whats"||e.etapa==="promo_optin"){
    if(/^(cancelar|sair|parar|desistir)\b/.test(q))return resp("Cadastro cancelado, sem problema. Se mudar de ideia, é só tocar em “Receber promoções 🎁”. Quer ajuda com algum produto?",{});
  }
  if(e.etapa==="promo_nome"){
    var nome=orig.replace(/\s+/g," ");
    if(nome.replace(/[^A-Za-zÀ-ÿ]/g,"").length<2||/\d{4,}/.test(nome))return {texto:"Me fala só seu nome, por favor (ex.: Maria Silva). Não precisa de CPF nem documento.",estado:e,chips:["Cancelar"]};
    e.promoNome=nome;e.etapa="promo_whats";
    return {texto:"Prazer, "+nome.split(" ")[0]+"! Qual é o seu WhatsApp com DDD? Ex.: (21) 98765-4321",estado:e,chips:["Cancelar"]};
  }
  if(e.etapa==="promo_whats"){
    var num=validarWhats(orig);
    if(!num)return {texto:"Esse número não parece um WhatsApp brasileiro válido. Confere o DDD e digita de novo, ex.: (21) 98765-4321. Não envie CPF nem cartão, tá?",estado:e,chips:["Cancelar"]};
    e.promoWhats=formatarWhats(num);e.etapa="promo_optin";
    return {texto:"Anotei: "+e.promoNome+", WhatsApp "+e.promoWhats+".\nPosso te mandar promoções, cupons e novidades nesse WhatsApp?",estado:e,chips:["Sim, autorizo ✅","Não, obrigado"]};
  }
  if(e.etapa==="promo_optin"){
    if(/^(nao|nunca|recuso|negativo)\b/.test(q)||/nao (quero|autorizo|aceito)/.test(q))return resp("Tudo bem, não vou te mandar promoções e nada foi cadastrado. Quer ajuda pra escolher algum produto?",{});
    if(/\b(sim|autorizo|aceito|pode|quero|ok)\b/.test(q)){
      var msg="Quero receber promoções da ModaMix! Nome: "+e.promoNome+", WhatsApp: "+e.promoWhats+". Autorizo receber promoções e cupons.";
      return resp("Quase lá, "+e.promoNome.split(" ")[0]+"! 🎁\nPra concluir o cadastro, toque no link abaixo e envie a mensagem já preenchida no nosso WhatsApp (21) 97623-9283:\n"+wa(msg)+"\nÉ só tocar e enviar — aí você passa a receber promoções, cupons e novidades da ModaMix.",{});
    }
    return {texto:"Só pra confirmar: posso te mandar promoções, cupons e novidades no WhatsApp "+e.promoWhats+"?",estado:e,chips:["Sim, autorizo ✅","Não, obrigado"]};
  }
  if(/receber promo|cadastr|quero promo|promocoes|cupom|novidades/.test(q))return {texto:"Boa! 🎁 Pra receber promoções, cupons e novidades da ModaMix no WhatsApp, me fala seu nome:",estado:{etapa:"promo_nome"},chips:["Cancelar"]};
  if(e.etapa==="quem"){
    e.quem=orig;
    if(/mulher|femin|menina|ela|mae|esposa|namorada/.test(q))e.cat=0;
    else if(/homem|mascul|menino|ele|pai|marido|namorado/.test(q))e.cat=1;
    else if(/acessorio|relogio|oculos|bolsa|brinco|pulseira/.test(q))e.cat=2;
    else if(/calcado|chinelo|pe\b/.test(q))e.cat=3;
    e.etapa="orcamento";
    return {texto:"Legal! E quanto você quer gastar mais ou menos? Ex.: até 60, até 100, sem limite.",estado:e,chips:["Até R$ 60","Até R$ 100","Sem limite"]};
  }
  if(e.etapa==="orcamento"){
    var m=q.match(/(\d+[.,]?\d*)/);e.orcamento=/sem limite|qualquer/.test(q)?null:(m?parseFloat(m[1].replace(",",".")):null);
    e.etapa="tamanho";
    return {texto:"Qual tamanho ou cor você procura? Se não souber, escreve “não sei”.",estado:e,chips:["Não sei","35/36","37/38","39/40","Preto"]};
  }
  if(e.etapa==="tamanho"){e.tamanho=/nao sei/.test(q)?"":orig;return recomendar(e);}
  if(/ajuda a escolher|me ajuda|nao sei o que|presente|recomenda|sugere/.test(q))return {texto:"Claro! Pra quem é a compra? Pra você, pra uma mulher, pra um homem, ou é acessório/calçado?",estado:{etapa:"quem"},chips:["Pra mim (feminino)","Pra mim (masculino)","Acessório","Calçado/chinelo"]};
  if(/humano|atendente|whatsapp|falar com (alguem|pessoa|leo)/.test(q))return resp("Você pode falar com a gente no WhatsApp (21) 97623-9283, segunda a sexta das 8h às 17h:\n"+wa(),e);
  if(/frete|entrega|cep|envio|prazo/.test(q))return resp("O frete é calculado pelo seu CEP no fechamento da compra, com PAC ou SEDEX (Correios). Não tenho valor/prazo exato aqui — aparece na loja antes de pagar, sem surpresa.\nRetirada grátis: Rua Covanca 577, Parque Lafaiete, Duque de Caxias/RJ, segunda a sexta das 9h às 18h.",e);
  if(/retirada|retirar|buscar na loja|endereco/.test(q))return resp("Retirada grátis em Duque de Caxias/RJ: Rua Covanca 577, Parque Lafaiete, CEP 25025-500, segunda a sexta das 9h às 18h. Atendimento no WhatsApp (21) 97623-9283, seg–sex 8h–17h.",e);
  if(/troca|devolu|devolver|tamanho errado/.test(q))return resp("Troca/devolução em até 7 dias, produto sem uso e com embalagem, conforme a página de Trocas da loja. Antes de enviar, confirme pelo WhatsApp (21) 97623-9283 com o número do pedido:\n"+wa("Olá! Quero falar sobre troca/devolução do meu pedido."),e);
  if(/horario|funciona|aberto|atendimento/.test(q))return resp("Atendimento segunda a sexta, das 8h às 17h, no WhatsApp (21) 97623-9283. Retirada no local seg–sex das 9h às 18h. A loja online fica aberta 24h: "+LOJA,e);
  if(/estoque|disponivel|tem em estoque/.test(q))return resp("Não tenho estoque ao vivo aqui. Confira cor/tamanho na página do produto — se estiver selecionável, dá pra fechar o pedido. Quer que eu te mostre o link de algum produto?",e);
  if(/pagamento|pagar|boleto|parcel/.test(q))return resp("Pagamento no fechamento da loja: cartão, Pix com 5% de desconto ou boleto. Nunca envie dados do cartão por chat. Quer ver algum produto?",e);
  if(/^(oi|ola|bom dia|boa tarde|boa noite)\b/.test(q))return resp("Oi! Sou o assistente da ModaMix 💚 Posso ajudar a escolher produto, falar preço/Pix, frete, retirada e troca. O que você procura?",e);
  var ate=q.match(/ate\s*(?:r\$\s*)?(\d+[.,]?\d*)/);
  if(ate||/barato|promocao|oferta/.test(q)){
    var lim=ate?parseFloat(ate[1].replace(",",".")):60;
    var lista=P.filter(function(p){return p[1]<=lim;}).sort(function(a,b){return a[1]-b[1];}).slice(0,4);
    return resp(lista.length?("Até "+brl(lim)+" eu tenho:\n"+lista.map(linha).join("\n")):"Não achei produto até "+brl(lim)+" na base. Quer ver os mais baratos da loja?",e);
  }
  for(var i=0;i<CATS.length;i++){if(q.indexOf(norm(CATS[i][0]))>=0){var l=P.filter(function(p){return p[2]===i;}).sort(function(a,b){return a[1]-b[1];}).slice(0,4);return resp(CATS[i][0]+" — alguns produtos:\n"+l.map(linha).join("\n")+"\nVer tudo: "+CATS[i][1],e);}}
  var achados=buscar(orig);
  if(achados.length){
    var top=achados.slice(0,3);
    var extra="";
    if(norm(top[0][0]).indexOf("chinelo")>=0)extra="\nCores: Marinho, Preto, Cor de Rosa, Azul BB, Lilás, Marrom. Tamanhos: 27/28, 29/30, 31/32, 33/34, 35/36, 37/38, 39/40, 41/42. Em dúvida entre dois números, chama no WhatsApp antes de fechar.";
    return resp(top.map(linha).join("\n")+extra+"\nValor final é o da loja no fechamento. Quer ajuda a escolher tamanho/cor?",e);
  }
  return resp("Não achei isso na base da loja, então prefiro não chutar. Posso mostrar Feminino, Masculino, Acessórios e Calçados, ou você fala com humano no WhatsApp (21) 97623-9283 (seg–sex 8h–17h):\n"+wa(),e);
}
if(typeof module!=="undefined"&&module.exports){module.exports={responder:responder,produtos:P,validarWhats:validarWhats,formatarWhats:formatarWhats};}
if(typeof document==="undefined")return;
var estado={},aberto=false;
var btn=document.getElementById("mm-btn"),chat=document.getElementById("mm-chat"),msgs=document.getElementById("mm-msgs"),form=document.getElementById("mm-form"),input=document.getElementById("mm-input");
function linkify(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/(https?:\/\/[^\s]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>');}
function add(texto,quem,chips){
  var d=document.createElement("div");d.className="mm-msg "+(quem==="user"?"mm-user":"mm-bot");d.innerHTML=linkify(texto);msgs.appendChild(d);
  if(chips&&chips.length){var c=document.createElement("div");c.className="mm-chips";chips.forEach(function(ch){var b=document.createElement("button");b.type="button";b.className="mm-chip";b.textContent=ch;b.onclick=function(){enviar(ch);};c.appendChild(b);});msgs.appendChild(c);}
  msgs.scrollTop=msgs.scrollHeight;
}
function enviar(texto){
  add(texto,"user");var r=responder(texto,estado);estado=r.estado||{};
  setTimeout(function(){add(r.texto,"bot",r.chips);},250);
}
btn.onclick=function(){aberto=!aberto;chat.classList.toggle("aberto",aberto);if(aberto&&!msgs.children.length){add("Oi! Sou o assistente da ModaMix 💚 Ajudo você a escolher produto, tamanho e cor, e respondo preço, Pix, frete e troca.","bot",CHIPS);}if(aberto)input.focus();};
document.getElementById("mm-fechar").onclick=function(){aberto=false;chat.classList.remove("aberto");};
form.onsubmit=function(ev){ev.preventDefault();var t=input.value.trim();if(!t)return;input.value="";enviar(t);};
})();
