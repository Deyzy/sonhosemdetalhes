/* ==========================================================
   1) DADOS DA LOJA  →  EDITE AQUI
   ========================================================== */
const LOJA = {
  nome: "Sonhos em Detalhes",
  whatsapp: "5511947904688",          // só números: 55 + DDD + número
  instagram: "@sonhosemdetalhes_",
  email: "contato@sonhosemdetalhes.com.br",
  endereco: "Rua das Flores, 120 · Osasco, SP",
  horario: "Segunda a sábado, das 9h às 18h"
};

/* ==========================================================
   2) CATEGORIAS  →  adicione, apague ou renomeie
   "Todas as decorações" é o filtro que mostra tudo; mantenha-o primeiro.
   O campo "cat" de cada decoração precisa ser igual a um destes nomes.
   ========================================================== */
const CATEGORIAS = [
  "Todas as decorações",
  "Casamento e noivado",
  "Festa infantil",
  "Chá de bebê",
  "Chá revelação",
  "Confraternização",
  "Congressos",
  "Festa adulto"
];

/* ==========================================================
   3) SLIDESHOW DO TOPO  →  imagens que passam sozinhas atrás do título
   As imagens vêm da lista DECORACOES (seção 4): cada item aparece uma vez.
   - intervalo:  tempo de cada imagem, em milissegundos (5000 = 5 segundos)
   - ordem:      "lista" mostra na ordem da lista; "aleatoria" embaralha a cada visita
   - destaques:  OPCIONAL. Números dos itens que devem aparecer (1 = primeiro item da lista).
                 Deixe [] para usar todos. Exemplo: [1, 3, 7] mostra só esses três.
   ========================================================== */
const SLIDESHOW = {
  intervalo: 5000,
  ordem: "lista",
  destaques: []
};

/* ==========================================================
   4) DECORAÇÕES  →  UM BLOCO POR ITEM. Copie um bloco para adicionar.
   - cat:     igual a um nome da lista CATEGORIAS
   - preco:   texto livre ("a partir de R$ 450" ou "Sob consulta")
   - arte:    desenho automático: "arco", "painel", "bolo", "letreiro", "flores" ou "luzes"
   - cores:   [cor principal, cor de apoio, cor de detalhe]
   - fundo:   cor de fundo do desenho
   - imagem:  OPCIONAL. Caminho de uma foto ("fotos/arco.jpg"); ela substitui o desenho
              na vitrine, na janela de detalhes E no slideshow do topo
   - inclui:  lista que aparece na janela de detalhes
   ========================================================== */
