let tipo = 'simples';

function switchTab(t) {
  tipo = t;
  document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
  event.target.classList.add('active');
}

function converterTaxaParaMes(taxa, periodo) {
  taxa = taxa / 100;

  if (periodo === 'mes') return taxa;
  if (periodo === 'dia') return Math.pow(1 + taxa, 30) - 1;
  if (periodo === 'ano') return Math.pow(1 + taxa, 1/12) - 1;
}

function converterTempoParaMeses(tempo, periodo) {
  if (periodo === 'mes') return tempo;
  if (periodo === 'dia') return tempo / 30;
  if (periodo === 'ano') return tempo * 12;
}

function calcular() {
  const capital = parseFloat(document.getElementById('capital').value);
  const aporte = parseFloat(document.getElementById('aporte').value) || 0;
  const taxaInput = parseFloat(document.getElementById('taxa').value);
  const taxaPeriodo = document.getElementById('taxaPeriodo').value;
  const tempoInput = parseFloat(document.getElementById('tempo').value);
  const tempoPeriodo = document.getElementById('tempoPeriodo').value;

  if (!capital || !taxaInput || !tempoInput) {
    document.getElementById('resultado').innerText = 'Preencha os campos obrigatórios!';
    return;
  }

  const taxa = converterTaxaParaMes(taxaInput, taxaPeriodo);
  const tempo = Math.floor(converterTempoParaMeses(tempoInput, tempoPeriodo));

  let valores = [];
  let totalInvestido = capital;
  let montante = capital;

  for (let i = 0; i < tempo; i++) {
    if (tipo === 'composto') {
      montante = montante * (1 + taxa) + aporte;
    } else {
      montante += capital * taxa + aporte; // juros sempre sobre o capital inicial
    }

    valores.push(montante);
    totalInvestido += aporte;
  }

  let juros = montante - totalInvestido;

  document.getElementById('resultado').innerHTML = `
  <div>💰 Investido: ${totalInvestido.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</div>
  <div>📈 Juros: ${juros.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</div>
  <div style="margin-top:10px; font-weight:bold;">
    Montante final: ${montante.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
  </div>
`;

  const ctx = document.getElementById('grafico').getContext('2d');

  if (window.chart) {
    window.chart.destroy();
  }

  window.chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: valores.map((_, i) => `Mês ${i + 1}`),
      datasets: [{
        label: 'Evolução do investimento',
        data: valores,
        tension: 0.3
      }]
    }
  });
}