// ==========================================
// 1. CONFIGURAÇÃO DO FIREBASE (v13 Modular)
// ==========================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import { getDatabase, ref, get, child, set, remove } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyA9y0tW7OH3hXPJD1RZsIntBb76KOYZxvA",
  authDomain: "prova-1ds-trim3-b1.firebaseapp.com",
  databaseURL: "https://prova-1ds-trim3-b1-default-rtdb.firebaseio.com",
  projectId: "prova-1ds-trim3-b1",
  storageBucket: "prova-1ds-trim3-b1.firebasestorage.app",
  messagingSenderId: "266741572349",
  appId: "1:266741572349:web:c4bcd4e8388585e21fd494"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// ==========================================
// 2. LISTA OFICIAL DE ESTUDANTES (33 ALUNOS - ORDEM DA CHAMADA)
// ==========================================
const studentList = [
  "AGATHA RAFAELLY",
  "ALICE GABRIELY",
  "ARTHUR DOS SANTOS",
  "ARTHUR GARDIN",
  "ARTHUR TOKARSKI",
  "BERNARDO ARAÚJO",
  "BERNARDO FELIPE",
  "CAETANO RAMOS",
  "EDUARDA VITÓRIA",
  "EMANUELLY STRESSER",
  "EMILI FERREIRA",
  "ENZO GRAMACHO",
  "ENZO LOPES",
  "GABRIEL GONÇALVES",
  "GABRIEL SOARES",
  "HELLENA PEREIRA",
  "HELOÍSE HADARA",
  "ISABELA SOPHIA",
  "ISABELLE BATISTA",
  "IZABELLY CRISTINA",
  "JOÃO PEDRO",
  "LAÍSA RUSKE",
  "LUCCA CECCATO",
  "MARIA EDUARDA",
  "MARIA VITÓRIA",
  "PEDRO HENRIQUE",
  "SOPHIA SOARES",
  "STEPHANY IORRANA",
  "STEPHANY VITÓRIA",
  "VICTÓRIO HENRIQUE",
  "VINÍCIUS BERNARDO",
  "GABRIEL SANTANNA",
  "BERNARDO HIDALGO"
];