const DECORACOES = [
  { nome:"Mesa do bolo com painel e arco", cat:"Casamento e noivado", preco:"a partir de R$ 1.800",
    arte:"painel", cores:["#F6D5DB","#099078","#FFFFFF"], fundo:"#F3E3DE", imagem:"",
    desc:"Painel redondo, mesa do bolo e arranjo de flores para o momento mais fotografado da festa.",
    inclui:["Painel redondo e cavaletes","Mesa e toalha","Arranjo de flores","Montagem e desmontagem"] },

  { nome:"Arco de flores para cerimônia", cat:"Casamento e noivado", preco:"a partir de R$ 2.400",
    arte:"flores", cores:["#E9A7B5","#099078","#FFFFFF"], fundo:"#F1E6DC", imagem:"",
    desc:"Arco floral para o altar ou para a cerimônia de noivado, com flores naturais ou permanentes.",
    inclui:["Estrutura do arco","Flores e folhagens","Passarela decorada"] },

  { nome:"Painel de balões personalizado", cat:"Festa infantil", preco:"a partir de R$ 650",
    arte:"arco", cores:["#9CC4E4","#F2C94C","#EB8F8F"], fundo:"#E4F0F8", imagem:"",
    desc:"Arco desconstruído de balões nas cores do tema escolhido, para o aniversário de qualquer idade.",
    inclui:["Arco de balões","Letreiro com o nome","Montagem no local"] },

  { nome:"Mesa temática com bolo cenográfico", cat:"Festa infantil", preco:"a partir de R$ 1.200",
    arte:"bolo", cores:["#F2C94C","#EB8F8F","#9CC4E4"], fundo:"#FFF3D6", imagem:"",
    desc:"Mesa completa com painel, bolo cenográfico, doces e itens do tema do aniversariante.",
    inclui:["Painel e mesa","Bolo cenográfico","Suportes para doces"] },

  { nome:"Chá de bebê nuvem", cat:"Chá de bebê", preco:"a partir de R$ 980",
    arte:"arco", cores:["#D6E8F5","#FFFFFF","#099078"], fundo:"#EAF3F9", imagem:"",
    desc:"Balões em tons suaves e cenário delicado para receber o bebê com muito carinho.",
    inclui:["Arco de balões","Mesa dos doces","Letreiro com o nome do bebê"] },

  { nome:"Chá de bebê jardim", cat:"Chá de bebê", preco:"a partir de R$ 1.150",
    arte:"flores", cores:["#7FBFAF","#F6D5DB","#FFFFFF"], fundo:"#E6F1EC", imagem:"",
    desc:"Flores, folhagens e tons de verde para um chá aconchegante, dentro de casa ou ao ar livre.",
    inclui:["Painel floral","Mesa decorada","Arranjos de mesa"] },

  { nome:"Chá revelação com balões", cat:"Chá revelação", preco:"a partir de R$ 890",
    arte:"arco", cores:["#9CC4E4","#E9A7B5","#FFFFFF"], fundo:"#F6ECEE", imagem:"",
    desc:"Arco em azul e rosa e cenário para a grande revelação, com espaço para o momento do estouro.",
    inclui:["Arco de balões azul e rosa","Letreiro “Ele ou Ela?”","Balão surpresa"] },

  { nome:"Confraternização de fim de ano", cat:"Confraternização", preco:"a partir de R$ 1.500",
    arte:"luzes", cores:["#F2D58A","#099078","#FFFFFF"], fundo:"#014B43", imagem:"",
    desc:"Cortina de luzes, mesas decoradas e pontos de foto para a confraternização da sua equipe.",
    inclui:["Cortina de luzes","Centros de mesa","Ponto de foto"] },

  { nome:"Palco e cenário para congresso", cat:"Congressos", preco:"Sob consulta",
    arte:"painel", cores:["#014B43","#099078","#FFFFFF"], fundo:"#DCEBE6", imagem:"",
    desc:"Cenografia de palco, painéis com a marca do evento e decoração da recepção e das mesas de credenciamento.",
    inclui:["Painel do palco","Mesa de credenciamento","Arranjos para a mesa diretora"] },

  { nome:"Letreiro luminoso personalizado", cat:"Congressos", preco:"a partir de R$ 480",
    arte:"letreiro", cores:["#F2D58A","#FFFFFF","#014B43"], fundo:"#014B43", imagem:"",
    desc:"Letreiro com o nome do evento ou da empresa, ótimo para fotos de convidados e palestrantes.",
    inclui:["Letreiro com iluminação","Base ou suporte","Instalação"] },

  { nome:"Festa adulto elegante", cat:"Festa adulto", preco:"a partir de R$ 1.600",
    arte:"letreiro", cores:["#E8C9A0","#F9ECE5","#FFFFFF"], fundo:"#099078", imagem:"",
    desc:"Aniversários de 30, 40, 50 e além, com painel, balões metalizados e mesa de bebidas decorada.",
    inclui:["Letreiro com a idade","Painel e balões","Mesa de bebidas"] },

  { nome:"Jantar com luzes e flores", cat:"Festa adulto", preco:"a partir de R$ 1.300",
    arte:"luzes", cores:["#F2D58A","#E9A7B5","#FFFFFF"], fundo:"#014B43", imagem:"",
    desc:"Ambiente intimista com varal de luzes, velas e arranjos para jantares e comemorações especiais.",
    inclui:["Varal de luzes","Arranjos e velas","Montagem completa"] }
  // ↑ Para adicionar um item novo, copie um bloco acima e cole aqui (com vírgula entre os blocos).
];


/* ==========================================================
   ============  DAQUI PARA BAIXO É O FUNCIONAMENTO  ========
   (não precisa mexer, a menos que queira mudar o comportamento)
   ========================================================== */
const $ = id => document.getElementById(id);

