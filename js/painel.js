// Painel de vencimentos: cadastro, cálculo de prazos, status e filtro.
const CHAVE = "controle-vencimentos";
const DIAS_ATENCAO = 60;
const UM_DIA = 24 * 60 * 60 * 1000;

let documentos = carregar();

function carregar() {
  const salvo = localStorage.getItem(CHAVE);
  if (salvo) {
    return JSON.parse(salvo);
  }
  return typeof gerarExemplos === "function" ? gerarExemplos() : [];
}

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(documentos));
}

function hojeSemHora() {
  const agora = new Date();
  return new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
}

function paraData(texto) {
  const [ano, mes, dia] = texto.split("-").map(Number);
  return new Date(ano, mes - 1, dia);
}

function diasRestantes(vencimento) {
  return Math.round((paraData(vencimento) - hojeSemHora()) / UM_DIA);
}

function status(dias) {
  if (dias < 0) return "vencido";
  if (dias <= DIAS_ATENCAO) return "atencao";
  return "emdia";
}

function textoSituacao(dias) {
  if (dias < 0) return `Vencido há ${-dias} dia${dias === -1 ? "" : "s"}`;
  if (dias === 0) return "Vence hoje";
  return `Faltam ${dias} dia${dias === 1 ? "" : "s"}`;
}

function formatarData(texto) {
  return paraData(texto).toLocaleDateString("pt-BR");
}

function celula(texto, classe) {
  const td = document.createElement("td");
  td.textContent = texto;
  if (classe) td.className = classe;
  return td;
}

function renderizar() {
  const filtro = document.getElementById("filtro").value;
  const lista = document.getElementById("lista");
  const totais = { vencido: 0, atencao: 0, emdia: 0 };
  lista.innerHTML = "";

  const ordenados = documentos
    .map((doc) => ({ ...doc, dias: diasRestantes(doc.vencimento) }))
    .sort((a, b) => a.dias - b.dias);

  ordenados.forEach((doc) => {
    const situacao = status(doc.dias);
    totais[situacao]++;
    if (filtro !== "todos" && filtro !== situacao) return;

    const tr = document.createElement("tr");
    tr.appendChild(celula(doc.empresa));
    tr.appendChild(celula(doc.tipo));
    tr.appendChild(celula(formatarData(doc.vencimento)));

    const tdSituacao = document.createElement("td");
    const etiqueta = document.createElement("span");
    etiqueta.className = `etiqueta ${situacao}`;
    etiqueta.textContent = textoSituacao(doc.dias);
    tdSituacao.appendChild(etiqueta);
    tr.appendChild(tdSituacao);

    tr.appendChild(celula(doc.observacao || "-"));

    const tdAcao = document.createElement("td");
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "remover";
    botao.textContent = "Remover";
    botao.addEventListener("click", () => remover(doc.id));
    tdAcao.appendChild(botao);
    tr.appendChild(tdAcao);

    lista.appendChild(tr);
  });

  document.getElementById("total-vencido").textContent = totais.vencido;
  document.getElementById("total-atencao").textContent = totais.atencao;
  document.getElementById("total-emdia").textContent = totais.emdia;
  document.getElementById("vazio").hidden = lista.children.length > 0;
}

function remover(id) {
  documentos = documentos.filter((doc) => doc.id !== id);
  salvar();
  renderizar();
}

document.getElementById("form-documento").addEventListener("submit", (evento) => {
  evento.preventDefault();
  documentos.push({
    id: Date.now(),
    empresa: document.getElementById("empresa").value.trim(),
    tipo: document.getElementById("tipo").value,
    vencimento: document.getElementById("vencimento").value,
    observacao: document.getElementById("observacao").value.trim(),
  });
  salvar();
  evento.target.reset();
  renderizar();
});

document.getElementById("filtro").addEventListener("change", renderizar);

document.getElementById("restaurar").addEventListener("click", () => {
  if (typeof gerarExemplos !== "function") return;
  if (!confirm("Substituir a lista atual pelos exemplos fictícios?")) return;
  documentos = gerarExemplos();
  salvar();
  renderizar();
});

renderizar();