// ==========================================
// 3. BANCO DE 30 QUESTÕES - PORTUGOL STUDIO (8ºF)
// ==========================================
const questionBank = [
  { id: 1, text: "O Portugol é uma linguagem de programação criada com o objetivo de:", options: ["Ensinar a lógica de programação em português", "Desenvolver jogos em 3D profissionais", "Substituir o HTML nos sites", "Criar aplicativos para celulares Android"], answer: "Ensinar a lógica de programação em português" },
  { id: 2, text: "Qual é a função do Portugol Studio no nosso computador?", options: ["É a ferramenta onde digitamos, executamos e vemos o programa rodar", "É um navegador de internet como o Chrome", "É um editor de fotos e imagens", "É um antivírus para proteção de dados"], answer: "É a ferramenta onde digitamos, executamos e vemos o programa rodar" },
  { id: 3, text: "No Portugol Studio, qual símbolo ou caractere representa o botão de executar o código?", options: ["Um ícone de play (▶️)", "Um símbolo de mais (+)", "Uma chave ({})", "Uma estrela (*)"], answer: "Um ícone de play (▶️)" },
  { id: 4, text: "Na metáfora do armário e gavetas, o que representa uma 'variável' na memória do computador?", options: ["Uma gaveta com etiqueta que guarda uma informação específica", "O cabo de energia da máquina", "A tela do monitor onde vemos as frases", "O botão de desligar o computador"], answer: "Uma gaveta com etiqueta que guarda uma informação específica" },
  { id: 5, text: "Qual tipo de dado deve ser utilizado para guardar o nome de uma pessoa ou uma frase?", options: ["cadeia", "inteiro", "real", "logico"], answer: "cadeia" },
  { id: 6, text: "Valores armazenados em variáveis do tipo 'cadeia' devem ficar obrigatoriamente entre:", options: ["Aspas duplas ( \" \" )", "Parênteses ( ( ) )", "Colchetes ( [ ] )", "Barra e asterisco ( /* */ )"], answer: "Aspas duplas ( \" \" )" },
  { id: 7, text: "Se precisamos guardar a idade de um aluno em anos (ex: 13 ou 14), qual tipo de variável é mais adequado?", options: ["inteiro", "real", "cadeia", "caracter"], answer: "inteiro" },
  { id: 8, text: "Para armazenar o preço de um lanche na cantina (ex: 15.50), qual tipo de variável devemos declarar?", options: ["real", "inteiro", "cadeia", "vazio"], answer: "real" },
  { id: 9, text: "Qual das opções a seguir é um exemplo correto de valor do tipo 'real'?", options: ["1.75", "13", "\"Guerreiro\"", "falso"], answer: "1.75" },
  { id: 10, text: "Ao nomear uma variável no Portugol Studio, qual das regras abaixo deve ser respeitada para evitar erros?", options: ["Não usar espaços nem acentos no nome da variável", "Começar o nome sempre com um número", "Usar aspas no nome da variável", "Escrever tudo em letras maiúsculas obrigatoriamente"], answer: "Não usar espaços nem acentos no nome da variável" },
  { id: 11, text: "Qual é a função do comando 'escreva()' em Portugol?", options: ["Exibir textos ou resultados na tela para o usuário", "Aguardar o usuário digitar algo no teclado", "Apagar os dados da memória", "Fechar a janela do programa"], answer: "Exibir textos ou resultados na tela para o usuário" },
  { id: 12, text: "O comando 'leia()' é utilizado para:", options: ["Aguardar e guardar o dado digitado pelo usuário em uma variável", "Imprimir um relatório no papel", "Tocar um som no alto-falante", "Mudar a cor de fundo do programa"], answer: "Aguardar e guardar o dado digitado pelo usuário em uma variável" },
  { id: 13, text: "Para pular uma linha na saída de texto do comando 'escreva()', usamos o caractere especial:", options: ["\\n", "\\p", "/pula", "==pula=="], answer: "\\n" },
  { id: 14, text: "No comando 'escreva()', o que usamos para juntar (concatenar) um texto fixo com o valor de uma variável?", options: ["Vírgula ( , )", "Ponto final ( . )", "Símbolo de e comercial ( & )", "Traço ( - )"], answer: "Vírgula ( , )" },
  { id: 15, text: "Dentro do comando escreva(\"Olá\", nome), a palavra entre aspas (\"Olá\") representa:", options: ["Um texto fixo que será exibido exatamente como foi escrito", "O nome de uma variável", "O nome do comando de entrada", "Um número inteiro"], answer: "Um texto fixo que será exibido exatamente como foi escrito" },
  { id: 16, code: "cadeia cor\ncadeia animal\ncor = \"Azul\"\nanimal = \"Cobra\"\nescreva(cor, animal, \"123\")", text: "Qual será a saída gerada pelo trecho de código acima?", options: ["AzulCobra123", "cor animal 123", "Azul Cobra 123", "Erro de compilação"], answer: "AzulCobra123" },
  { id: 17, text: "No programa 'Gerador de Nickname Gamer', as variáveis 'cor' e 'animal' foram declaradas com qual tipo?", options: ["cadeia", "inteiro", "real", "logico"], answer: "cadeia" },
  { id: 18, code: "cadeia nomeHeroi = \"Mage\"\ninteiro nivel = 10\nescreva(nomeHeroi, \" - Lvl \", nivel)", text: "Qual a saída exata impressa pelo comando escreva acima?", options: ["Mage - Lvl 10", "nomeHeroi - Lvl nivel", "Mage Lvl 10", "10 - Lvl Mage"], answer: "Mage - Lvl 10" },
  { id: 19, text: "No cadastro de um personagem de RPG, se declararmos a variável 'nivel' como 'cadeia' em vez de 'inteiro':", options: ["Ela guardará o número como texto, impedindo contas matemáticas futuras", "O programa pegará fogo", "O nível passará a ter casas decimais automaticamente", "O Portugol Studio converterá sozinho para número real"], answer: "Ela guardará o número como texto, impedindo contas matemáticas futuras" },
  { id: 20, code: "inteiro idadeAnos = 10\ninteiro diasAproximados\ndiasAproximados = idadeAnos * 365\nescreva(diasAproximados)", text: "Qual valor será exibido na tela ao executar o código?", options: ["3650", "365", "10", "36510"], answer: "3650" },
  { id: 21, text: "Qual operador matemático é utilizado no Portugol para realizar a multiplicação da idade por 365?", options: ["Asterisco ( * )", "Letra X ( x )", "Barra ( / )", "Sinal de mais ( + )"], answer: "Asterisco ( * )" },
  { id: 22, code: "cadeia lanche = \"Pipoca\"\nreal preco = 12.50\nescreva(\"Pedido: \", lanche, \" R$ \", preco)", text: "Qual a saída deste código?", options: ["Pedido: Pipoca R$ 12.50", "Pedido: lanche R$ preco", "Pipoca 12.50", "Erro de tipo de dado"], answer: "Pedido: Pipoca R$ 12.50" },
  { id: 23, text: "Por que a variável 'preco' na atividade da Lanchonete deve ser do tipo 'real'?", options: ["Porque valores em dinheiro possuem centavos (casas decimais)", "Porque lanches só aceitam texto", "Porque o tipo 'inteiro' não aceita números", "Para o Portugol conseguir aplicar desconto sozinho"], answer: "Porque valores em dinheiro possuem centavos (casas decimais)" },
  { id: 24, code: "cadeia amigo = \"Pedro\"\ncadeia lugar = \"Pátio\"\nescreva(amigo, \" está no \", lugar)", text: "Qual será a mensagem exibida?", options: ["Pedro está no Pátio", "amigo está no lugar", "Pedroestá noPátio", "Erro de sintaxe"], answer: "Pedro está no Pátio" },
  { id: 25, text: "Na atividade 'Gerador de Histórias Malucas', foram utilizadas 3 variáveis de qual tipo?", options: ["Todas do tipo cadeia", "Duas do tipo inteiro e uma real", "Todas do tipo real", "Duas do tipo cadeia e uma inteiro"], answer: "Todas do tipo cadeia" },
  { id: 26, text: "Todo programa em Portugol Studio deve ter sua lógica principal escrita dentro da função:", options: ["inicio()", "principal()", "escreva()", "executar()"], answer: "inicio()" },
  { id: 27, text: "O bloco de código da função inicio() no Portugol fica delimitado por:", options: ["Chaves ( { } )", "Parênteses ( ( ) )", "Colchetes ( [ ] )", "Aspas ( \" \" )"], answer: "Chaves ( { } )" },
  { id: 28, text: "O que acontece se tentarmos ler um texto digitado pelo usuário dentro de uma variável do tipo 'inteiro'?", options: ["Ocorrerá um erro de conversão/tipo de dado no programa", "O programa salva o texto normalmente", "A variável apaga o texto", "O Portugol transforma o texto em zero automaticamente"], answer: "Ocorrerá um erro de conversão/tipo de dado no programa" },
  { id: 29, text: "Para inserir comentários no código que não são executados pelo computador, usamos:", options: ["Duas barras ( // )", "Dois pontos ( : )", "Sinal de igual ( == )", "Jogo da velha ( # )"], answer: "Duas barras ( // )" },
  { id: 30, text: "Qual é o resultado da expressão 5 + 5 * 2 no Portugol?", options: ["15", "20", "25", "10"], answer: "15" }
];

