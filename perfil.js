document.addEventListener('DOMContentLoaded', () => {
  const profileName = document.getElementById('profileName');
  const profileBio = document.getElementById('profileBio');
  const btnMeusDados = document.getElementById('btnMeusDados');
  const btnNotificacoes = document.getElementById('btnNotificacoes');
  const btnPrivacidade = document.getElementById('btnPrivacidade');
  const btnSobre = document.getElementById('btnSobre');
  const btnSairConta = document.getElementById('btnSairConta');

  const infoModal = document.getElementById('infoModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const btnCloseModal = document.getElementById('btnCloseModal');

  // Carrega dados salvos
  function atualizarExibicaoPerfil() {
    const nome = localStorage.getItem('calmae_usuario_nome') || 'Mariana';
    const bio = localStorage.getItem('calmae_usuario_bio') || '17 anos • Estudante';
    profileName.textContent = nome;
    profileBio.textContent = bio;
  }

  atualizarExibicaoPerfil();

  function abrirModal(titulo, conteudoHTML) {
    modalTitle.textContent = titulo;
    modalBody.innerHTML = conteudoHTML;
    infoModal.classList.remove('hidden');
  }

  btnCloseModal.addEventListener('click', () => {
    infoModal.classList.add('hidden');
  });

  // Opção 1: Meus Dados (permite editar nome e descrição)
  btnMeusDados.addEventListener('click', () => {
    const nomeAtual = localStorage.getItem('calmae_usuario_nome') || 'Mariana';
    const bioAtual = localStorage.getItem('calmae_usuario_bio') || '17 anos • Estudante';
    const emailAtual = localStorage.getItem('calmae_usuario_email') || 'marianasilva@gmail.com';

    abrirModal(
      'Meus Dados',
      `
        <p style="text-align:left; font-weight:700;">Nome:</p>
        <input type="text" id="editNome" value="${nomeAtual}">
        <p style="text-align:left; font-weight:700; margin-top:10px;">Idade / Perfil:</p>
        <input type="text" id="editBio" value="${bioAtual}">
        <p style="text-align:left; font-weight:700; margin-top:10px;">E-mail: <span style="font-weight:500;">${emailAtual}</span></p>
        <button type="button" id="btnSalvarDados" class="btn-modal-save" style="margin-top:16px;">Salvar Alterações</button>
      `
    );

    document.getElementById('btnSalvarDados').addEventListener('click', () => {
      const novoNome = document.getElementById('editNome').value.trim();
      const novaBio = document.getElementById('editBio').value.trim();
      if (novoNome) localStorage.setItem('calmae_usuario_nome', novoNome);
      if (novaBio) localStorage.setItem('calmae_usuario_bio', novaBio);
      atualizarExibicaoPerfil();
      infoModal.classList.add('hidden');
    });
  });

  // Opção 2: Notificações e Lembretes
  btnNotificacoes.addEventListener('click', () => {
    const ativo = localStorage.getItem('calmae_lembretes') !== 'false';
    abrirModal(
      'Notificações e Lembretes',
      `
        <p>Receba lembretes gentis para fazer pausas de respiração e registrar seu humor diariamente.</p>
        <label style="display:flex; align-items:center; justify-content:center; gap:10px; margin-top:16px; font-weight:700; cursor:pointer;">
          <input type="checkbox" id="chkLembrete" ${ativo ? 'checked' : ''} style="width:18px; height:18px;">
          Ativar lembrete diário às 19h00
        </label>
      `
    );

    document.getElementById('chkLembrete').addEventListener('change', (e) => {
      localStorage.setItem('calmae_lembretes', e.target.checked);
    });
  });

  // Opção 3: Privacidade e Segurança
  btnPrivacidade.addEventListener('click', () => {
    abrirModal(
      'Privacidade e Segurança',
      `
        <p>Seus registros do Diário de Humor e conversas são privados e ficam armazenados apenas no seu dispositivo.</p>
        <button type="button" id="btnLimparHistorico" class="btn-modal-save" style="background:#ea3323; margin-top:16px;">
          Apagar Registros do Diário
        </button>
      `
    );

    document.getElementById('btnLimparHistorico').addEventListener('click', () => {
      localStorage.removeItem('calmae_diario_registros');
      alert('Registros do diário removidos com segurança.');
      infoModal.classList.add('hidden');
    });
  });

  // Opção 4: Sobre o Calmaê
  btnSobre.addEventListener('click', () => {
    abrirModal(
      'Sobre o Calmaê',
      `
        <p><strong>Calmaê</strong> é um refúgio digital criado para apoiar o bem-estar emocional de jovens e estudantes por meio de acolhimento humanizado, técnicas de respiração guiada e inteligência artificial responsável.</p>
        <p style="margin-top:10px; font-size:0.85rem;"><strong>Importante:</strong> Esta plataforma não substitui acompanhamento psicológico ou médico profissional. Em emergências, ligue <strong>188 (CVV)</strong>.</p>
      `
    );
  });

  // Botão Sair da Conta
  btnSairConta.addEventListener('click', () => {
    window.location.href = 'index.html';
  });
});