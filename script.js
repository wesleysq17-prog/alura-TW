let cardContainer = document.querySelector(".card-container");

// --- BASE DE CONHECIMENTO (DADOS) ---
// Adicionei descrições mais ricas para o Chatbot ter o que falar
let dados = [
  { "nome": "Python", "descrição": "O Python é a linguagem da IA e Data Science. Famosa por sua sintaxe simples e legibilidade.", "link": "https://docs.python.org/pt-br/3/" },
  { "nome": "HTML", "descrição": "O HTML é a linguagem de marcação base de toda a Web. Estrutura o conteúdo das páginas.", "link": "https://developer.mozilla.org/pt-BR/docs/Web/HTML" },
  { "nome": "JavaScript", "descrição": "Linguagem de programação essencial para interatividade web, rodando no navegador e servidores.", "link": "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript" },
  { "nome": "CSS", "descrição": "Linguagem de folhas de estilo usada para estilização, cores e layout de páginas web.", "link": "https://developer.mozilla.org/pt-BR/docs/Web/CSS" },
  { "nome": "Java", "descrição": "Linguagem robusta, multiplataforma e orientada a objetos. Muito usada em sistemas corporativos.", "link": "https://www.java.com/pt-BR/" },
  { "nome": "C#", "descrição": "Linguagem poderosa da Microsoft para o ecossistema .NET, jogos (Unity) e aplicações empresariais.", "link": "https://learn.microsoft.com/pt-br/dotnet/csharp/" },
  { "nome": "PHP", "descrição": "Linguagem de script popular especialmente adequada para desenvolvimento web e back-end.", "link": "https://www.php.net/" },
  { "nome": "Swift", "descrição": "Linguagem moderna e rápida criada pela Apple para desenvolvimento de apps iOS e macOS.", "link": "https://www.swift.org/" },
  { "nome": "Kotlin", "descrição": "Linguagem moderna, concisa e segura. É a linguagem oficial para desenvolvimento Android.", "link": "https://kotlinlang.org/" },
  { "nome": "Ruby", "descrição": "Linguagem dinâmica focada em simplicidade e produtividade. Famosa pelo framework Rails.", "link": "https://www.ruby-lang.org/pt/" },
  { "nome": "Go", "descrição": "Linguagem eficiente desenvolvida pelo Google. Ótima para sistemas escaláveis e concorrência.", "link": "https://go.dev/" },
  { "nome": "Rust", "descrição": "Linguagem focada em performance e segurança de memória. Garante thread-safety.", "link": "https://www.rust-lang.org/pt-BR" }
];

// --- FUNÇÃO DE BUSCA DO SITE ---
function iniciarBusca() {
    let inputTexto = document.getElementById("main-search-input").value.toLowerCase();

    if (inputTexto === "") {
        renderizarCards(dados);
        return;
    }

    let resultados = [];

    for (let dado of dados) {
        let nome = dado.nome.toLowerCase();
        let descricao = dado.descrição.toLowerCase();

        if (nome.includes(inputTexto) || descricao.includes(inputTexto)) {
            resultados.push(dado);
        }
    }

    renderizarCards(resultados);

    if (resultados.length === 0) {
        cardContainer.innerHTML = `<p style="color: #94A3B8; text-align: center; width: 100%; font-size: 1.2rem;">Nenhum resultado encontrado para <span style="color: #00F4BF">"${inputTexto}"</span></p>`;
    }
}

// --- RENDERIZAÇÃO DOS CARDS (COM EFEITO DE VIDRO) ---
function renderizarCards(listaDeDados) {
    cardContainer.innerHTML = '';

    for (let dado of listaDeDados) {
        let article = document.createElement("article");
        article.classList.add("card");

        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <div class="card-info">
                <p>${dado.descrição}</p>
                <a href="${dado.link}" target="_blank" class="card-btn">
                    Inicializar Protocolo
                </a>
            </div>
        `;

        cardContainer.appendChild(article);
    }
}

// --- LÓGICA DO CHATBOT ---

function toggleChat() {
    let chatWindow = document.getElementById("chat-window");
    if (chatWindow.style.display === "flex") {
        chatWindow.style.display = "none";
    } else {
        chatWindow.style.display = "flex";
        document.getElementById("chat-input").focus();
    }
}

function handleChatKey(event) {
    if (event.key === "Enter") {
        enviarMensagemChat();
    }
}

function enviarMensagemChat() {
    let inputField = document.getElementById("chat-input");
    let userText = inputField.value.trim();

    if (userText === "") return;

    // Adiciona mensagem do usuário
    addMessage(userText, "user-message");
    inputField.value = "";

    // Simula "pensando" e responde
    setTimeout(() => {
        let resposta = gerarRespostaIA(userText);
        addMessage(resposta, "bot-message");
    }, 600);
}

function addMessage(text, className) {
    let chatMessages = document.getElementById("chat-messages");
    let msgDiv = document.createElement("div");
    msgDiv.classList.add("message", className);
    msgDiv.innerText = text;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight; // Rola para baixo
}

// O "Cérebro" da IA
function gerarRespostaIA(pergunta) {
    pergunta = pergunta.toLowerCase();

    // 1. Saudações
    if (pergunta.includes("oi") || pergunta.includes("olá") || pergunta.includes("tudo bem")) {
        return "Olá, humano! Estou operante. Sobre qual tecnologia deseja saber?";
    }

    // 2. Procura na Base de Dados
    for (let dado of dados) {
        let nome = dado.nome.toLowerCase();
        if (pergunta.includes(nome)) {
            return `[${dado.nome}]: ${dado.descrição} \n\nPosso te levar à documentação se clicar no card principal.`;
        }
    }

    // 3. Respostas Genéricas
    if (pergunta.includes("web") || pergunta.includes("site")) {
        return "Para desenvolvimento Web, recomendo estudar HTML, CSS e JavaScript. Temos informações sobre eles aqui!";
    }

    // 4. Fallback
    return "Minha base de dados ainda não possui essa informação específica. Tente digitar o nome de uma linguagem (ex: 'Java', 'Python').";
}

// Carrega tudo ao iniciar
window.addEventListener('load', () => renderizarCards(dados));

// Permite Enter na Busca Principal
let mainInput = document.getElementById("main-search-input");
mainInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        iniciarBusca();
    }
});