// Variáveis Globais
let selectedStudent = "";
let selectedQuestions = [];
let consolidatedData = [];
let focusLossCount = 0;

// Função auxiliar para normalizar nomes (ignora acentos/maiúsculas na busca entre 1ª e 2ª chamada)
function normalizeName(name) {
  return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().trim();
}

// ==========================================
// 4. MÓDULO DE SEGURANÇA E ANTI-COLA
// ==========================================
function applySecurityMeasures() {
  document.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    alert("O clique com o botão direito está desativado durante a avaliação.");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "PrintScreen" || e.keyCode === 44) {
      e.preventDefault();
      alert("Capturas de tela não são permitidas nesta avaliação.");
      return false;
    }

    if (
      (e.ctrlKey && (e.key === "c" || e.key === "C" || e.key === "u" || e.key === "U" || e.key === "p" || e.key === "P")) ||
      e.key === "F12"
    ) {
      e.preventDefault();
      alert("Este atalho foi desativado por questões de segurança da avaliação.");
      return false;
    }
  });

  document.addEventListener("visibilitychange", () => {
    const cardQuiz = document.getElementById("cardQuiz");
    if (cardQuiz && cardQuiz.style.display !== "none") {
      if (document.hidden) {
        focusLossCount++;
        cardQuiz.classList.add("blur-protection");
      } else {
        cardQuiz.classList.remove("blur-protection");
        alert(`ATENÇÃO ${selectedStudent}!\nVocê saiu da aba da prova ${focusLossCount} vez(es).\nLembre-se de que a troca de abas é registrada.`);
      }
    }
  });

  document.addEventListener("copy", (e) => e.preventDefault());
  document.addEventListener("cut", (e) => e.preventDefault());
  document.addEventListener("paste", (e) => e.preventDefault());
}

