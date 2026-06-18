/* ══════════════════════════════
   Dados das transações
══════════════════════════════ */
const TRANSACTIONS = [
  { desc:'Salário',      sub:'Empresa ABC',        cat:'Receita',     date:'01/04/2025', val:5200, pos:true,  status:'Concluído' },
  { desc:'Aluguel',      sub:'Transferência',       cat:'Moradia',     date:'05/04/2025', val:1800, pos:false, status:'Concluído' },
  { desc:'Supermercado', sub:'Cartão de crédito',   cat:'Alimentação', date:'09/04/2025', val:340,  pos:false, status:'Concluído' },
  { desc:'Uber',         sub:'App transporte',      cat:'Transporte',  date:'12/04/2025', val:58,   pos:false, status:'Pendente'  },
  { desc:'Netflix',      sub:'Assinatura mensal',   cat:'Lazer',       date:'15/04/2025', val:55,   pos:false, status:'Concluído' },
  { desc:'Farmácia',     sub:'Cartão de débito',    cat:'Saúde',       date:'18/04/2025', val:120,  pos:false, status:'Concluído' },
  { desc:'Academia',     sub:'Débito automático',   cat:'Saúde',       date:'20/04/2025', val:89,   pos:false, status:'Concluído' },
  { desc:'Restaurante',  sub:'Cartão de crédito',   cat:'Alimentação', date:'22/04/2025', val:85,   pos:false, status:'Concluído' },
];

const CAT_BADGE = {
  'Receita':     { bg:'#DCFCE7', txt:'#15803D' },
  'Moradia':     { bg:'#DBEAFE', txt:'#1D4ED8' },
  'Alimentação': { bg:'#FEF9C3', txt:'#92400E' },
  'Transporte':  { bg:'#FCE7F3', txt:'#9D174D' },
  'Lazer':       { bg:'#EDE9FE', txt:'#5B21B6' },
  'Saúde':       { bg:'#CCFBF1', txt:'#0F766E' },
};

const STATUS_BADGE = {
  'Concluído': { bg:'#DCFCE7', txt:'#15803D' },
  'Pendente':  { bg:'#FEF3C7', txt:'#92400E' },
};

/* ══════════════════════════════
   Estado da filtragem
══════════════════════════════ */
let currentFilter = 'all';
let currentSearch = '';

/* ══════════════════════════════
   Renderização das transações
══════════════════════════════ */
function badge(text, map) {
  const c = map[text] || { bg:'#F3F4F6', txt:'#374151' };
  return `<span class="badge" style="background:${c.bg};color:${c.txt}">${text}</span>`;
}

function renderTxn() {
  const rows = TRANSACTIONS.filter(t => {
    if (currentFilter === 'receita' && !t.pos) return false;
    if (currentFilter === 'despesa' &&  t.pos) return false;
    if (currentSearch &&
        !t.desc.toLowerCase().includes(currentSearch) &&
        !t.cat.toLowerCase().includes(currentSearch)) return false;
    return true;
  });

  document.getElementById('pag-info').textContent =
    `Mostrando ${rows.length} de ${TRANSACTIONS.length} transações`;

  document.getElementById('txn-body').innerHTML = rows.map(t => {
    const avBg  = t.pos ? '#DCFCE7' : '#F3F4F6';
    const avCol = t.pos ? '#16A34A' : '#9CA3AF';
    const sign  = t.pos ? '+' : '−';
    const color = t.pos ? '#16A34A' : '#EF4444';
    const fmt   = t.val.toLocaleString('pt-BR');

    return `<tr>
      <td>
        <div class="txn-desc">
          <div class="txn-avatar" style="background:${avBg};color:${avCol}">
            ${t.desc.charAt(0)}
          </div>
          <div>
            <p class="txn-name">${t.desc}</p>
            <p class="txn-sub">${t.sub}</p>
          </div>
        </div>
      </td>
      <td>${badge(t.cat, CAT_BADGE)}</td>
      <td class="txn-date">${t.date}</td>
      <td class="txn-amount" style="color:${color}">${sign} R$ ${fmt}</td>
      <td>${badge(t.status, STATUS_BADGE)}</td>
    </tr>`;
  }).join('');
}

/* ══════════════════════════════
   Filtros e busca
══════════════════════════════ */
function setFilter(btn, filter) {
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = filter;
  renderTxn();
}

function searchTxn(q) {
  currentSearch = q.toLowerCase();
  renderTxn();
}

/* ══════════════════════════════
   Navegação entre páginas
══════════════════════════════ */
function goTo(page) {
  /* Esconde todas as páginas */
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  if (page === 'login') {
    document.getElementById('page-login').classList.add('active');
    document.getElementById('app-shell').classList.add('hidden');
    return;
  }

  /* Mostra shell e página alvo */
  document.getElementById('app-shell').classList.remove('hidden');
  document.getElementById('page-' + page).classList.add('active');

  /* Atualiza nav ativa */
  document.querySelectorAll('.nav-link[data-page]').forEach(link => {
    link.classList.remove('active');
    if (link.dataset.page === page) link.classList.add('active');
  });

  /* Renderiza tabela ao entrar em Transações */
  if (page === 'transactions') renderTxn();
}

/* ══════════════════════════════
   Inicialização
══════════════════════════════ */
renderTxn();
