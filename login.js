document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const senhaInput = document.getElementById('senha');
  const formMessage = document.getElementById('formMessage');
  const forgotPassword = document.getElementById('forgotPassword');

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const senha = senhaInput.value.trim();

    if (senha.length < 4) {
      formMessage.style.color = '#d9534f';
      formMessage.textContent = 'A senha precisa ter pelo menos 4 caracteres.';
      return;
    }

    if (!localStorage.getItem('calmae_usuario_nome')) {
      const nomeExtraido = email.split('@')[0];
      const nomeFormatado = nomeExtraido.charAt(0).toUpperCase() + nomeExtraido.slice(1);
      localStorage.setItem('calmae_usuario_nome', nomeFormatado);
    }

    localStorage.setItem('calmae_usuario_email', email);
    formMessage.style.color = '#5b4ce2';
    formMessage.textContent = 'Entrando no Calmaê...';

    window.location.href = 'home.html';
  });

  forgotPassword.addEventListener('click', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (email) {
      formMessage.style.color = '#5b4ce2';
      formMessage.textContent = `Link de recuperação enviado para: ${email}`;
    } else {
      formMessage.style.color = '#d9534f';
      formMessage.textContent = 'Digite seu e-mail acima primeiro para recuperar a senha.';
      emailInput.focus();
    }
  });
});