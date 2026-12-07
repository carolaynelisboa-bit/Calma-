document.addEventListener('DOMContentLoaded', () => {
  const userNameDisplay = document.getElementById('userNameDisplay');
  const journalText = document.getElementById('journalText');
  const btnMic = document.getElementById('btnMic');
  const btnQuickSend = document.getElementById('btnQuickSend');
  const moodButtons = document.querySelectorAll('.mood-btn');
  const btnSalvar = document.getElementById('btnSalvar');
  const statusMessage = document.getElementById('statusMessage');
  const savedEntriesContainer = document.getElementById('savedEntriesContainer');
  const navPills = document.querySelectorAll('.nav-pill');

  // Exibe o nome do usuário logado
  const nomeSalvo = localStorage.getItem('calmae_usuario_nome') || 'Mariana';
  userNameDisplay.textContent = nomeSalvo;

  let humorSelecionado = 'Ansioso';

  // Seleção de humor
  moodButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      moodButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      humorSelecionado = btn.getAttribute('data-mood');
    });
  });

  // Reconhecimento de voz no botão do microfone
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'pt-BR';
    recognition.continuous = false;

    btnMic.addEventListener('click', () => {
      btnMic.classList.add('recording');
      statusMessage.textContent = 'Ouvindo... pode falar como está se sentindo.';
      recognition.start();
    });

    recognition.onresult = (event) => {
      const transcricao = event.results[0][0].transcript;
      journalText.value += (journalText.value ? ' ' : '') + transcricao;
      statusMessage.textContent = 'Áudio transcrito com sucesso!';
    };

    recognition.onerror = () => {
      statusMessage.textContent = 'Não foi possível captar o áudio. Verifique o microfone.';
    };

    recognition.onend = () => {
      btnMic.classList.remove('recording');
    };
  } else {
    btnMic.addEventListener('click', () => {
      alert('Seu navegador não suporta ditado por voz. Digite sua mensagem no campo ao lado.');
    });
  }

  // Ícone de envio rápido na caixa de texto
  btnQuickSend.addEventListener('click', () => {
    btnSalvar.click();
  });

  // Carrega registros salvos anteriormente
  function renderizarRegistros() {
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

  // Botão Salvar Registro
  btnSalvar.addEventListener('click', () => {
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
  });

  // Navegação dos botões do topo
  navPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const destino = pill.getAttribute('data-page');
      const nomeSecao = pill.textContent;
      alert(`Abrindo a tela "${nomeSecao}" (${destino})...`);
    });
  });
});