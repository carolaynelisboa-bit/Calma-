document.addEventListener('DOMContentLoaded', () => {
  const diaryText = document.getElementById('diaryText');
  const moodButtons = document.querySelectorAll('.mood-btn');
  const selectedMoodLabel = document.getElementById('selectedMoodLabel');
  const btnSalvarRegistro = document.getElementById('btnSalvarRegistro');
  const btnSendDiary = document.getElementById('btnSendDiary');
  const btnMicDiary = document.getElementById('btnMicDiary');
  const diaryUserName = document.getElementById('diaryUserName');
  const moodChart = document.getElementById('moodChart');
  const totalRegistrosBadge = document.getElementById('totalRegistrosBadge');

  const previewBadge = document.getElementById('previewBadge');
  const previewText = document.getElementById('previewText');
  const btnDeleteSelected = document.getElementById('btnDeleteSelected');

  const nomeSalvo = localStorage.getItem('calmae_usuario_nome') || 'carolayne';
  if (diaryUserName) diaryUserName.textContent = nomeSalvo;

  let humorAtual = 'Triste';
  let idSelecionado = null;

  const mapaHumor = {
    'Ótimo': { nivel: 100, emoji: '😊', barClass: 'bar-otimo' },
    'Bem': { nivel: 80, emoji: '🙂', barClass: 'bar-bem' },
    'Neutro': { nivel: 58, emoji: '😐', barClass: 'bar-neutro' },
    'Ansioso': { nivel: 38, emoji: '😟', barClass: 'bar-ansioso' },
    'Triste': { nivel: 24, emoji: '😢', barClass: 'bar-triste' }
  };

  function obterRegistros() {
    const salvos = JSON.parse(localStorage.getItem('calmae_diario_registros') || 'null');
    if (salvos && salvos.length > 0) {
      return salvos.map((item, index) => ({
        id: item.id || Date.now() + index,
        diaCurto: item.diaCurto || (item.data ? item.data.split(',')[0] : `0${9 - index}/12`),
        humor: item.humor || 'Neutro',
        texto: item.texto || 'Sem anotações neste dia.'
      }));
    }

    const exemplosIniciais = [
      { id: 1, diaCurto: '09/12', humor: 'Neutro', texto: 'Só um pouco de dor de cabeça, mas vai passar.' },
      { id: 2, diaCurto: '08/12', humor: 'Bem', texto: 'Consegui adiantar o projeto do SENAI!' },
      { id: 3, diaCurto: '07/12', humor: 'Triste', texto: 'Me sentindo um pouco sozinha hoje.' },
      { id: 4, diaCurto: '06/12', humor: 'Ansioso', texto: 'Pensando na apresentação da semana.' },
      { id: 5, diaCurto: '05/12', humor: 'Ótimo', texto: 'Dia tranquilo e muito produtivo.' }
    ];
    localStorage.setItem('calmae_diario_registros', JSON.stringify(exemplosIniciais));
    return exemplosIniciais;
  }

  function mostrarDetalheDoDia(item) {
    idSelecionado = item.id;
    const info = mapaHumor[item.humor] || mapaHumor['Neutro'];
    previewBadge.textContent = `${info.emoji} ${item.humor} • Dia ${item.diaCurto}`;
    previewText.textContent = `"${item.texto}"`;

    // Destaca visualmente a barra clicada
    document.querySelectorAll('.chart-col').forEach((col) => {
      col.classList.toggle('selected-bar', Number(col.getAttribute('data-id')) === item.id);
    });
  }

  function renderizarGrafico() {
    const registros = obterRegistros();
    moodChart.innerHTML = '';
    totalRegistrosBadge.textContent = `${registros.length} ${registros.length === 1 ? 'dia' : 'dias'} • Clique na barra`;

    const ultimosSete = registros.slice(0, 7).reverse();

    if (ultimosSete.length === 0) {
      previewBadge.textContent = 'Nenhum registro';
      previewText.textContent = 'Escreva como você está se sentindo acima e clique em Salvar Registro.';
      return;
    }

    // Seleciona o mais recente por padrão se nenhum estiver marcado
    const itemAtivo = ultimosSete.find((r) => r.id === idSelecionado) || ultimosSete[ultimosSete.length - 1];
    idSelecionado = itemAtivo.id;

    ultimosSete.forEach((item) => {
      const info = mapaHumor[item.humor] || mapaHumor['Neutro'];

      const col = document.createElement('div');
      col.className = 'chart-col';
      col.setAttribute('data-id', item.id);
      if (item.id === idSelecionado) col.classList.add('selected-bar');

      col.innerHTML = `
        <span class="bar-emoji">${info.emoji}</span>
        <div class="bar-fill ${info.barClass}" style="height: ${info.nivel}%;"></div>
        <span class="bar-day">${item.diaCurto}</span>
      `;

      // Ao clicar na barra, exibe o que foi escrito naquele dia
      col.addEventListener('click', () => {
        mostrarDetalheDoDia(item);
      });

      moodChart.appendChild(col);
    });

    mostrarDetalheDoDia(itemAtivo);
  }

  // Apagar registro selecionado
  btnDeleteSelected.addEventListener('click', () => {
    if (!idSelecionado) return;
    const atualizados = obterRegistros().filter((r) => r.id !== idSelecionado);
    localStorage.setItem('calmae_diario_registros', JSON.stringify(atualizados));
    idSelecionado = null;
    renderizarGrafico();
  });

  moodButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      moodButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      humorAtual = btn.getAttribute('data-mood');
      selectedMoodLabel.textContent = `Humor selecionado: ${humorAtual}`;
    });
  });

  function adicionarNovoRegistro() {
    const texto = diaryText.value.trim() || 'Registro rápido de humor';
    const agora = new Date();
    const dia = String(agora.getDate()).padStart(2, '0');
    const mes = String(agora.getMonth() + 1).padStart(2, '0');

    const novo = {
      id: Date.now(),
      diaCurto: `${dia}/${mes}`,
      humor: humorAtual,
      texto: texto
    };

    const lista = obterRegistros();
    lista.unshift(novo);
    localStorage.setItem('calmae_diario_registros', JSON.stringify(lista));

    idSelecionado = novo.id;
    diaryText.value = '';
    renderizarGrafico();
  }

  btnSalvarRegistro.addEventListener('click', adicionarNovoRegistro);
  btnSendDiary.addEventListener('click', adicionarNovoRegistro);

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition && btnMicDiary) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'pt-BR';

    btnMicDiary.addEventListener('click', () => {
      try {
        btnMicDiary.classList.add('recording');
        diaryText.placeholder = 'Ouvindo... pode falar sobre o seu dia...';
        recognition.start();
      } catch (e) {
        btnMicDiary.classList.remove('recording');
      }
    });

    recognition.onresult = (event) => {
      diaryText.value = event.results[0][0].transcript;
    };

    recognition.onend = () => {
      btnMicDiary.classList.remove('recording');
      diaryText.placeholder = 'Digite sua mensagem...';
    };
  }

  renderizarGrafico();
});