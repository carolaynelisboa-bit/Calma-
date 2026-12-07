document.addEventListener('DOMContentLoaded', () => {
  const saudacaoUsuario = document.getElementById('saudacaoUsuario');
  const moodButtons = document.querySelectorAll('.mood-btn');
  const moodFeedback = document.getElementById('moodFeedback');
  const btnRespiracao = document.getElementById('btnRespiracao');
  const navPills = document.querySelectorAll('.nav-pill');

  // Personaliza a saudação com o nome salvo no login/cadastro
  const nomeSalvo = localStorage.getItem('calmae_usuario_nome') || 'Mariana';
  saudacaoUsuario.textContent = `Oi, ${nomeSalvo}!`;

  const mensagensHumor = {
    'Ótimo': 'Que maravilha! Vamos registrar esse bom momento no seu diário.',
    'Bem': 'Fico feliz em saber que você está bem hoje!',
    'Neutro': 'Tudo bem ter um dia tranquilo e neutro. Estou aqui se precisar.',
    'Ansioso': 'Respire fundo. Que tal fazer 1 minuto de respiração guiada logo abaixo?',
    'Triste': 'Sinto muito que esteja assim. Você pode desabafar no Chat ou acionar sua Rede de Apoio.'
  };

  // Marca automaticamente o humor caso já tenha sido escolhido na primeira tela
  const humorAnterior = localStorage.getItem('calmae_humor_atual');
  if (humorAnterior) {
    moodButtons.forEach((btn) => {
      if (btn.getAttribute('data-mood') === humorAnterior) {
        btn.classList.add('active');
        moodFeedback.textContent = `Humor atual: ${humorAnterior} — ${mensagensHumor[humorAnterior]}`;
      }
    });
  }

  // Clique nos botões de humor
  moodButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      moodButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const humorEscolhido = btn.getAttribute('data-mood');
      localStorage.setItem('calmae_humor_atual', humorEscolhido);
      moodFeedback.textContent = mensagensHumor[humorEscolhido];
    });
  });

  // Botões do menu superior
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

  // Botão "Começar >" abre diretamente a tela de Respiração Guiada
  btnRespiracao.addEventListener('click', () => {
    window.location.href = 'respiracao.html';
  });
});