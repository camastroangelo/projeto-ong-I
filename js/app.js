/* Anjos de Pelo - JS Principal*/

// UTILITÁRIOS 
function selecionar(seletor) {
  return document.querySelector(seletor);
}

function apenasDigitos(valor = "") {
  return (valor || "").toString().replace(/\D/g, "");
}

// MASCARAS 
function formatCPF(valor) {
  const d = apenasDigitos(valor).slice(0,11);
  let r = d;
  if (d.length > 9) r = d.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, "$1.$2.$3-$4");
  else if (d.length > 6) r = d.replace(/(\d{3})(\d{3})(\d{1,3})/, "$1.$2.$3");
  else if (d.length > 3) r = d.replace(/(\d{3})(\d{1,3})/, "$1.$2");
  return r;
}

function formatCEP(valor) {
  const d = apenasDigitos(valor).slice(0,8);
  if (d.length > 5) return d.replace(/(\d{5})(\d{1,3})/, "$1-$2");
  return d;
}

function formatTelefone(valor) {
  const d = apenasDigitos(valor).slice(0,11); // 10 ou 11 dígitos
  if (d.length <= 2) return d;
  if (d.length <= 6) return d.replace(/(\d{2})(\d{1,4})/, "($1) $2");
  if (d.length <= 10) return d.replace(/(\d{2})(\d{4})(\d{1,4})?/, "($1) $2-$3").replace(/-undefined$/,'');
  // 11 dígitos (celular com 9 dígitos)
  return d.replace(/(\d{2})(\d{5})(\d{1,4})/, "($1) $2-$3");
}

function adicionarMascaraInputs() {
  const inputCPF = selecionar("#CPF");
  const inputCEP = selecionar("#cep");
  const inputTel = selecionar("#telefone");

  if (inputCPF) {
    inputCPF.addEventListener("input", (e) => {
      const pos = inputCPF.selectionStart;
      inputCPF.value = formatCPF(inputCPF.value);
     
      inputCPF.setSelectionRange(inputCPF.value.length, inputCPF.value.length);
    });
 
    inputCPF.addEventListener("blur", () => {
      inputCPF.value = formatCPF(inputCPF.value);
    });
  }

  if (inputCEP) {
    inputCEP.addEventListener("input", (e) => {
      inputCEP.value = formatCEP(inputCEP.value);
      inputCEP.setSelectionRange(inputCEP.value.length, inputCEP.value.length);
    });
  }

  if (inputTel) {
    inputTel.addEventListener("input", (e) => {
      inputTel.value = formatTelefone(inputTel.value);
      inputTel.setSelectionRange(inputTel.value.length, inputTel.value.length);
    });
  }
}

// SPA SIMPLES 
function carregarConteudo(pagina) {
  const conteudo = selecionar("main");
  if (!conteudo) return;

  const paginas = {
    inicio: `
      <section>
        <h2>Quem Somos</h2>
        <p>A ONG Anjos de Pelo nasceu do sonho de um pequeno grupo de protetores independentes...</p>
        <p>Com o tempo, o trabalho ganhou força nas redes sociais...</p>
        <p>Hoje, a Anjos de Pelo atua com amor e solidariedade!</p>
      </section>
    `,
    projetos: `
      <section>
        <h2>Projetos em Andamento</h2>
        <p>Nossos principais projetos incluem mutirões de castração, feiras de adoção e campanhas de arrecadação de ração.</p>
      </section>
    `,
    doacao: `
      <section>
        <h2>Faça Parte Dessa Corrente do Bem</h2>
        <form id="formDoacao">
          <label>Nome: <input type="text" id="nome" required></label><br>
          <label>Email: <input type="email" id="email" required></label><br>
          <button type="submit">Doar</button>
        </form>
      </section>
    `
  };

  conteudo.innerHTML = paginas[pagina] || "<p>Página não encontrada.</p>";

  if (pagina === "doacao") configurarFormulario();
}