// ==========================================
// 5. INICIALIZAÇÃO
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("studentSelect")) {
    initStudentPage();
    applySecurityMeasures();
  }

  if (document.getElementById("adminTable")) {
    initAdminPage();
  }
});

// ==========================================
// 6. LÓGICA DO ESTUDANTE (1ª CHAMADA + RECUPERAÇÃO)
// ==========================================
let firstCallCache = {}; // Guarda os registros da 1ª chamada para consulta instantânea

async function initStudentPage() {
  const select = document.getElementById("studentSelect");
  
  // Preenche o dropdown na ordem exata da chamada
  studentList.forEach(student => {
    const opt = document.createElement("option");
    opt.value = student;
    opt.textContent = student;
    select.appendChild(opt);
  });

  // Carrega os dados da 1ª chamada em segundo plano para exibir a nota ao selecionar o nome
  try {
    const snapshot = await get(child(ref(database), "evaluations_8f"));
    if (snapshot.exists()) {
      const rawData = Object.values(snapshot.val());
      rawData.forEach(item => {
        firstCallCache[normalizeName(item.studentName)] = item;
      });
    }
  } catch (err) {
    console.error("Erro ao buscar histórico da 1ª chamada:", err);
  }

  // Evento ao mudar o nome no dropdown
  select.addEventListener("change", checkStudentStatus);

  document.getElementById("btnAdminAccess").addEventListener("click", () => {
    const pass = prompt("Digite a senha do Administrador:");
    if (pass === "masaju1820") {
      window.location.href = "admin.html";
    } else if (pass !== null) {
      alert("Senha incorreta!");
    }
  });

  document.getElementById("btnStart").addEventListener("click", startQuiz);
  document.getElementById("quizForm").addEventListener("submit", submitQuiz);
}

async function checkStudentStatus() {
  const select = document.getElementById("studentSelect");
  const statusBox = document.getElementById("statusBox");
  const statusMessage = document.getElementById("statusMessage");
  const btnStart = document.getElementById("btnStart");

  selectedStudent = select.value;

  if (!selectedStudent) {
    statusBox.style.display = "none";
    return;
  }

  statusBox.style.display = "block";
  statusMessage.innerHTML = "Consultando seu registro...";
  btnStart.style.display = "none";

  const studentKey = selectedStudent.replace(/[^a-zA-Z0-9]/g, "_");

  try {
    // 1. Verifica se o aluno JÁ FEZ esta 2ª chamada/recuperação
    const recSnapshot = await get(child(ref(database), `evaluations_8f_rec/${studentKey}`));

    if (recSnapshot.exists()) {
      statusMessage.innerHTML = `<span style="color: #c0392b; font-weight: bold;">⚠️ Você já realizou esta avaliação de 2ª Chamada / Recuperação!</span>`;
      btnStart.style.display = "none";
      return;
    }

    // 2. Consulta se o aluno possui nota na 1ª chamada
    const firstRecord = firstCallCache[normalizeName(selectedStudent)];

    if (firstRecord) {
      statusMessage.innerHTML = `
        📌 <strong>Status:</strong> Você realizou a 1ª chamada.<br>
        📊 <strong>Sua nota na 1ª chamada foi:</strong> <span style="color: #8b0000; font-size: 1.2rem; font-weight: bold;">${firstRecord.score.toFixed(1)}</span> (de 3,0).<br>
        <small style="color: #555;">Caso deseje tentar melhorar sua nota, clique no botão abaixo (você terá 1 única tentativa).</small>
      `;
      btnStart.textContent = "REFAZER A PROVA";
    } else {
      statusMessage.innerHTML = `
        📌 <strong>Status:</strong> Nenhum registro encontrado na 1ª chamada.<br>
        <small style="color: #555;">Clique no botão abaixo para realizar sua avaliação (você terá 1 única tentativa).</small>
      `;
      btnStart.textContent = "FAZER A PROVA";
    }

    btnStart.style.display = "block";

  } catch (err) {
    console.error(err);
    statusMessage.textContent = "Erro ao verificar dados no servidor. Tente novamente.";
  }
}

