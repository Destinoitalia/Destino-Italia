/* Destino Itália — Ferramentas interativas (local, sem APIs) */

const DEFAULT_EUR_BRL = 6.2;

const CITY_PROFILES = {
  milao: { name: 'Milão', custo: 'alto', aluguel: 'alto', trabalho: 'alto', transporte: 'medio', qualidade: 'alto', ritmo: 'intenso' },
  roma: { name: 'Roma', custo: 'alto', aluguel: 'alto', trabalho: 'medio', transporte: 'medio', qualidade: 'medio', ritmo: 'intenso' },
  torino: { name: 'Turim', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  bologna: { name: 'Bolonha', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  firenze: { name: 'Florença', custo: 'alto', aluguel: 'alto', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  verona: { name: 'Verona', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  napoli: { name: 'Nápoles', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'medio', ritmo: 'intenso' },
  bari: { name: 'Bari', custo: 'baixo', aluguel: 'baixo', trabalho: 'medio', transporte: 'medio', qualidade: 'medio', ritmo: 'medio' },
  palermo: { name: 'Palermo', custo: 'baixo', aluguel: 'baixo', trabalho: 'medio', transporte: 'medio', qualidade: 'medio', ritmo: 'medio' },
  catania: { name: 'Catânia', custo: 'baixo', aluguel: 'baixo', trabalho: 'medio', transporte: 'medio', qualidade: 'medio', ritmo: 'medio' },
  modena: { name: 'Módena', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  pisa: { name: 'Pisa', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  trieste: { name: 'Trieste', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  bolzano: { name: 'Bolzano', custo: 'alto', aluguel: 'alto', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  lecce: { name: 'Lecce', custo: 'baixo', aluguel: 'baixo', trabalho: 'medio', transporte: 'medio', qualidade: 'medio', ritmo: 'medio' },
  perugia: { name: 'Perugia', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  rimini: { name: 'Rimini', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'medio', ritmo: 'medio' },
  salerno: { name: 'Salerno', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'medio', ritmo: 'medio' },
  como: { name: 'Como', custo: 'alto', aluguel: 'alto', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  bergamo: { name: 'Bergamo', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  aosta: { name: 'Aosta', custo: 'alto', aluguel: 'medio', trabalho: 'baixo', transporte: 'baixo', qualidade: 'alto', ritmo: 'baixo' },
  mondovi: { name: 'Mondovì', custo: 'baixo', aluguel: 'baixo', trabalho: 'baixo', transporte: 'baixo', qualidade: 'alto', ritmo: 'baixo' },
  cuneo: { name: 'Cuneo', custo: 'baixo', aluguel: 'baixo', trabalho: 'baixo', transporte: 'baixo', qualidade: 'alto', ritmo: 'baixo' },
  novara: { name: 'Novara', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'medio', ritmo: 'medio' },
  lecco: { name: 'Lecco', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  brescia: { name: 'Brescia', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'medio', ritmo: 'medio' },
  parma: { name: 'Parma', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  padova: { name: 'Pádua', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  genova: { name: 'Gênova', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'medio', ritmo: 'medio' },
  venezia: { name: 'Veneza', custo: 'alto', aluguel: 'alto', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'intenso' },
  'reggio-emilia': { name: 'Reggio Emilia', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  siena: { name: 'Siena', custo: 'medio', aluguel: 'medio', trabalho: 'baixo', transporte: 'baixo', qualidade: 'alto', ritmo: 'baixo' },
  ancona: { name: 'Ancona', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'medio', ritmo: 'medio' },
  udine: { name: 'Udine', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'baixo' },
  trento: { name: 'Trento', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' },
  cagliari: { name: 'Cagliari', custo: 'medio', aluguel: 'medio', trabalho: 'medio', transporte: 'medio', qualidade: 'alto', ritmo: 'medio' }
};

const COMPARE_LABELS = {
  custo: 'Custo de vida',
  aluguel: 'Aluguel',
  trabalho: 'Oportunidades de trabalho',
  transporte: 'Transporte',
  qualidade: 'Qualidade de vida',
  ritmo: 'Ritmo da cidade'
};

document.addEventListener('DOMContentLoaded', () => {
  const tool = document.body.dataset.tool;
  if (!tool) return;

  const initMap = {
    'custo-vida': initCustoVida,
    'conversor-euro': initConversorEuro,
    'salario-liquido': initSalarioLiquido,
    'comparador-cidades': initComparadorCidades,
    'checklist-mudanca': initChecklist,
    'planejador-financeiro': initPlanejadorFinanceiro,
    'aluguel': initCalculadoraAluguel,
    'primeiros-30-dias': initPrimeiros30Dias
  };

  if (initMap[tool]) initMap[tool]();
});

function parseNum(value) {
  const n = parseFloat(String(value).replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
}

function formatEuro(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'EUR' }).format(value);
}

function formatBrl(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

function showResult(panel, html) {
  if (!panel) return;
  panel.hidden = false;
  panel.innerHTML = html;
  panel.classList.add('tool-result--visible');
}

function costLevel(total) {
  if (total < 1200) return { label: 'baixo', cls: 'tool-badge--low', tip: 'Seu total mensal estimado está abaixo da média de muitas cidades italianas — confira se todos os gastos foram incluídos.' };
  if (total <= 2000) return { label: 'médio', cls: 'tool-badge--mid', tip: 'Seu total mensal estimado está na faixa média para quem mora na Itália, variando conforme a cidade.' };
  return { label: 'alto', cls: 'tool-badge--high', tip: 'Seu total mensal estimado está acima da média — comum em grandes centros ou estilo de vida mais confortável.' };
}

function initCustoVida() {
  const form = document.getElementById('tool-form');
  const result = document.getElementById('tool-result');
  if (!form || !result) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = ['aluguel', 'mercado', 'transporte', 'contas', 'internet', 'lazer', 'outros'];
    let total = 0;
    fields.forEach((id) => { total += parseNum(form.elements[id]?.value); });
    const rate = parseNum(form.elements.cotacao?.value) || DEFAULT_EUR_BRL;
    const level = costLevel(total);
    const city = form.elements.cidade?.value || 'sua cidade';

    showResult(result, `
      <p class="tool-result-label">Estimativa mensual</p>
      <p class="tool-result-value">${formatEuro(total)}</p>
      <p class="tool-result-sub">Aproximadamente ${formatBrl(total * rate)} em reais (cotação ${rate.toFixed(2)})</p>
      <p class="tool-result-meta">Cidade informada: <strong>${escapeHtml(city)}</strong></p>
      <span class="tool-badge ${level.cls}">Custo ${level.label}</span>
      <p class="tool-disclaimer">${level.tip} Valores informados por você — estimativa pessoal, não dado oficial.</p>
    `);
  });
}

function initConversorEuro() {
  const form = document.getElementById('tool-form');
  const result = document.getElementById('tool-result');
  if (!form || !result) return;

  const calc = () => {
    const valor = parseNum(form.elements.valor?.value);
    const rate = parseNum(form.elements.cotacao?.value) || DEFAULT_EUR_BRL;
    const dir = form.elements.direcao?.value;
    if (valor <= 0) {
      result.hidden = true;
      return;
    }
    let converted;
    let from;
    let to;
    if (dir === 'eur-brl') {
      converted = valor * rate;
      from = formatEuro(valor);
      to = formatBrl(converted);
    } else {
      converted = valor / rate;
      from = formatBrl(valor);
      to = formatEuro(converted);
    }
    showResult(result, `
      <p class="tool-result-label">Resultado da conversão</p>
      <p class="tool-result-value">${to}</p>
      <p class="tool-result-sub">${from} com cotação manual de ${rate.toFixed(2)}</p>
      <p class="tool-disclaimer">Cotação definida por você. Não usamos API externa — atualize o valor conforme o câmbio do dia.</p>
    `);
  };

  form.addEventListener('submit', (e) => { e.preventDefault(); calc(); });
  form.addEventListener('input', calc);
  calc();
}

function initSalarioLiquido() {
  const form = document.getElementById('tool-form');
  const result = document.getElementById('tool-result');
  if (!form || !result) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bruto = parseNum(form.elements.bruto?.value);
    const descontos = parseNum(form.elements.descontos?.value) || 32;
    const contrato = form.elements.contrato?.value;
    const cidade = form.elements.cidade?.value;
    if (bruto <= 0) return;

    let adj = descontos;
    if (contrato === 'part-time') adj += 5;
    if (contrato === 'determinato') adj += 2;
    adj = Math.min(Math.max(adj, 15), 50);

    const liquido = bruto * (1 - adj / 100);

    showResult(result, `
      <p class="tool-result-label">Salário líquido aproximado</p>
      <p class="tool-result-value">${formatEuro(liquido)}</p>
      <p class="tool-result-sub">Bruto ${formatEuro(bruto)} · descontos estimados em ~${adj.toFixed(0)}%</p>
      <p class="tool-result-meta">${escapeHtml(contrato)} · ${escapeHtml(cidade)}</p>
      <p class="tool-disclaimer">Simulação simplificada. IRPEF, INPS, benefícios e contrato real alteram o valor — consulte o contratto ou um contador.</p>
    `);
  });
}

function initComparadorCidades() {
  const form = document.getElementById('tool-form');
  const result = document.getElementById('tool-result');
  if (!form || !result) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const a = CITY_PROFILES[form.elements.cidadeA?.value];
    const b = CITY_PROFILES[form.elements.cidadeB?.value];
    if (!a || !b) return;

    let rows = '';
    Object.keys(COMPARE_LABELS).forEach((key) => {
      rows += `<tr><td>${COMPARE_LABELS[key]}</td><td><span class="tool-level tool-level--${a[key]}">${capitalize(a[key])}</span></td><td><span class="tool-level tool-level--${b[key]}">${capitalize(b[key])}</span></td></tr>`;
    });

    showResult(result, `
      <p class="tool-result-label">Comparativo qualitativo</p>
      <div class="compare-table-wrap">
        <table class="compare-table tool-compare-table">
          <thead><tr><th>Indicador</th><th>${a.name}</th><th>${b.name}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="tool-disclaimer">Classificações gerais (baixo, médio, alto) com base em tendências — não são números oficiais. Use como referência inicial.</p>
    `);
  });
}

function initChecklist() {
  initChecklistStorage('checklist-mudanca', 'checklist-mudanca');
}

function initPrimeiros30Dias() {
  initChecklistStorage('primeiros-30-dias', 'primeiros-30-dias');
}

function initChecklistStorage(storageKey, rootId) {
  const root = document.getElementById(rootId);
  const progressEl = document.getElementById('checklist-progress');
  if (!root) return;

  const key = `destino-italia-${storageKey}`;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || '{}'); } catch (_) { saved = {}; }

  const boxes = root.querySelectorAll('input[type="checkbox"]');
  boxes.forEach((box) => {
    if (saved[box.dataset.id]) {
      box.checked = true;
      box.closest('.tool-check-item')?.classList.add('is-done');
    }
    box.addEventListener('change', () => {
      saved[box.dataset.id] = box.checked;
      box.closest('.tool-check-item')?.classList.toggle('is-done', box.checked);
      localStorage.setItem(key, JSON.stringify(saved));
      updateProgress(boxes, progressEl);
    });
  });
  updateProgress(boxes, progressEl);

  const resetBtn = document.getElementById('checklist-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      boxes.forEach((box) => {
        box.checked = false;
        box.closest('.tool-check-item')?.classList.remove('is-done');
      });
      localStorage.removeItem(key);
      updateProgress(boxes, progressEl);
    });
  }
}

function updateProgress(boxes, progressEl) {
  if (!progressEl) return;
  const done = [...boxes].filter((b) => b.checked).length;
  progressEl.textContent = `${done} de ${boxes.length} concluídos`;
}

function initPlanejadorFinanceiro() {
  const form = document.getElementById('tool-form');
  const result = document.getElementById('tool-result');
  if (!form || !result) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const disponivel = parseNum(form.elements.disponivel?.value);
    const aluguel = parseNum(form.elements.aluguel?.value);
    const gastos = parseNum(form.elements.gastos?.value);
    const reserva = parseNum(form.elements.reserva?.value) || 3;
    const cidade = form.elements.cidade?.value || 'Itália';
    const mensal = aluguel + gastos;

    if (disponivel <= 0 || mensal <= 0) return;

    const meses = disponivel / mensal;
    const reservaIdeal = mensal * reserva;
    let alert = 'Sua reserva parece razoável para começar, mas mantenha controle mensal.';
    let badge = 'tool-badge--mid';
    if (meses < reserva) {
      alert = 'Atenção: o valor disponível cobre menos meses do que a reserva de emergência recomendada. Considere reduzir gastos iniciais ou aumentar a reserva.';
      badge = 'tool-badge--high';
    } else if (meses >= reserva * 2) {
      alert = 'Boa margem inicial. Use parte do excedente para documentos, transporte e imprevistos dos primeiros meses.';
      badge = 'tool-badge--low';
    }

    showResult(result, `
      <p class="tool-result-label">Autonomia financeira estimada</p>
      <p class="tool-result-value">${meses.toFixed(1)} meses</p>
      <p class="tool-result-sub">Com ${formatEuro(disponivel)} e custo mensal de ${formatEuro(mensal)}</p>
      <p class="tool-result-meta">Cidade: ${escapeHtml(cidade)} · reserva sugerida: ${reserva} meses (${formatEuro(reservaIdeal)})</p>
      <span class="tool-badge ${badge}">${meses < reserva ? 'Reserva baixa' : meses >= reserva * 2 ? 'Boa margem' : 'Atenção moderada'}</span>
      <p class="tool-disclaimer">${alert} Estimativa pessoal — não substitui planejamento profissional.</p>
    `);
  });
}

function initCalculadoraAluguel() {
  const form = document.getElementById('tool-form');
  const result = document.getElementById('tool-result');
  if (!form || !result) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const aluguel = parseNum(form.elements.aluguel?.value);
    const caucao = parseNum(form.elements.caucao?.value) || aluguel * 3;
    const condominio = parseNum(form.elements.condominio?.value);
    const contas = parseNum(form.elements.contas?.value);
    const agencia = parseNum(form.elements.agencia?.value);
    const antecipado = parseNum(form.elements.antecipado?.value) || aluguel;

    const inicial = caucao + agencia + antecipado + condominio + contas;
    const mensal = aluguel + condominio + contas;

    showResult(result, `
      <p class="tool-result-label">Custo inicial para entrar no imóvel</p>
      <p class="tool-result-value">${formatEuro(inicial)}</p>
      <p class="tool-result-sub">Caução ${formatEuro(caucao)} · agência ${formatEuro(agencia)} · 1º mês ${formatEuro(antecipado)}</p>
      <p class="tool-result-label" style="margin-top:24px">Custo mensal estimado</p>
      <p class="tool-result-value tool-result-value--sm">${formatEuro(mensal)}</p>
      <p class="tool-disclaimer">Valores aproximados conforme seus campos. Contratos reais variam por cidade, agência e negociação.</p>
    `);
  });
}

function capitalize(str) {
  if (!str) return '';
  const map = { baixo: 'Baixo', medio: 'Médio', alto: 'Alto', intenso: 'Intenso' };
  return map[str] || str.charAt(0).toUpperCase() + str.slice(1);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
