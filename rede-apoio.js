document.addEventListener('DOMContentLoaded', () => {
  const actionButtons = document.querySelectorAll('.action-circle');
  const contactInfos = document.querySelectorAll('.contact-info');
  const btnCVV = document.getElementById('btnCVV');
  const navPills = document.querySelectorAll('.nav-pill');

  contactInfos.forEach((info) => {
    const nomeContato = info.getAttribute('data-contact');
    const numeroSalvo = localStorage.getItem(`calmae_tel_${nomeContato}`);
    if (numeroSalvo) {
      info.querySelector('.phone-number').textContent = numeroSalvo;
    }

    info.addEventListener('click', () => {
      const atual = info.querySelector('.phone-number').textContent;
      const novoNumero = prompt(`Digite o telefone de ${nomeContato}:`, atual === '(xx) xxxxx-xxxx' ? '' : atual);
      if (novoNumero && novoNumero.trim() !== '') {
        info.querySelector('.phone-number').textContent = novoNumero.trim();
        localStorage.setItem(`calmae_tel_${nomeContato}`, novoNumero.trim());
      }
    });
  });

  // Abre a tela dedicada no modo exato clicado (Ligar, Mensagem ou Videochamada)
  actionButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const acao = btn.getAttribute('data-action');
      const nome = btn.getAttribute('data-name');

      let modo = 'ligar';
      if (acao === 'Mensagem') modo = 'conversar';
      if (acao === 'Videochamada') modo = 'video';

      window.location.href = `contato-apoio.html?nome=${encodeURIComponent(nome)}&modo=${modo}`;
    });
  });

  // Botão Vermelho de Emergência - CVV 188
  btnCVV.addEventListener('click', () => {
    window.location.href = `contato-apoio.html?nome=${encodeURIComponent('CVV (Apoio Emocional 24h)')}&modo=ligar`;
  });

  // Botões do menu superior
  navPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const destino = pill.getAttribute('data-page');
      window.location.href = destino;
    });
  });
});