/* Desenhos automáticos de cada decoração */
function desenho(p){
  const [a,b,c] = p.cores; let s = "";
  switch(p.arte){
    case "arco":
      s = `<circle cx="60" cy="120" r="34" fill="${a}"/><circle cx="92" cy="80" r="30" fill="${b}"/><circle cx="135" cy="52" r="36" fill="${a}"/><circle cx="185" cy="46" r="30" fill="${c}"/><circle cx="238" cy="62" r="34" fill="${b}"/><circle cx="270" cy="105" r="30" fill="${a}"/><circle cx="288" cy="150" r="26" fill="${c}"/><rect x="60" y="260" width="180" height="14" rx="4" fill="${b}"/><rect x="72" y="274" width="8" height="70" fill="${a}"/><rect x="220" y="274" width="8" height="70" fill="${a}"/>`; break;
    case "painel":
      s = `<circle cx="150" cy="150" r="108" fill="${a}"/><circle cx="150" cy="150" r="90" fill="none" stroke="${b}" stroke-width="4"/><rect x="70" y="270" width="160" height="14" rx="4" fill="${b}"/><rect x="100" y="240" width="100" height="30" rx="6" fill="${c}"/><circle cx="150" cy="232" r="10" fill="${b}"/>`; break;
    case "bolo":
      s = `<rect x="60" y="60" width="180" height="150" rx="14" fill="${a}"/><rect x="80" y="150" width="140" height="40" rx="6" fill="${c}"/><rect x="100" y="110" width="100" height="40" rx="6" fill="${b}"/><circle cx="150" cy="96" r="12" fill="${a}"/><rect x="50" y="250" width="200" height="14" rx="4" fill="${b}"/>`; break;
    case "letreiro":
      s = `<rect x="40" y="90" width="220" height="110" rx="16" fill="none" stroke="${a}" stroke-width="6"/><path d="M80 170l20-50 20 50M88 154h24M150 120v50M150 120h28M200 120v50l30-50v50" stroke="${b}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="150" cy="250" r="6" fill="${a}"/>`; break;
    case "flores":
      s = `<path d="M50 300V150a100 100 0 0 1 200 0v150" fill="none" stroke="${b}" stroke-width="14" stroke-linecap="round"/>` +
          [[60,200],[56,140],[84,84],[130,56],[180,52],[220,86],[246,140],[242,200]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2?18:24}" fill="${i%3?a:c}"/><circle cx="${x}" cy="${y}" r="7" fill="#F2D58A"/>`).join(""); break;
    case "luzes":
      s = `<path d="M20 60q65 50 130 0t130 0" fill="none" stroke="${c}" stroke-width="2" opacity=".8"/>` +
          [40,80,120,160,200,240,270].map((x,i)=>`<circle cx="${x}" cy="${68+(i%2?-6:10)}" r="9" fill="${a}"/>`).join("") +
          `<rect x="40" y="220" width="220" height="14" rx="4" fill="${b}"/><circle cx="110" cy="200" r="14" fill="${c}"/><circle cx="190" cy="200" r="14" fill="${a}"/>`; break;
  }
  return `<svg viewBox="0 0 300 375" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${p.nome}"><rect width="300" height="375" fill="${p.fundo}"/>${s}</svg>`;
}
const imagem = p => p.imagem ? `<img src="${p.imagem}" alt="${p.nome}">` : desenho(p);

/* Textos preenchidos a partir da LOJA */
document.title = `${LOJA.nome} · Decoração de festas`;
$("logoNome").textContent = LOJA.nome;
$("rodapeEnd").textContent = `${LOJA.nome} · ${LOJA.endereco}`;
$("rodapeCopy").textContent = `© ${new Date().getFullYear()} ${LOJA.nome}`;
$("dados").innerHTML = `<li>WhatsApp: ${LOJA.whatsapp.replace(/^55(\d{2})(\d{4,5})(\d{4})$/,"($1) $2-$3")}</li><li>Instagram: ${LOJA.instagram}</li><li>E-mail: ${LOJA.email}</li><li>${LOJA.horario}</li>`;

