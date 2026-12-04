/**
 * KYVORA — Comportamento Interativo da Tela HOME
 * Telemetria simulada, diagnóstico por IA, filtro de patrimônios e adequação por perfil.
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // 1. Base de Dados Simulada de Telemetria por Ativo
  const telemetryData = {
    labDesign: {
      name: 'LAB-DESIGN-04 • Estação Gráfica',
      statusText: 'Atenção Preventiva',
      statusClass: 'badge-warn',
      temp: 84,
      tempLabel: '84°C (Elevada)',
      tempBarClass: 'bg-warn-kyvora',
      cpu: 76,
      disk: 91,
      diskLabel: '91% Íntegro',
      diagnosis:
        'Padrão de aquecimento contínuo acima de 82°C durante renderização. Risco de thermal throttling em até 5 dias letivos.',
      action:
        'Plano sugerido: Limpeza preventiva do sistema de arrefecimento e troca de pasta térmica agendada fora do horário de aula.'
    },
    labDev: {
      name: 'LAB-DEV-12 • Estação Engenharia de Software',
      statusText: 'Operante • Ideal',
      statusClass: 'badge-ok',
      temp: 58,
      tempLabel: '58°C (Normal)',
      tempBarClass: 'bg-ok-kyvora',
      cpu: 64,
      disk: 96,
      diskLabel: '96% Íntegro',
      diagnosis:
        'Estabilidade térmica e excelente resposta de I/O durante compilação e execução simultânea de contêineres Docker.',
      action:
        'Plano sugerido: Manter ciclo padrão de monitoramento. Nenhuma intervenção corretiva necessária nos próximos 30 dias.'
    },
    secretaria: {
      name: 'SEC-ACAD-02 • Terminal Administrativo',
      statusText: 'Risco de Disco',
      statusClass: 'badge-danger',
      temp: 63,
      tempLabel: '63°C (Estável)',
      tempBarClass: 'bg-ok-kyvora',
      cpu: 42,
      disk: 54,
      diskLabel: '54% (Desgaste S.M.A.R.T.)',
      diagnosis:
        'Degradação acelerada nos blocos de escrita do SSD detectada pela IA. Probabilidade de falha crítica nas próximas 72 horas.',
      action:
        'Plano sugerido: Backup imediato dos dados locais e substituição preventiva da unidade de armazenamento.'
    }
  };

  // Elementos do Painel de Telemetria
  const assetSelector = document.getElementById('assetSelector');
  const assetNameEl = document.getElementById('telemetryAssetName');
  const statusBadgeEl = document.getElementById('telemetryStatusBadge');
  const tempTextEl = document.getElementById('metricTempText');
  const tempBarEl = document.getElementById('metricTempBar');
  const cpuTextEl = document.getElementById('metricCpuText');
  const cpuBarEl = document.getElementById('metricCpuBar');
  const diskTextEl = document.getElementById('metricDiskText');
  const diskBarEl = document.getElementById('metricDiskBar');
  const aiDiagnosisEl = document.getElementById('aiDiagnosisText');
  const aiActionEl = document.getElementById('aiActionPlan');
  const btnSimulateCycle = document.getElementById('btnSimulateCycle');

  function renderTelemetry(key, jitter) {
    const asset = telemetryData[key];
    if (!asset) return;

    const offset = jitter ? Math.floor(Math.random() * 5) - 2 : 0;
    const currentTemp = Math.min(98, Math.max(38, asset.temp + offset));
    const currentCpu = Math.min(99, Math.max(12, asset.cpu + offset));

    assetNameEl.textContent = asset.name;
    statusBadgeEl.textContent = asset.statusText;
    statusBadgeEl.className = 'badge-kyvora ' + asset.statusClass;

    tempTextEl.textContent = jitter ? currentTemp + '°C (Atualizado)' : asset.tempLabel;
    tempBarEl.style.width = currentTemp + '%';
    tempBarEl.setAttribute('aria-valuenow', currentTemp);
    tempBarEl.className = 'progress-bar ' + asset.tempBarClass;

    cpuTextEl.textContent = currentCpu + '%';
    cpuBarEl.style.width = currentCpu + '%';
    cpuBarEl.setAttribute('aria-valuenow', currentCpu);

    diskTextEl.textContent = asset.diskLabel;
    diskBarEl.style.width = asset.disk + '%';
    diskBarEl.setAttribute('aria-valuenow', asset.disk);
    diskBarEl.className =
      'progress-bar ' + (asset.disk < 65 ? 'bg-warn-kyvora' : 'bg-ok-kyvora');

    aiDiagnosisEl.textContent = asset.diagnosis;
    aiActionEl.textContent = asset.action;
  }

  if (assetSelector) {
    assetSelector.addEventListener('change', function () {
      renderTelemetry(this.value, false);
    });
  }

  if (btnSimulateCycle && assetSelector) {
    btnSimulateCycle.addEventListener('click', function () {
      renderTelemetry(assetSelector.value, true);
    });
  }

  // 2. Filtro da Tabela de Patrimônios (Operantes vs Não Operantes)
  const filterButtons = document.querySelectorAll('.btn-kyvora-filter');
  const tableRows = document.querySelectorAll('#patrimonioTableBody tr');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) {
        b.classList.remove('active');
      });
      this.classList.add('active');

      const selectedFilter = this.getAttribute('data-filter');

      tableRows.forEach(function (row) {
        const rowStatus = row.getAttribute('data-status');
        if (selectedFilter === 'todos' || rowStatus === selectedFilter) {
          row.classList.remove('d-none');
        } else {
          row.classList.add('d-none');
        }
      });
    });
  });

  // 3. Simulador de Adequação por Perfil Profissional
  const hardwareProfiles = {
    high: {
      badge: 'Alta Capacidade',
      badgeClass: 'badge-ok',
      title: 'Atende Design Gráfico e Desenvolvimento de Software',
      desc: 'Hardware homologado para renderização 3D, edição de vídeo 4K, compilação pesada e múltiplos contêineres simultâneos.'
    },
    mid: {
      badge: 'Capacidade Intermediária',
      badgeClass: 'badge-warn',
      title: 'Atende Desenvolvimento Web; Limitado para Design 3D',
      desc: 'Suporta IDEs, bancos de dados e editores vetoriais leves. Para renderização gráfica pesada, recomenda-se alocação no Lab. Criação Digital.'
    },
    entry: {
      badge: 'Uso Básico',
      badgeClass: 'badge-danger',
      title: 'Não recomendado para Design Gráfico ou Engenharia de Software',
      desc: 'Configuração restrita a navegação web, edição de textos e tarefas administrativas. Gargalo severo de disco mecânico e memória RAM.'
    }
  };

  const hardwareSelect = document.getElementById('hardwareProfileSelect');
  const simBadge = document.getElementById('simResultBadge');
  const simTitle = document.getElementById('simResultTitle');
  const simDesc = document.getElementById('simResultDesc');

  if (hardwareSelect) {
    hardwareSelect.addEventListener('change', function () {
      const profile = hardwareProfiles[this.value];
      if (!profile) return;

      simBadge.textContent = profile.badge;
      simBadge.className = 'badge-kyvora ' + profile.badgeClass;
      simTitle.textContent = profile.title;
      simDesc.textContent = profile.desc;
    });
  }

  // 4. Validação Simulada do Modal de Login (Botão Entrar)
  const loginForm = document.getElementById('kyvoraLoginForm');
  const loginFeedback = document.getElementById('loginFeedback');

  if (loginForm) {
    loginForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const email = document.getElementById('loginEmail').value.trim();
      const senha = document.getElementById('loginSenha').value.trim();
      const perfil = document.getElementById('loginPerfil').value;

      loginFeedback.classList.remove('d-none');

      if (!email || !senha) {
        loginFeedback.textContent = 'Preencha seu e-mail institucional e senha para continuar.';
        return;
      }

      const perfilNome =
        perfil === 'gestor' ? 'Gestor de Unidade Educacional' : 'Analista de Suporte de TI';
      loginFeedback.textContent =
        'Credenciais validadas (' + perfilNome + '). Redirecionando para o painel Kyvora...';
    });
  }
});