function startQuiz() {
  if (!selectedStudent) return;

  focusLossCount = 0;
  selectedQuestions = [...questionBank].sort(() => 0.5 - Math.random()).slice(0, 15);
  renderQuestions();

  document.getElementById("cardLogin").style.display = "none";
  document.getElementById("cardQuiz").style.display = "block";
  document.getElementById("studentGreeting").textContent = `Aluno: ${selectedStudent}`;
}

function renderQuestions() {
  const container = document.getElementById("questionsContainer");
  container.innerHTML = "";

  selectedQuestions.forEach((q, index) => {
    const shuffledOptions = [...q.options].sort(() => 0.5 - Math.random());

    const qDiv = document.createElement("div");
    qDiv.className = "card question-card";

    let codeHTML = q.code ? `<div class="code-block">${q.code}</div>` : "";

    let optionsHTML = shuffledOptions.map(opt => `
      <label class="option-label">
        <input type="radio" name="q_${index}" value="${opt}" required>
        <span>${opt}</span>
      </label>
    `).join("");

    qDiv.innerHTML = `
      <div class="question-title">${index + 1}. ${q.text}</div>
      ${codeHTML}
      <div class="options-group">${optionsHTML}</div>
    `;

    container.appendChild(qDiv);
  });
}

async function submitQuiz(e) {
  e.preventDefault();

  let correctCount = 0;

  selectedQuestions.forEach((q, index) => {
    const selectedOption = document.querySelector(`input[name="q_${index}"]:checked`);
    if (selectedOption && selectedOption.value === q.answer) {
      correctCount++;
    }
  });

  const finalScore = parseFloat((correctCount * 0.2).toFixed(1));
  const studentKey = selectedStudent.replace(/[^a-zA-Z0-9]/g, "_");
  const now = new Date();

  const record = {
    studentName: selectedStudent,
    score: finalScore,
    correctAnswers: correctCount,
    totalQuestions: 15,
    tabSwitches: focusLossCount,
    timestamp: now.toISOString(),
    formattedDate: now.toLocaleDateString("pt-BR") + " " + now.toLocaleTimeString("pt-BR")
  };

  try {
    // Grava no novo nó da 2ª chamada/recuperação sem apagar a 1ª chamada
    await set(ref(database, `evaluations_8f_rec/${studentKey}`), record);
    document.getElementById("cardQuiz").style.display = "none";
    document.getElementById("cardSuccess").style.display = "block";
  } catch (err) {
    console.error(err);
    alert("Erro ao salvar suas respostas no banco de dados.");
  }
}

// ==========================================
// 7. LÓGICA DO PAINEL ADMIN (CONSOLIDADO 1ª + 2ª CHAMADA)
// ==========================================
function initAdminPage() {
  document.getElementById("btnExit").addEventListener("click", () => {
    window.location.href = "index.html";
  });

  document.getElementById("btnExportCSV").addEventListener("click", exportToCSV);
  
  const btnReset = document.getElementById("btnResetData");
  if (btnReset) {
    btnReset.addEventListener("click", resetDatabase);
  }

  loadAdminData();
}

