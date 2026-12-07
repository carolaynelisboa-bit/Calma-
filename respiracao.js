document.addEventListener('DOMContentLoaded', () => {
  const breathingRing = document.getElementById('breathingRing');
  const phaseTitle = document.getElementById('phaseTitle');
  const phaseSubtitle = document.getElementById('phaseSubtitle');
  const timerDisplay = document.getElementById('timerDisplay');
  const motivationText = document.getElementById('motivationText');
  const btnSair = document.getElementById('btnSair');
  const navPills = document.querySelectorAll('.nav-pill');

  const steps = [
    document.getElementById('step1'),
    document.getElementById('step2'),
    document.getElementById('step3')
  ];

  const fases = [
    { titulo: 'Inspire', subtitulo: 'pelo nariz', frase: 'Você consegue!', stepIndex: 0, expandir: true },
    { titulo: 'Segure', subtitulo: 'o ar devagar', frase: 'Mantenha a calma...', stepIndex: 1, expandir: true },
    { titulo: 'Expire', subtitulo: 'pela boca', frase: 'Solte toda a tensão...', stepIndex: 2, expandir: false }
  ];

  let tempoRestante = 60;
  let segundosNaFase = 0;
  let faseAtual = 0;
  let pausado = false;

  function atualizarInterface() {
    const fase = fases[faseAtual];
    phaseTitle.textContent = fase.titulo;
    phaseSubtitle.textContent = fase.subtitulo;
    motivationText.textContent = fase.frase;

    if (fase.expandir) {
      breathingRing.classList.add('expand');
    } else {
      breathingRing.classList.remove('expand');
    }

    steps.forEach((step, idx) => {
      step.classList.toggle('active', idx === fase.stepIndex);
    });
  }

  function formatarTempo(seg) {
    const s = seg < 10 ? `0${seg}` : seg;
    return `00:${s}s`;
  }

  atualizarInterface();
  timerDisplay.textContent = formatarTempo(tempoRestante);

  const intervalo = setInterval(() => {
    if (pausado) return;

    tempoRestante--;
    segundosNaFase++;

    if (tempoRestante <= 0) {
      clearInterval(intervalo);
      timerDisplay.textContent = '00:00s';
      phaseTitle.textContent = 'Muito bem!';
      phaseSubtitle.textContent = 'exercício concluído';
      motivationText.textContent = 'Parabéns por tirar esse tempo para você!';
      breathingRing.classList.remove('expand');
      steps.forEach((s) => s.classList.remove('active'));
      return;
    }

    timerDisplay.textContent = formatarTempo(tempoRestante);

    if (segundosNaFase >= 4) {
      segundosNaFase = 0;
      faseAtual = (faseAtual + 1) % fases.length;
      atualizarInterface();
    }
  }, 1000);

  breathingRing.addEventListener('click', () => {
    pausado = !pausado;
    if (pausado) {
      phaseSubtitle.textContent = '(pausado — clique p/ voltar)';
    } else {
      phaseSubtitle.textContent = fases[faseAtual].subtitulo;
    }
  });

  btnSair.addEventListener('click', () => {
    window.location.href = 'home.html';
  });

  navPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const destino = pill.getAttribute('data-page');
      const nomeSecao = pill.textContent;

      if (destino === 'diario.html') {
        window.location.href = 'diario.html';
      } else {
        alert(`Abrindo a tela "${nomeSecao}" (${destino})...`);
      }
    });
  });
});