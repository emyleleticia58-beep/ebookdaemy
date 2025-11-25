// emy.js

// 1) Carregamento dinâmico de conteúdo via JSON + Favoritos com localStorage   


fetch("data/conteudo.json")
    .then(res => res.json())
    .then(capitulos => {
        const container = document.getElementById("conteudo-dinamico");

        capitulos.forEach(cap => {
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <h3>${cap.titulo}</h3>
                <p>${cap.texto}</p>
                <button class="btn fav-btn" data-item="${cap.titulo}">
                    Favoritar
                </button>
            `;
            container.appendChild(card);
        });

        iniciarFavoritos(); 
    });

    function iniciarFavoritos() {
    const botoes = document.querySelectorAll(".fav-btn");

    botoes.forEach(btn => {
        btn.addEventListener("click", () => {
            const item = btn.dataset.item;

            let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
            if (!favoritos.includes(item)) favoritos.push(item);

            localStorage.setItem("favoritos", JSON.stringify(favoritos));
            atualizarListaFavoritos();
        });
    });

    atualizarListaFavoritos();
}

function atualizarListaFavoritos() {
    const lista = document.getElementById("favoritos-lista");
    lista.innerHTML = "";

    const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    favoritos.forEach(f => {
        const li = document.createElement("li");
        li.textContent = f;
        lista.appendChild(li);
    });
}
// 2) Dark / Light mode (com localStorage e preferências do sistema)
(function themeToggleInit(){
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const storageKey = 'site-theme'; // 'dark' | 'light'

  function applyTheme(theme){
    if (theme === 'dark') {
      root.classList.add('dark');
      btn.setAttribute('aria-pressed', 'true');
    } else {
      root.classList.remove('dark');
      btn.setAttribute('aria-pressed', 'false');
    }
  }

  // Detect stored or system preference
  const stored = localStorage.getItem(storageKey);
  if (stored === 'dark' || stored === 'light') {
    applyTheme(stored);
  } else {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }

  // Toggle on click
  btn && btn.addEventListener('click', () => {
    const isDark = root.classList.contains('dark');
    const next = isDark ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(storageKey, next);
  });

  // Optional: respond to system changes if user hasn't chosen
  window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    const storedPref = localStorage.getItem(storageKey);
    if (!storedPref) applyTheme(e.matches ? 'dark' : 'light');
  });
})();


// 3) Validação do formulário com feedback acessível
(function formValidationInit){
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nome = form.querySelector('#nome');
  const email = form.querySelector('#email');
  const mensagem = form.querySelector('#mensagem');

  const errNome = document.getElementById('error-nome');
  const errEmail = document.getElementById('error-email');
  const errMensagem = document.getElementById('error-mensagem');
  const status = document.getElementById('form-status');

  function showError(el, message){
    el.textContent = message || '';
  }

  function validateEmail(value){
    // Checagem simples e robusta (não exaustiva)
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  function validateAll(){
    let ok = true;

    // Nome
    if (!nome.value.trim()) {
      showError(errNome, 'Por favor, informe seu nome.');
      ok = false;
    } else {
      showError(errNome, '');
    }

    // Email
    if (!email.value.trim()) {
      showError(errEmail, 'Por favor, informe seu e-mail.');
      ok = false;
    } else if (!validateEmail(email.value)) {
      showError(errEmail, 'E-mail inválido. Ex: nome@dominio.com');
      ok = false;
    } else {
      showError(errEmail, '');
    }

    // Mensagem
    if (!mensagem.value.trim() || mensagem.value.trim().length < 10) {
      showError(errMensagem, 'Escreva uma mensagem com pelo menos 10 caracteres.');
      ok = false;
    } else {
      showError(errMensagem, '');
    }

    return ok;
  }

  // Validação em tempo real (opcional)
  [nome, email, mensagem].forEach(input => {
    input.addEventListener('input', () => {
      // limpar status geral enquanto edita
      if (status) { status.textContent = ''; status.className = 'form-status'; }
      validateAll();
    });
  });

  // Ao submeter
  form.addEventListener('submit'), (e) => {
    e.preventDefault();
    status.textContent = '';
    status.className = 'form-status';

    const valid = validateAll();
    if (!valid) {
      // Focar no primeiro erro para acessibilidade
      const firstError = form.querySelector('.error:not(:empty)');
      if (firstError) {
        const related = firstError.previousElementSibling; // assumed input before error div
        if (related && typeof related.focus === 'function') related.focus();
      }
      status.textContent = 'Corrija os erros acima e tente novamente.';
      status.classList.add('error');
      return;
    }

    // Simular envio (substitua por fetch/ajax real se tiver endpoint)
    status.textContent = 'Enviando...';
    status.classList.remove('error');

    // Simulação de envio assíncrono
    setTimeout(() => {
      form.reset();
      status.textContent = 'Mensagem enviada com sucesso! Obrigada 🙂';
      status.classList.add('success');
    }, 850);
  });
})();