async function loadAdminData() {
  try {
    const dbRef = ref(database);
    const [snap1, snap2] = await Promise.all([
      get(child(dbRef, "evaluations_8f")),
      get(child(dbRef, "evaluations_8f_rec"))
    ]);

    const map1 = {};
    if (snap1.exists()) {
      Object.values(snap1.val()).forEach(item => {
        map1[normalizeName(item.studentName)] = item;
      });
    }

    const map2 = {};
    if (snap2.exists()) {
      Object.values(snap2.val()).forEach(item => {
        map2[normalizeName(item.studentName)] = item;
      });
    }

    const tbody = document.querySelector("#adminTable tbody");
    tbody.innerHTML = "";
    consolidatedData = [];

    let recSubmissionsCount = 0;
    let validFinalScores = [];

    // Percorre todos os 33 estudantes na ordem oficial da chamada
    studentList.forEach(student => {
      const norm = normalizeName(student);
      const rec1 = map1[norm];
      const rec2 = map2[norm];

      if (rec2) recSubmissionsCount++;

      const score1 = rec1 ? rec1.score : null;
      const score2 = rec2 ? rec2.score : null;

      // Calcula a maior nota entre as tentativas realizadas
      let bestScore = null;
      if (score1 !== null && score2 !== null) {
        bestScore = Math.max(score1, score2);
      } else if (score1 !== null) {
        bestScore = score1;
      } else if (score2 !== null) {
        bestScore = score2;
      }

      if (bestScore !== null) {
        validFinalScores.push(bestScore);
      }

      const rowObj = {
        studentName: student,
        score1: score1 !== null ? score1.toFixed(1) : "-",
        score2: score2 !== null ? score2.toFixed(1) : "-",
        bestScore: bestScore !== null ? bestScore.toFixed(1) : "Faltou",
        date2: rec2 ? rec2.formattedDate : "-",
        tabSwitches: rec2 ? (rec2.tabSwitches || 0) : 0
      };

      consolidatedData.push(rowObj);

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${rowObj.studentName}</strong></td>
        <td>${rowObj.score1}</td>
        <td>${rowObj.score2} ${rowObj.tabSwitches > 0 ? `<br><small style="color: #c0392b;">(Trocou aba ${rowObj.tabSwitches}x)</small>` : ''}</td>
        <td><strong style="color: #2c3e50;">${rowObj.bestScore}</strong></td>
        <td>${rowObj.date2}</td>
      `;
      tbody.appendChild(tr);
    });

    // Atualiza Métricas
    document.getElementById("mTotal").textContent = `${recSubmissionsCount} / 33`;

    if (validFinalScores.length > 0) {
      const avg = (validFinalScores.reduce((a, b) => a + b, 0) / validFinalScores.length).toFixed(1);
      const max = Math.max(...validFinalScores).toFixed(1);
      const min = Math.min(...validFinalScores).toFixed(1);

      document.getElementById("mAverage").textContent = avg;
      document.getElementById("mMax").textContent = max;
      document.getElementById("mMin").textContent = min;
    }

  } catch (err) {
    console.error(err);
  }
}

function exportToCSV() {
  if (consolidatedData.length === 0) {
    alert("Não há dados para exportar.");
    return;
  }

  let csvContent = "\uFEFF";
  csvContent += "Estudante;Nota 1a Chamada;Nota 2a Chamada;Nota Final (Maior);Data 2a Chamada\n";

  consolidatedData.forEach(item => {
    csvContent += `"${item.studentName}";"${item.score1}";"${item.score2}";"${item.bestScore}";"${item.date2}"\n`;
  });

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `relatorio_consolidado_8F_CESF.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

async function resetDatabase() {
  const confirmPass = prompt("ATENÇÃO: Isso apagará apenas os registros da 2ª CHAMADA / RECUPERAÇÃO (as notas da 1ª chamada serão preservadas).\nDigite a senha do admin para confirmar:");
  
  if (confirmPass === "masaju1820") {
    try {
      await remove(ref(database, "evaluations_8f_rec"));
      alert("Dados da 2ª chamada resetados com sucesso!");
      loadAdminData();
    } catch (err) {
      console.error(err);
      alert("Erro ao tentar resetar o banco de dados.");
    }
  } else if (confirmPass !== null) {
    alert("Senha incorreta! Operação cancelada.");
  }
}