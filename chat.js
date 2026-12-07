document.addEventListener('DOMContentLoaded', () => {
  const chatMessages = document.getElementById('chatMessages');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const btnMic = document.getElementById('btnMic');
  const optDesabafar = document.getElementById('optDesabafar');
  const welcomeBotMsg = document.getElementById('welcomeBotMsg');

  const nomeUsuario = localStorage.getItem('calmae_usuario_nome') || 'Mariana';
  if (welcomeBotMsg) {
    welcomeBotMsg.innerHTML = `Olá, ${nomeUsuario}. Sinto muito por<br>isso. Estou aqui para te ouvir. O<br>que está acontecendo?`;
  }

  const userAvatarSVG = `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="50" fill="#e2e8f0"/>
      <circle cx="50" cy="38" r="17" fill="#f3c6a5"/>
      <path d="M22 92 C22 68, 78 68, 78 92" fill="#475569"/>
      <path d="M30 38 C28 15, 72 15, 70 38 L72 62 L62 62 L62 42 L38 42 L38 62 L28 62 Z" fill="#3b261d"/>
      <circle cx="44" cy="38" r="2" fill="#2b1b17"/>
      <circle cx="56" cy="38" r="2" fill="#2b1b17"/>
      <path d="M45 45 Q50 50 55 45" stroke="#2b1b17" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>
  `;

  const botAvatarSVG = `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="50" fill="#dbeafe"/>
      <circle cx="50" cy="40" r="17" fill="#a86b4c"/>
      <path d="M24 92 C24 70, 76 70, 76 92" fill="#ffffff"/>
      <path d="M31 36 C26 16, 74 16, 69 36 C76 46, 70 60, 63 54 C57 44, 43 44, 37 54 C30 60, 24 46, 31 36 Z" fill="#2b1b17"/>
      <circle cx="44" cy="40" r="2" fill="#2b1b17"/>
      <circle cx="56" cy="40" r="2" fill="#2b1b17"/>
      <path d="M45 47 Q50 51 55 47" stroke="#2b1b17" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>
  `;

  // Histórico de respostas já enviadas nesta sessão para nunca repetir
  const respostasUsadas = new Set();

  // Banco variado de respostas naturais por tema
  const bancoRespostas = {
    saudacao: [
      `Oi, ${nomeUsuario}! Como você está se sentindo neste momento?`,
      `Olá! Que bom falar com você. Quer me contar como foi o seu dia até aqui?`,
      `Oi! Estou por aqui. Sobre o que você gostaria de conversar hoje?`
    ],
    sozinho: [
      `Estar se sentindo sozinho(a) dói bastante, mas saiba que neste momento eu estou aqui com você.`,
      `A solidão pesa muito às vezes. Tem alguém da sua Rede de Apoio — como sua mãe ou uma amiga — para quem você gostaria de mandar um "oi" hoje?`,
      `Mesmo quando parece que ninguém entende, você não precisa passar por tudo sem apoio. Quer me contar o que te fez sentir assim hoje?`
    ],
    ansiedade: [
      `Quando a ansiedade aperta, nossa mente acelera demais. Que tal tentarmos desacelerar um pouquinho juntos?`,
      `Entendo como essa sensação no peito é desconfortável. O que você acha que está deixando sua cabeça mais agitada agora?`,
      `Respira bem devagar comigo por um segundo. Você não precisa resolver todos os problemas hoje, um passo de cada vez já basta.`
    ],
    tristeza: [
      `Sinto muito que você esteja carregando esse peso hoje. Quer desabafar sobre o que te deixou assim?`,
      `Dias tristes fazem parte, e você não precisa fingir que está tudo bem aqui. Pode falar no seu tempo.`,
      `Estou te ouvindo com todo carinho. Às vezes colocar para fora o que está doendo já alivia um pouco.`
    ],
    estudos: [
      `A cobrança com provas, trabalhos e entregas deixa qualquer estudante exausto. Você já deu uma pausa para beber água e descansar a mente hoje?`,
      `Você está se dedicando muito, e é normal sentir pressão nessa fase. Lembre-se de que seu valor vai muito além de uma nota ou apresentação.`,
      `Quando tudo parece acumulado nos estudos, dividir em tarefas bem pequenas ajuda bastante. Qual é a coisa mais urgente agora?`
    ],
    cansaco: [
      `Parece que você está precisando de um tempo só seu para recarregar as energias. Como tem sido seu sono nos últimos dias?`,
      `O cansaço mental pesa tanto quanto o físico. Que tal fazer algo leve hoje só para você relaxar um pouco?`,
      `Você tem exigido muito de si mesmo(a) ultimamente? Às vezes parar 10 minutos sem culpa faz toda a diferença.`
    ],
    raiva: [
      `É completamente normal sentir raiva ou frustração quando as coisas saem do controle. Quer me contar o que aconteceu?`,
      `Soltar essa frustração aqui pode te ajudar a organizar os pensamentos antes de tomar qualquer decisão.`,
      `Eu te entendo. Quando algo injusto ou estressante acontece, dá vontade de explodir mesmo. Estou aqui para te ouvir.`
    ],
    emergencia: [
      `Estou aqui com você, mas em momentos de dor muito intensa, conversar com uma pessoa preparada faz toda a diferença. Ligue gratuitamente para o CVV no 188 (atendimento 24h) ou chame alguém de confiança agora.`,
      `Por favor, não enfrente isso sozinho(a). O CVV atende 24 horas pelo telefone 188 de forma gratuita e sigilosa. Você também pode clicar em "Rede de Apoio" ali em cima.`
    ],
    positivo: [
      `Que notícia boa! Fico muito feliz em ler isso. O que deixou seu dia mais leve hoje?`,
      `Que maravilha! Aproveite bastante esse sentimento bom — você merece dias tranquilos assim.`,
      `Que ótimo! Que tal registrar esse momento positivo lá no seu Diário de Humor para lembrar depois?`
    ],
    geral: [
      `Entendi... Me conta um pouco mais sobre isso, como você reagiu nessa situação?`,
      `Faz todo sentido você se sentir assim diante disso. O que você acha que mais te ajudaria agora?`,
      `Estou acompanhando cada palavra. Se pudesse mudar uma coisa no seu dia de hoje, o que seria?`,
      `Obrigada por confiar em mim para conversar. Como isso está afetando o seu dia a dia?`,
      `Compreendo perfeitamente. Às vezes a gente só precisa de um espaço calmo para organizar as ideias, né?`,
      `Continue, estou te ouvindo com atenção. O que mais passou pela sua cabeça depois disso?`
    ]
  };

  function escolherSemRepetir(categoria) {
    const opcoes = bancoRespostas[categoria] || bancoRespostas.geral;
    const disponiveis = opcoes.filter((frase) => !respostasUsadas.has(frase));

    // Se todas daquela categoria já foram usadas, mistura com as gerais ainda não usadas
    const listaFinal = disponiveis.length > 0
      ? disponiveis
      : bancoRespostas.geral.filter((frase) => !respostasUsadas.has(frase));

    // Se realmente esgotou tudo na sessão, reinicia o controle
    const pool = listaFinal.length > 0 ? listaFinal : opcoes;
    const escolhida = pool[Math.floor(Math.random() * pool.length)];

    respostasUsadas.add(escolhida);
    return escolhida;
  }

  function gerarRespostaIA(mensagemUsuario) {
    const msg = mensagemUsuario.toLowerCase().trim();

    if (/^(oi|olá|ola|ei|eai|e aí|bom dia|boa tarde|boa noite|tudo bem)/.test(msg)) {
      return escolherSemRepetir('saudacao');
    }
    if (msg.includes('morrer') || msg.includes('suic') || msg.includes('me matar') || msg.includes('não aguento mais') || msg.includes('nao aguento mais')) {
      return escolherSemRepetir('emergencia');
    }
    if (msg.includes('sozinh') || msg.includes('ninguém') || msg.includes('ninguem') || msg.includes('abandonad')) {
      return escolherSemRepetir('sozinho');
    }
    if (msg.includes('ansios') || msg.includes('ansiedade') || msg.includes('nervos') || msg.includes('medo') || msg.includes('pânico') || msg.includes('panico') || msg.includes('coração')) {
      return escolherSemRepetir('ansiedade');
    }
    if (msg.includes('triste') || msg.includes('chorar') || msg.includes('chorando') || msg.includes('mal') || msg.includes('desanimad') || msg.includes('angustia')) {
      return escolherSemRepetir('tristeza');
    }
    if (msg.includes('prova') || msg.includes('escola') || msg.includes('estudo') || msg.includes('senai') || msg.includes('trabalho') || msg.includes('projeto') || msg.includes('banca')) {
      return escolherSemRepetir('estudos');
    }
    if (msg.includes('cansad') || msg.includes('exausta') || msg.includes('exausto') || msg.includes('sono') || msg.includes('dormir') || msg.includes('esgotad')) {
      return escolherSemRepetir('cansaco');
    }
    if (msg.includes('raiva') || msg.includes('ódio') || msg.includes('odio') || msg.includes('estress') || msg.includes('irritad') || msg.includes('brav')) {
      return escolherSemRepetir('raiva');
    }
    if (msg.includes('bem') || msg.includes('feliz') || msg.includes('melhor') || msg.includes('ótimo') || msg.includes('otimo') || msg.includes('alegre') || msg.includes('obrigad')) {
      return escolherSemRepetir('positivo');
    }

    return escolherSemRepetir('geral');
  }

  function adicionarMensagem(texto, autor) {
    const row = document.createElement('div');
    row.className = `message-row ${autor === 'user' ? 'user-row' : 'bot-row'}`;

    const bubble = document.createElement('div');
    bubble.className = `message-bubble ${autor === 'user' ? 'user-bubble' : 'bot-bubble'}`;
    bubble.textContent = texto;

    const avatar = document.createElement('div');
    avatar.className = `avatar-circle ${autor === 'user' ? 'user-avatar' : 'bot-avatar'}`;
    avatar.innerHTML = autor === 'user' ? userAvatarSVG : botAvatarSVG;

    if (autor === 'user') {
      row.appendChild(bubble);
      row.appendChild(avatar);
    } else {
      row.appendChild(avatar);
      row.appendChild(bubble);
    }

    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const texto = chatInput.value.trim();
      if (!texto) return;

      adicionarMensagem(texto, 'user');
      chatInput.value = '';

      setTimeout(() => {
        const resposta = gerarRespostaIA(texto);
        adicionarMensagem(resposta, 'bot');
      }, 650);
    });
  }

  if (optDesabafar) {
    optDesabafar.addEventListener('click', (e) => {
      e.preventDefault();
      adicionarMensagem('Pode falar à vontade, estou te ouvindo com atenção. O que mais está passando pela sua cabeça?', 'bot');
      chatInput.focus();
    });
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition && btnMic) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'pt-BR';
    recognition.continuous = false;

    btnMic.addEventListener('click', () => {
      try {
        btnMic.classList.add('recording');
        chatInput.placeholder = 'Ouvindo... pode falar...';
        recognition.start();
      } catch (e) {
        btnMic.classList.remove('recording');
      }
    });

    recognition.onresult = (event) => {
      chatInput.value = event.results[0][0].transcript;
      chatInput.focus();
    };

    recognition.onend = () => {
      btnMic.classList.remove('recording');
      chatInput.placeholder = 'Digite sua mensagem...';
    };
  }
});