/* Slideshow do topo */
function slideshow(){
  let lista = SLIDESHOW.destaques.length
    ? SLIDESHOW.destaques.map(n => DECORACOES[n-1]).filter(Boolean)
    : DECORACOES.slice();
  if(SLIDESHOW.ordem === "aleatoria") lista.sort(() => Math.random() - .5);
  if(!lista.length) return;

  $("slides").innerHTML = lista.map((p,i) => `<div class="slide${i===0?" ativo":""}" aria-hidden="${i!==0}">${imagem(p)}</div>`).join("");
  $("pontos").innerHTML = lista.map((p,i) => `<button class="ponto" data-n="${i}" aria-label="Ver ${p.nome}" aria-current="${i===0}"></button>`).join("");

  const slides = document.querySelectorAll(".slide"), pontos = document.querySelectorAll(".ponto");
  let atual = 0, timer = null, pausado = false;

  function ir(n){
    atual = (n + lista.length) % lista.length;
    slides.forEach((s,i) => { s.classList.toggle("ativo", i===atual); s.setAttribute("aria-hidden", i!==atual); });
    pontos.forEach((d,i) => d.setAttribute("aria-current", i===atual));
    $("legenda").textContent = `${lista[atual].cat} · ${lista[atual].nome}`;
  }
  function tocar(){ parar(); if(!pausado && lista.length>1) timer = setInterval(() => ir(atual+1), SLIDESHOW.intervalo); }
  function parar(){ clearInterval(timer); }

  $("pontos").addEventListener("click", e => { const b=e.target.closest("[data-n]"); if(!b) return; ir(+b.dataset.n); tocar(); });
  $("pausa").addEventListener("click", () => {
    pausado = !pausado;
    $("pausa").textContent = pausado ? "Continuar" : "Pausar";
    pausado ? parar() : tocar();
  });
  document.addEventListener("visibilitychange", () => document.hidden ? parar() : tocar());

  ir(0); tocar();
}

/* Vitrine com filtros */
let filtro = CATEGORIAS[0];
function chips(){
  $("chips").innerHTML = CATEGORIAS.map(c => `<button class="chip" data-c="${c}" aria-pressed="${c===filtro}">${c}</button>`).join("");
}
function vitrine(){
  const lista = DECORACOES.filter(p => filtro===CATEGORIAS[0] || p.cat===filtro);
  $("grade").innerHTML = lista.length ? lista.map(p => `
    <article class="item">
      <button class="foto" data-i="${DECORACOES.indexOf(p)}" aria-label="Ver detalhes: ${p.nome}">${imagem(p)}</button>
      <h3>${p.nome}</h3><span class="cat">${p.cat}</span><span class="preco">${p.preco}</span>
    </article>`).join("") : `<div class="vazio-msg">Ainda não temos itens nesta categoria. Chame a gente no WhatsApp e montamos um projeto sob medida.</div>`;
}
$("chips").addEventListener("click", e => { const b=e.target.closest("[data-c]"); if(!b) return; filtro=b.dataset.c; chips(); vitrine(); });
$("grade").addEventListener("click", e => { const b=e.target.closest("[data-i]"); if(b) abrir(+b.dataset.i); });

/* Janela de detalhes */
const dlg = $("dlg");
const zap = txt => `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(txt)}`;
function abrir(i){
  const p = DECORACOES[i];
  $("dArte").innerHTML = imagem(p);
  $("dCat").textContent = p.cat;
  $("dTitulo").textContent = p.nome;
  $("dDesc").textContent = p.desc;
  $("dInclui").innerHTML = (p.inclui||[]).map(x=>`<li>${x}</li>`).join("");
  $("dPreco").textContent = p.preco;
  $("dZap").href = zap(`Olá! Tenho interesse na decoração “${p.nome}” (${p.cat}). Pode me passar um orçamento?`);
  dlg.showModal();
}
$("dFechar").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if(e.target===dlg) dlg.close(); });

/* Formulário de orçamento → WhatsApp */
$("fTipo").innerHTML = CATEGORIAS.slice(1).map(c=>`<option>${c}</option>`).join("");
$("form").addEventListener("submit", e => {
  e.preventDefault();
  const data = $("fData").value ? $("fData").value.split("-").reverse().join("/") : "ainda não definida";
  const detalhes = $("fMsg").value.trim();
  const txt = `Olá! Meu nome é ${$("fNome").value}. Quero um orçamento para ${$("fTipo").value}.\nData: ${data}` + (detalhes ? `\n${detalhes}` : "");
  window.open(zap(txt), "_blank", "noopener");
});

chips(); vitrine(); slideshow();