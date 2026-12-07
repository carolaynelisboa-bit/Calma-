document.addEventListener('DOMContentLoaded', () => {
  const userNameDisplay = document.getElementById('userNameDisplay');
  const journalText = document.getElementById('journalText');
  const btnMic = document.getElementById('btnMic');
  const btnQuickSend = document.getElementById('btnQuickSend');
  const moodButtons = document.querySelectorAll('.mood-btn');
  const btnSalvar = document.getElementById('btnSalvar');
  const statusMessage = document.getElementById('statusMessage');
  const savedEntriesContainer = document.getElementById('savedEntriesContainer');

  // Exibe o nome do usuário salvo
  const nomeSalvo = localStorage.getItem('calmae_usuario_nome') || 'Mariana';
  if (userNameDisplay) userNameDisplay.textContent = nomeSalvo;

  let humorSelecionado = localStorage.getItem('calmae_humor_atual') || 'Ansioso';

  // Marca o emoji inicial e ativa o clique nos 5 humores
  moodButtons.forEach((btn) => {
    if (btn.getAttribute('data-mood') === humorSelecionado) {
      moodButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    }

    btn.addEventListener('click', () => {
      moodButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      humorSelecionado = btn.getAttribute('data-mood');
      statusMessage.style.color = '#5b4ce2';
      statusMessage.textContent = `Humor selecionado: ${humorSelecionado}`;
    });
  });

  // Reconhecimento de voz no microfone
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition && btnMic) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'pt-BR';
    recognition.continuous = false;

    btnMic.addEventListener('click', () => {
      try {
        btnMic.classList.add('recording');
        statusMessage.style.color = '#5b4ce2';
        statusMessage.textContent = 'Ouvindo... pode falar como está se sentindo.';
        recognition.start();
      } catch (e) {
        btnMic.classList.remove('recording');
      }
    });

    recognition.onresult = (event) => {
      const transcricao = event.results[0][0].transcript;
      journalText.value += (journalText.value ? ' ' : '') + transcricao;
      statusMessage.textContent = 'Áudio transcrito com sucesso!';
    };

    recognition.onerror = () => {
      statusMessage.style.color = '#d9534f';
      statusMessage.textContent = 'Não foi possível captar o áudio. Digite sua mensagem ao lado.';
    };

    recognition.onend = () => {
      btnMic.classList.remove('recording');
    };
  } else if (btnMic) {
    btnMic.addEventListener('click', () => {
      statusMessage.style.color = '#5b4ce2';
      statusMessage.textContent = 'Microfone indisponível neste navegador. Digite seu texto ao lado.';
      journalText.focus();
    });
  }

  // Função para salvar o registro
  function salvarRegistroDiario() {
    const texto = journalText.value.trim();

    if (!texto) {
      statusMessage.style.color = '#d9534f';
      statusMessage.textContent = 'Escreva ou fale um pouco sobre o seu dia antes de salvar.';
      journalText.focus();
      return;
    }

    const agora = new Date().toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });

    const registros = JSON.parse(localStorage.getItem('calmae_diario_registros') || '[]');
    registros.unshift({
      humor: humorSelecionado,
      texto: texto,
      data: agora
    });

    localStorage.setItem('calmae_diario_registros', JSON.stringify(registros));
    localStorage.setItem('calmae_humor_atual', humorSelecionado);

    journalText.value = '';
    statusMessage.style.color = '#5b4ce2';
    statusMessage.textContent = `Registro salvo com sucesso! Humor: ${humorSelecionado}.`;

    renderizarRegistros();
  }

  function renderizarRegistros() {
    if (!savedEntriesContainer) return;
    const registros = JSON.parse(localStorage.getItem('calmae_diario_registros') || '[]');
    savedEntriesContainer.innerHTML = '';

    registros.slice(0, 3).forEach((reg) => {
      const item = document.createElement('div');
      item.className = 'entry-item';
      item.innerHTML = `<strong>${reg.humor}</strong> (${reg.data}): ${reg.texto}`;
      savedEntriesContainer.appendChild(item);
    });
  }

  renderizarRegistros();

  if (btnSalvar) {
    btnSalvar.addEventListener('click', salvarRegistroDiario);
  }

  if (btnQuickSend) {
    btnQuickSend.addEventListener('click', salvarRegistroDiario);
  }
});