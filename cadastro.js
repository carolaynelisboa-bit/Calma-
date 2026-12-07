document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  const nomeInput = document.getElementById('nome');
  const emailInput = document.getElementById('email');
  const senhaInput = document.getElementById('senha');
  const confirmarSenhaInput = document.getElementById('confirmarSenha');
  const termosCheckbox = document.getElementById('termos');
  const formMessage = document.getElementById('formMessage');
  const linkTermos = document.getElementById('linkTermos');
  const linkPrivacidade = document.getElementById('linkPrivacidade');

  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = nomeInput.value.trim();
    const email = emailInput.value.trim();
    const senha = senhaInput.value;
    const confirmarSenha = confirmarSenhaInput.value;

    if (senha.length < 4) {
      formMessage.style.color = '#d9534f';
      formMessage.textContent = 'A senha deve ter pelo menos 4 caracteres.';
      return;
    }

    if (senha !== confirmarSenha) {
      formMessage.style.color = '#d9534f';
      formMessage.textContent = 'As senhas não coincidem. Verifique novamente.';
      return;
    }

    if (!termosCheckbox.checked) {
      formMessage.style.color = '#d9534f';
      formMessage.textContent = 'Você precisa concordar com os Termos de Uso.';
      return;
    }

    localStorage.setItem('calmae_usuario_nome', nome);
    localStorage.setItem('calmae_usuario_email', email);

    formMessage.style.color = '#5b4ce2';
    formMessage.textContent = `Conta criada, ${nome}! Entrando...`;

    setTimeout(() => {
      window.location.href = 'login.html';
    }, 600);
  });

  linkTermos.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Termos de Uso Calmaê: Plataforma educativa e de apoio emocional.');
  });

  linkPrivacidade.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Política de Privacidade Calmaê: Seus registros são privados e protegidos.');
  });
});