//VALIDAÇÃO DE FORMULÁRIOS 
function configurarFormulario() {

  const form = selecionar(".form-doacao") || selecionar("#formDoacao") || selecionar("form");
  if (!form) return;

 
  adicionarMascaraInputs();

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = selecionar("#nome");
    const email = selecionar("#email");
    const cpf = selecionar("#CPF");
    const telefone = selecionar("#telefone");
    const cep = selecionar("#cep");

    let erros = [];

    if (nome && nome.value.trim() === "")
      erros.push("O nome completo é obrigatório.");

    if (email) {
      const valor = email.value.trim();
 
      if (valor === "" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor))
        erros.push("Digite um e-mail válido.");
    }

    if (cpf) {
      const d = apenasDigitos(cpf.value);
      if (d.length !== 11) erros.push("CPF deve conter 11 dígitos (formato 000.000.000-00).");
    }

    if (telefone) {
      const d = apenasDigitos(telefone.value);
      if (!(d.length === 10 || d.length === 11)) erros.push("Telefone deve conter 10 ou 11 dígitos (formato (00) 00000-0000).");
    }

    if (cep) {
      const d = apenasDigitos(cep.value);
      if (d.length !== 8) erros.push("CEP deve conter 8 dígitos (formato 00000-000).");
    }

    if (erros.length > 0) {
      alert("⚠ Corrija os seguintes erros:\n\n" + erros.join("\n"));
      return;
    }

    
    const nomeParaSalvar = (nome && nome.value.trim()) ? nome.value.trim() : "";
    if (nomeParaSalvar) {
      localStorage.setItem("ultimoDoador", nomeParaSalvar);
      localStorage.setItem("nomeDoador", nomeParaSalvar);
    }

    alert(`🎉 Obrigado pela sua doação, ${nomeParaSalvar || "amigo"}!`);
    form.reset();
  });
}

//SAUDACAO VISÍVEL NA PÁGINA 
function saudacaoVisivel() {
  const nomeSalvo = localStorage.getItem("ultimoDoador") || localStorage.getItem("nomeDoador");
  const areaMensagem = document.getElementById("mensagemBoasVindas");
  if (nomeSalvo && areaMensagem) {
    areaMensagem.textContent = `Bem-vindo (a) de volta, ${nomeSalvo}! 💛`;

  }
}

/* Modo escuro */
// js/app.js

// ===== MODO ESCURO =====
document.addEventListener("DOMContentLoaded", function() {
  const botaoModoEscuro = document.getElementById("modo-escuro");

  if (botaoModoEscuro) {
    botaoModoEscuro.addEventListener("click", function() {
      document.body.classList.toggle("modo-escuro");
      localStorage.setItem("modoEscuroAtivo", document.body.classList.contains("modo-escuro"));
    });
  }

  // aplica modo salvo ao carregar qualquer página
  if (localStorage.getItem("modoEscuroAtivo") === "true") {
    document.body.classList.add("modo-escuro");
  }
});

 

// Salvar preferência no localStorage
function salvarPreferencia() {
  const modoEscuroAtivo = document.body.classList.contains("modo-escuro");
  localStorage.setItem("modoEscuro", modoEscuroAtivo);
}

// Aplicar modo salvo ao carregar qualquer página
function aplicarPreferencia() {
  const modoSalvo = localStorage.getItem("modoEscuro") === "true";
  if (modoSalvo) {
    document.body.classList.add("modo-escuro");
  }
}


//INICIALIZAÇÃO 
document.addEventListener("DOMContentLoaded", () => {
  saudacaoVisivel();

  const path = window.location.pathname;
  if (path.includes("cadastro.html") || path.includes("doacao") || path.includes("cadastro")) {
    configurarFormulario();
  }

  adicionarMascaraInputs();

  document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", (e) => {
      // se quiser ativar SPA, descomente as 3 linhas abaixo:
      // e.preventDefault();
      // const pagina = link.getAttribute("href").replace(".html", "");
      // carregarConteudo(pagina);
    });
  });
});
