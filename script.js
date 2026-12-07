document.addEventListener('DOMContentLoaded', () => {
  const moodButtons = document.querySelectorAll('.mood-btn');
  const moodFeedback = document.getElementById('moodFeedback');
  const btnComecar = document.getElementById('btnComecar');

  const mensagensHumor = {
    'Ótimo': 'Que alegria! Vamos manter essa energia boa.',
    'Bem': 'Que bom que você está bem hoje!',
    'Neutro': 'Tudo bem ter dias assim. Estou aqui com você.',
    'Ansioso': 'Respire fundo. Vamos acalmar a mente juntos.',
    'Triste': 'Sinto muito por isso. Você não está sozinho(a).'
  };

  moodButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      moodButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      
      const humorEscolhido = btn.getAttribute('data-mood');
      moodFeedback.textContent = mensagensHumor[humorEscolhido];
      localStorage.setItem('calmae_humor_atual', humorEscolhido);
    });
  });

  // Botão "começar" agora abre a tela de Login
  btnComecar.addEventListener('click', () => {
    window.location.href = 'login.html';
  });
});