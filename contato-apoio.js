document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const nomeContato = params.get('nome') || 'Mãe';
  let modoAtual = params.get('modo') || 'ligar';

  const modeTabs = document.querySelectorAll('.mode-tab');
  const viewLigar = document.getElementById('viewLigar');
  const viewConversar = document.getElementById('viewConversar');
  const viewVideo = document.getElementById('viewVideo');

  // Define emoji correspondente ao contato
  let avatarEmoji = '👩';
  if (nomeContato.includes('Silva')) avatarEmoji = '👨‍⚕️';
  else if (nomeContato.includes('Maria')) avatarEmoji = '👧';
  else if (nomeContato.includes('CVV')) avatarEmoji = '💛';

  // Preenche nomes e avatares nas 3 telas
  document.getElementById('callContactName').textContent = nomeContato;
  document.getElementById('callAvatarEmoji').textContent = avatarEmoji;

  document.getElementById('chatContactName').textContent = nomeContato;
  document.getElementById('chatAvatarEmoji').textContent = avatarEmoji;

  document.getElementById('videoContactName').textContent = nomeContato;
  document.getElementById('videoAvatarEmoji').textContent = avatarEmoji;

  // Cronômetro da chamada de voz e vídeo
  let segundos = 0;
  let streamCamera = null;

  function formatarSegundos(total) {
    const min = String(Math.floor(total / 60)).padStart(2, '0');
    const seg = String(total % 60).padStart(2, '0');
    return `${min}:${seg}`;
  }

  setInterval(() => {
    segundos++;
    if (segundos === 3) {
      document.getElementById('callStatus').textContent = 'Em chamada de voz...';
    }
    document.getElementById('callTimer').textContent = formatarSegundos(segundos);
    document.getElementById('videoTimer').textContent = formatarSegundos(segundos);
  }, 1000);

  // Função global para alternar entre Ligar, Conversar e Vídeo
  window.trocarModo = function (novoModo) {
    modoAtual = novoModo;

    modeTabs.forEach((tab) => {
      tab.classList.toggle('active', tab.getAttribute('data-mode') === novoModo);
    });

    viewLigar.classList.add('hidden');
    viewConversar.classList.add('hidden');
    viewVideo.classList.add('hidden');

    if (novoModo === 'ligar') {
      viewLigar.classList.remove('hidden');
      pararCamera();
    } else if (novoModo === 'conversar') {
      viewConversar.classList.remove('hidden');
      pararCamera();
    } else if (novoModo === 'video') {
      viewVideo.classList.remove('hidden');
      iniciarCamera();
    }
  };

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      trocarModo(tab.getAttribute('data-mode'));
    });
  });

  // ================= CONTROLES DE LIGAÇÃO =================
  const btnMuteCall = document.getElementById('btnMuteCall');
  const btnSpeakerCall = document.getElementById('btnSpeakerCall');
  const btnEndCall = document.getElementById('btnEndCall');

  btnMuteCall.addEventListener('click', () => {
    btnMuteCall.classList.toggle('active-toggle');
  });

  btnSpeakerCall.addEventListener('click', () => {
    btnSpeakerCall.classList.toggle('active-toggle');
  });

  btnEndCall.addEventListener('click', () => {
    window.location.href = 'rede-apoio.html';
  });

  // ================= CONVERSA DIRETA =================
  const directMessages = document.getElementById('directMessages');
  const directChatForm = document.getElementById('directChatForm');
  const directInput = document.getElementById('directInput');

  const saudacoesIniciais = {
    'Mãe': 'Oi filha! Vi sua chamada aqui, está tudo bem? Pode falar comigo.',
    'Dr. Silva (Psicólogo)': 'Olá, Mariana. Estou disponível aqui no chat. Como você está se sentindo hoje?',
    'Maria (Amiga)': 'Oii amiga! Tô por aqui, quer conversar ou desabafar um pouco?'
  };

  const respostasAutomaticas = {
    'Mãe': [
      'Respira fundo, meu bem. Estou aqui com você para o que precisar.',
      'Quer que eu te ligue agora ou prefere ir conversando por aqui?',
      'Você não está sozinha, filha. Vai ficar tudo bem.'
    ],
    'Dr. Silva (Psicólogo)': [
      'Obrigado por compartilhar isso. Tente observar sua respiração por alguns instantes.',
      'Vamos conversar com calma sobre o que está gerando essa sensação agora.',
      'Se quiser, podemos fazer uma breve videochamada para te acolher melhor.'
    ],
    'Maria (Amiga)': [
      'Amiga, conta comigo pra tudo! Quer fazer uma chamada de vídeo rápido?',
      'Tô te ouvindo, pode soltar tudo o que tá sentindo.',
      'Vai dar tudo certo, tô aqui do seu lado!'
    ]
  };

  let indiceResposta = 0;

  function adicionarBalao(texto, remetente) {
    const div = document.createElement('div');
    div.className = `msg-bubble ${remetente === 'me' ? 'msg-me' : 'msg-contact'}`;
    div.textContent = texto;
    directMessages.appendChild(div);
    directMessages.scrollTop = directMessages.scrollHeight;
  }

  // Mensagem inicial do contato
  const msgInicial = saudacoesIniciais[nomeContato] || `Olá! Estou aqui para te ouvir e apoiar.`;
  adicionarBalao(msgInicial, 'contact');

  directChatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const texto = directInput.value.trim();
    if (!texto) return;

    adicionarBalao(texto, 'me');
    directInput.value = '';

    setTimeout(() => {
      const lista = respostasAutomaticas[nomeContato] || [
        'Estou aqui com você. Pode continuar falando no seu tempo.'
      ];
      const resposta = lista[indiceResposta % lista.length];
      indiceResposta++;
      adicionarBalao(resposta, 'contact');
    }, 700);
  });

  // ================= VIDEOCHAMADA =================
  const webcamPreview = document.getElementById('webcamPreview');
  const webcamFallback = document.getElementById('webcamFallback');
  const btnToggleMicVideo = document.getElementById('btnToggleMicVideo');
  const btnToggleCam = document.getElementById('btnToggleCam');
  const btnEndVideo = document.getElementById('btnEndVideo');

  async function iniciarCamera() {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        streamCamera = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        webcamPreview.srcObject = streamCamera;
        webcamPreview.style.display = 'block';
        webcamFallback.style.display = 'none';
      } catch (err) {
        webcamPreview.style.display = 'none';
        webcamFallback.style.display = 'block';
      }
    }
  }

  function pararCamera() {
    if (streamCamera) {
      streamCamera.getTracks().forEach((track) => track.stop());
      streamCamera = null;
    }
  }

  btnToggleMicVideo.addEventListener('click', () => {
    btnToggleMicVideo.classList.toggle('active-toggle');
  });

  btnToggleCam.addEventListener('click', () => {
    btnToggleCam.classList.toggle('active-toggle');
    if (streamCamera) {
      const videoTrack = streamCamera.getVideoTracks()[0];
      if (videoTrack) videoTrack.enabled = !videoTrack.enabled;
    }
  });

  btnEndVideo.addEventListener('click', () => {
    pararCamera();
    window.location.href = 'rede-apoio.html';
  });

  // Inicia na aba exata escolhida na tela anterior
  trocarModo(modoAtual);
});