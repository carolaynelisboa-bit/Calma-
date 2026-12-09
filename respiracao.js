document.addEventListener('DOMContentLoaded', () => {
  const breathingRing = document.getElementById('breathingRing');
  const phaseTitle = document.getElementById('phaseTitle');
  const phaseSubtitle = document.getElementById('phaseSubtitle');
  const timerDisplay = document.getElementById('timerDisplay');
  const motivationText = document.getElementById('motivationText');
  const btnSair = document.getElementById('btnSair');
  const btnMusic = document.getElementById('btnMusic');

  const steps = [
    document.getElementById('step1'),
    document.getElementById('step2'),
    document.getElementById('step3')
  ];

  // ================= SINTETIZADOR DE MÚSICA RELAXANTE (OFFLINE) =================
  let audioCtx = null;
  let musicPlaying = false;
  let chordInterval = null;
  let masterGain = null;

  // Acordes suaves de meditação (Fá Maior 7 -> Dó Maior 9 -> Lá Menor 7 -> Sol Sus4)
  const acordesRelaxantes = [
    [174.61, 220.00, 261.63, 329.63],
    [130.81, 196.00, 246.94, 293.66],
    [220.00, 261.63, 329.63, 392.00],
    [196.00, 261.63, 293.66, 392.00]
  ];
  let indiceAcorde = 0;

  function tocarAcordeSuave(frequencias) {
    if (!audioCtx || !musicPlaying) return;
    const agora = audioCtx.currentTime;

    frequencias.forEach((freq) => {
      const osc = audioCtx.createOscillator();
      const noteGain = audioCtx.createGain();

      osc.type = 'sine'; // Onda senoidal pura e aveludada
      osc.frequency.setValueAtTime(freq, agora);

      // Entrada e saída bem lentas (fade in / fade out de 4 segundos)
      noteGain.gain.setValueAtTime(0.0001, agora);
      noteGain.gain.exponentialRampToValueAtTime(0.045, agora + 1.8);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, agora + 4.2);

      osc.connect(noteGain);
      noteGain.connect(masterGain);

      osc.start(agora);
      osc.stop(agora + 4.3);
    });
  }

  function iniciarMusicaCalma() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();

      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.7, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    musicPlaying = true;
    btnMusic.classList.add('playing');
    btnMusic.textContent = '🔊 Música Calma: Ligada';

    tocarAcordeSuave(acordesRelaxantes[indiceAcorde]);
    indiceAcorde = (indiceAcorde + 1) % acordesRelaxantes.length;

    chordInterval = setInterval(() => {
      tocarAcordeSuave(acordesRelaxantes[indiceAcorde]);
      indiceAcorde = (indiceAcorde + 1) % acordesRelaxantes.length;
    }, 4000); // Muda de acorde a cada 4 segundos no ritmo da respiração
  }

  function pararMusicaCalma() {
    musicPlaying = false;
    clearInterval(chordInterval);
    btnMusic.classList.remove('playing');
    btnMusic.textContent = '🎵 Tocar Música Calma';
  }

  btnMusic.addEventListener('click', () => {
    if (musicPlaying) {
      pararMusicaCalma();
    } else {
      iniciarMusicaCalma();
    }
  });

  // ================= CICLO DE RESPIRAÇÃO 4-4-4 =================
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
    const min = seg === 60 ? '01' : '00';
    const s = seg === 60 ? '00' : (seg < 10 ? `0${seg}` : seg);
    return `${min}:${s}s`;
  }

  atualizarInterface();
  timerDisplay.textContent = formatarTempo(tempoRestante);

  const intervalo = setInterval(() => {
    if (pausado) return;

    tempoRestante--;
    segundosNaFase++;

    if (tempoRestante <= 0) {
      clearInterval(intervalo);
      pararMusicaCalma();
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
    pararMusicaCalma();
    window.location.href = 'home.html';
  });
});