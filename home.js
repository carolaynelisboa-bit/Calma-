document.addEventListener('DOMContentLoaded', () => {
  const saudacaoUsuario = document.getElementById('saudacaoUsuario');
  const moodButtons = document.querySelectorAll('.mood-btn');
  const moodFeedback = document.getElementById('moodFeedback');
  const streakText = document.getElementById('streakText');
  const dailyQuoteText = document.getElementById('dailyQuoteText');
  const btnNewQuote = document.getElementById('btnNewQuote');

  const nomeSalvo = localStorage.getItem('calmae_usuario_nome') || 'carolayne';
  if (saudacaoUsuario) {
    saudacaoUsuario.textContent = `Oi, ${nomeSalvo}!`;
  }

  // Banco de Frases Acolhedoras voltadas para estudantes e bem-estar
  const frasesAcolhedoras = [
    '"Você não precisa dar conta de tudo hoje. Um passo de cada vez já é progresso."',
    '"Descansar também faz parte do aprendizado. Sua mente merece pausas gentis."',
    '"Uma nota ou um dia difícil não definem o seu valor nem todo o seu esforço."',
    '"Respire fundo: você já superou outros dias desafiadores e vai passar por este também."',
    '"Seja paciente com o seu próprio ritmo. Cada pessoa floresce no seu tempo."',
    '"Pedir ajuda e conversar sobre o que você sente é um ato de coragem, nunca de fraqueza."',
    '"Celebre as pequenas conquistas de hoje, mesmo que seja apenas ter chegado até aqui."',
    '"Não se cobre perfeição. Fazer o seu melhor dentro do que é possível hoje já basta."'
  ];

  let indiceFraseAtual = Math.floor(Math.random() * frasesAcolhedoras.length);

  function exibirFrase(indice) {
    if (!dailyQuoteText) return;
    dailyQuoteText.style.opacity = '0.3';
    setTimeout(() => {
      dailyQuoteText.textContent = frasesAcolhedoras[indice];
      dailyQuoteText.style.opacity = '1';
    }, 150);
  }

  if (btnNewQuote) {
    btnNewQuote.addEventListener('click', () => {
      let proximoIndice;
      do {
        proximoIndice = Math.floor(Math.random() * frasesAcolhedoras.length);
      } while (proximoIndice === indiceFraseAtual && frasesAcolhedoras.length > 1);

      indiceFraseAtual = proximoIndice;
      exibirFrase(indiceFraseAtual);
    });
  }

  // Atualiza a sequência de dias integrada ao Diário de Humor
  function atualizarSequenciaDeDias() {
    if (!streakText) return;
    const registros = JSON.parse(localStorage.getItem('calmae_diario_registros') || 'null');

    let totalDias = 5;
    if (registros && registros.length > 0) {
      const diasUnicos = new Set(
        registros.map((r) => r.diaCurto || (r.data ? r.data.split(',')[0] : r.id))
      );
      totalDias = diasUnicos.size;
    }

    const textoDias = totalDias === 1 ? '1 dia' : `${totalDias} dias`;
    streakText.innerHTML = `Você cuidou de você por <strong>${textoDias}</strong> seguidos 🌱`;
  }

  moodButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      moodButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const humor = btn.getAttribute('data-mood');
      const mensagem = btn.getAttribute('data-msg');
      localStorage.setItem('calmae_humor_atual', humor);

      if (moodFeedback) {
        moodFeedback.textContent = `Humor atual: ${humor} — ${mensagem}`;
      }
    });
  });

  exibirFrase(indiceFraseAtual);
  atualizarSequenciaDeDias();
});