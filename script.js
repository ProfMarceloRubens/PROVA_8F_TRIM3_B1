// ==========================================
// 1. CONFIGURAÇÃO DO BANCO DE DADOS (FIREBASE REST API)
// ==========================================
const DB_URL = "https://prova-1ds-trim3-b1-default-rtdb.firebaseio.com";

async function dbGet(path) {
  const res = await fetch(`${DB_URL}/${path}.json?t=${Date.now()}`);
  if (!res.ok) throw new Error(`Erro HTTP ${res.status} ao ler ${path}`);
  return await res.json();
}

async function dbPut(path, data) {
  const res = await fetch(`${DB_URL}/${path}.json`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error(`Erro HTTP ${res.status} ao salvar em ${path}`);
  return await res.json();
}

async function dbDelete(path) {
  const res = await fetch(`${DB_URL}/${path}.json`, {
    method: "DELETE"
  });
  if (!res.ok) throw new Error(`Erro HTTP ${res.status} ao apagar ${path}`);
}

// ==========================================
// 2. LISTA OFICIAL DE ESTUDANTES (33 ALUNOS - 8º ANO F)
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
// 3A. BANCO ORIGINAL DE 30 QUESTÕES (PROVA 1 & RECUPERAÇÃO 1 - 15q x 0,2 = 3,0)
// ==========================================
const questionBankP1 = [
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

// ==========================================
// 3B. BANCO EXPANSIVO PROVA 2 & RECUPERAÇÃO 2 (42 QUESTÕES: PORTUGOL, ED. DIGITAL, COMPUTAÇÃO BÁSICA E IA)
// Prova 2: Sorteia 30 questões x 0,1 = 3,0 | Recuperação 2: Sorteia 25 questões x 0,2 = 5,0
// ==========================================
const questionBankP2 = [
  // --- BLOCO 1: PORTUGOL (CONHECIMENTO E INTERPRETAÇÃO DE CÓDIGO) ---
  {
    id: 201,
    baseText: "Um algoritmo funciona de forma muito parecida com uma receita de bolo: ele possui uma sequência lógica de passos finitos que transformam dados de entrada (ingredientes) em uma saída esperada (o bolo pronto). Na programação em Portugol, essa estrutura segue o fluxo Entrada -> Processamento -> Saída.",
    text: "Com base no texto, quais comandos do Portugol representam, respectivamente, a etapa de ENTRADA de dados do usuário e a etapa de SAÍDA de informações na tela?",
    options: ["leia() e escreva()", "escreva() e leia()", "inicio() e cadeia", "inteiro e real"],
    answer: "leia() e escreva()"
  },
  {
    id: 202,
    baseText: "Uma estudante do 8º ano criou um programa no Portugol Studio para calcular o valor total de ingressos de cinema para uma excursão escolar. No código, ela declarou a quantidade de alunos e o valor unitário de cada ingresso, que custava R$ 14,50.",
    code: "inteiro qtdAlunos = 20\nreal valorIngresso = 14.50\nreal total\ntotal = qtdAlunos * valorIngresso\nescreva(\"Total a pagar: R$ \", total)",
    text: "Analisando o código desenvolvido pela estudante, por que a variável 'total' precisou ser declarada como 'real' e qual será o valor exibido na tela?",
    options: [
      "Porque o resultado envolve valores decimais (centavos) e exibirá 'Total a pagar: R$ 290.0' (ou 290)",
      "Porque o Portugol não aceita multiplicar 'inteiro' por 'real' e exibirá erro de sintaxe",
      "Porque 'total' guarda o nome dos alunos em texto e exibirá 'Total a pagar: R$ 14.50'",
      "Porque variáveis de cálculo sempre devem ser do tipo 'cadeia' e exibirá '20 * 14.50'"
    ],
    answer: "Porque o resultado envolve valores decimais (centavos) e exibirá 'Total a pagar: R$ 290.0' (ou 290)"
  },
  {
    id: 203,
    text: "No Portugol Studio, qual tipo de dado é utilizado exclusivamente para armazenar valores lógicos de decisão, ou seja, apenas 'verdadeiro' ou 'falso'?",
    options: ["logico", "cadeia", "inteiro", "real"],
    answer: "logico"
  },
  {
    id: 204,
    baseText: "Durante a aula de programação, Lucas tentou criar um programa para somar duas notas bimestrais. Porém, ao clicar no botão executar (▶️), o Portugol Studio acusou um erro logo nas primeiras linhas de declaração das variáveis.",
    code: "real nota 1 = 7.5\nreal 2nota = 8.0\nreal média = (nota 1 + 2nota) / 2",
    text: "Observando o código de Lucas, quais regras de nomenclatura de variáveis foram desrespeitadas?",
    options: [
      "Uso de espaço em branco ('nota 1'), início com número ('2nota') e uso de acento ('média')",
      "Uso da palavra 'real' antes do nome da variável e uso do sinal de igual (=)",
      "Falta de aspas duplas nos números 7.5 e 8.0",
      "Uso de parênteses na expressão matemática da média"
    ],
    answer: "Uso de espaço em branco ('nota 1'), início com número ('2nota') e uso de acento ('média')"
  },
  {
    id: 205,
    code: "inteiro a = 8\ninteiro b = 4\ninteiro resultado\nresultado = a + b * 3\nescreva(\"Resultado: \", resultado)",
    text: "Seguindo a ordem de precedência matemática aplicada pelo Portugol, qual será a saída exibida na tela?",
    options: ["Resultado: 20", "Resultado: 36", "Resultado: 15", "Resultado: 24"],
    answer: "Resultado: 20"
  },
  {
    id: 206,
    baseText: "Estruturas condicionais permitem que um programa tome decisões diferentes dependendo dos dados informados. No Portugol, usamos o bloco 'se (condicao) { ... } senao { ... }' para desviar o fluxo do algoritmo.",
    code: "real notaFinal = 5.8\nse (notaFinal >= 6.0) {\n  escreva(\"Aprovado!\")\n} senao {\n  escreva(\"Em recuperação!\")\n}",
    text: "Ao executar o trecho acima com notaFinal igual a 5.8, o que o computador fará?",
    options: [
      "Avaliará a condição como falsa e executará o bloco do 'senao', exibindo 'Em recuperação!'",
      "Avaliará a condição como verdadeira e exibirá 'Aprovado!'",
      "Exibirá as duas mensagens ao mesmo tempo na tela",
      "Interromperá o programa com erro porque 5.8 é um número negativo"
    ],
    answer: "Avaliará a condição como falsa e executará o bloco do 'senao', exibindo 'Em recuperação!'"
  },
  {
    id: 207,
    text: "Qual operador relacional do Portugol verifica se dois valores são EXATAMENTE IGUAIS em uma condição 'se (...)'?",
    options: ["==", "=", "!=", ">="],
    answer: "=="
  },
  {
    id: 208,
    code: "cadeia produto = \"Caderno\"\ninteiro estoque = 0\nse (estoque > 0) {\n  escreva(produto, \" disponível\")\n} senao {\n  escreva(produto, \" esgotado\")\n}",
    text: "Qual mensagem aparecerá no console do Portugol Studio ao rodar esse algoritmo de controle de loja?",
    options: ["Caderno esgotado", "Caderno disponível", "produto esgotado", "0 disponível"],
    answer: "Caderno esgotado"
  },
  {
    id: 209,
    text: "Na linguagem Portugol, qual símbolo representa o operador lógico 'E' (utilizado quando duas condições precisam ser verdadeiras ao mesmo tempo)?",
    options: ["e", "ou", "nao", "&&&"],
    answer: "e"
  },
  {
    id: 210,
    baseText: "Para liberar a entrada em um brinquedo radical de um parque de diversões, a regra exige que o visitante tenha pelo menos 12 anos DE IDADE E altura mínima de 1.40 metro. Se apenas um dos critérios for atendido, a entrada não é permitida.",
    code: "inteiro idade = 13\nreal altura = 1.35\nse (idade >= 12 e altura >= 1.40) {\n  escreva(\"Entrada Liberada\")\n} senao {\n  escreva(\"Entrada Negada\")\n}",
    text: "Analisando o caso do visitante no código acima, qual será o resultado exibido pelo sistema do parque?",
    options: [
      "Entrada Negada, pois apesar de ter 13 anos, sua altura é menor que 1.40m",
      "Entrada Liberada, pois a idade de 13 anos já é suficiente para compensar a altura",
      "Entrada Liberada, pois o operador 'e' exige apenas uma condição verdadeira",
      "Erro de execução, pois não é possível comparar idade e altura juntas"
    ],
    answer: "Entrada Negada, pois apesar de ter 13 anos, sua altura é menor que 1.40m"
  },

  // --- BLOCO 2: COMPUTAÇÃO BÁSICA (HARDWARE, SOFTWARE, SISTEMAS E REDES) ---
  {
    id: 211,
    baseText: "Todo sistema computacional é dividido em duas partes fundamentais que trabalham em conjunto: o Hardware, que corresponde aos componentes físicos e eletrônicos que podemos tocar, e o Software, que reúne os programas, aplicativos e instruções lógicas que fazem a máquina funcionar.",
    text: "De acordo com o texto, qual alternativa apresenta APENAS exemplos de Hardware?",
    options: [
      "Processador (CPU), memória RAM, teclado e placa-mãe",
      "Windows 11, Google Chrome, Portugol Studio e monitor",
      "Mouse, impressora, WhatsApp e disco rígido (SSD)",
      "Sistema operacional Linux, processador e navegador"
    ],
    answer: "Processador (CPU), memória RAM, teclado e placa-mãe"
  },
  {
    id: 212,
    baseText: "Enquanto você realiza esta avaliação online, o computador mantém o navegador aberto, carrega as questões na tela e registra suas respostas. Quando o computador é desligado da tomada, os dados que estavam apenas na memória de trabalho temporária são apagados, enquanto os arquivos salvos permanecem guardados.",
    text: "Quais componentes são responsáveis, respectivamente, pela memória temporária (volátil) e pelo armazenamento permanente (não volátil) dos arquivos?",
    options: [
      "Memória RAM e SSD (ou HD)",
      "SSD (ou HD) e Memória RAM",
      "Processador (CPU) e Placa de Vídeo",
      "Fonte de alimentação e Monitor"
    ],
    answer: "Memória RAM e SSD (ou HD)"
  },
  {
    id: 213,
    text: "Qual componente interno do computador é conhecido como o 'cérebro' da máquina, sendo responsável por executar cálculos e processar todas as instruções dos programas?",
    options: ["Processador (CPU)", "Disco Rígido (HD)", "Placa de Rede", "Estabilizador"],
    answer: "Processador (CPU)"
  },
  {
    id: 214,
    baseText: "Os dispositivos conectados ao computador são classificados conforme o sentido em que a informação viaja: dispositivos de entrada enviam comandos do usuário para o computador; dispositivos de saída mostram resultados do computador para o usuário; e dispositivos híbridos fazem ambas as funções.",
    text: "Assinale a alternativa que contém apenas dispositivos de ENTRADA de dados:",
    options: [
      "Microfone, scanner, teclado e webcam",
      "Monitor, caixa de som, impressora e projetor",
      "Teclado, impressora, mouse e fone de ouvido",
      "Caixa de som, microfone, monitor e scanner"
    ],
    answer: "Microfone, scanner, teclado e webcam"
  },
  {
    id: 215,
    text: "Qual é a principal função de um Sistema Operacional (como Windows, Linux, Android ou iOS)?",
    options: [
      "Gerenciar o hardware, a memória e servir de ponte entre o usuário e os aplicativos",
      "Apenas editar textos e planilhas financeiras sem usar a internet",
      "Resfriar fisicamente o processador para evitar superaquecimento",
      "Substituir a necessidade de memória RAM e SSD no computador"
    ],
    answer: "Gerenciar o hardware, a memória e servir de ponte entre o usuário e os aplicativos"
  },
  {
    id: 216,
    baseText: "Os computadores modernos processam todas as informações — textos, fotos, músicas e vídeos — utilizando o sistema binário, composto apenas pelos dígitos 0 e 1 (chamados de bits). Um conjunto de 8 bits forma 1 Byte, que é a base para medir o tamanho dos arquivos digitais.",
    text: "Considerando as unidades de medida da computação (Byte, Kilobyte, Megabyte, Gigabyte e Terabyte), qual sequência está ordenada corretamente do MENOR para o MAIOR tamanho?",
    options: [
      "Byte -> Kilobyte (KB) -> Megabyte (MB) -> Gigabyte (GB) -> Terabyte (TB)",
      "Kilobyte (KB) -> Byte -> Gigabyte (GB) -> Megabyte (MB) -> Terabyte (TB)",
      "Terabyte (TB) -> Gigabyte (GB) -> Megabyte (MB) -> Kilobyte (KB) -> Byte",
      "Byte -> Megabyte (MB) -> Kilobyte (KB) -> Terabyte (TB) -> Gigabyte (GB)"
    ],
    answer: "Byte -> Kilobyte (KB) -> Megabyte (MB) -> Gigabyte (GB) -> Terabyte (TB)"
  },
  {
    id: 217,
    text: "O que significa salvar um arquivo 'na nuvem' (Cloud Computing), como no Google Drive ou OneDrive?",
    options: [
      "Armazenar os dados em servidores remotos conectados à internet, acessíveis de qualquer lugar",
      "Gravar os arquivos exclusivamente dentro de um pendrive físico",
      "Enviar os arquivos por ondas de rádio diretamente para satélites meteorológicos",
      "Salvar os documentos apenas na área de trabalho do computador da escola"
    ],
    answer: "Armazenar os dados em servidores remotos conectados à internet, acessíveis de qualquer lugar"
  },
  {
    id: 218,
    baseText: "Ao navegar pela internet, digitamos endereços amigáveis como 'www.educacao.pr.gov.br'. Porém, os computadores na rede se localizam por meio de endereços numéricos únicos chamados Endereços IP. Existe um sistema na internet que funciona como uma agenda telefônica, traduzindo o nome do site para o seu número IP correspondente.",
    text: "Qual é o nome desse sistema responsável por traduzir nomes de domínios em endereços IP?",
    options: ["DNS (Domain Name System)", "USB (Universal Serial Bus)", "PDF (Portable Document Format)", "CPU (Central Processing Unit)"],
    answer: "DNS (Domain Name System)"
  },
  {
    id: 219,
    text: "Qual extensão de arquivo indica geralmente um documento de texto formatado pronto para leitura e impressão, mantendo o layout original em qualquer dispositivo?",
    options: [".pdf", ".mp3", ".exe", ".jpg"],
    answer: ".pdf"
  },
  {
    id: 220,
    text: "Em um navegador web, qual é a função do cadeado exibido ao lado do endereço de um site que começa com 'https://'?",
    options: [
      "Indica que a conexão entre o navegador e o site é criptografada (segura)",
      "Garante que todas as notícias publicadas no site são 100% verdadeiras",
      "Bloqueia o computador contra qualquer vírus vindo de pendrives",
      "Significa que o site funciona mesmo sem conexão com a internet"
    ],
    answer: "Indica que a conexão entre o navegador e o site é criptografada (segura)"
  },

  // --- BLOCO 3: EDUCAÇÃO DIGITAL, CIDADANIA E SEGURANÇA DA INFORMAÇÃO ---
  {
    id: 221,
    baseText: "Mariana recebeu uma mensagem no WhatsApp dizendo: 'URGENTE! Clique neste link agora e informe seu CPF e a senha do seu e-mail para resgatar um vale-presente de R$ 500,00 antes que expire em 5 minutos!'. Desconfiada da pressa e da promessa exagerada, ela não clicou no endereço.",
    text: "Qual golpe digital Mariana evitou ao não clicar no link e não informar seus dados pessoais?",
    options: [
      "Phishing (pescaria digital para roubo de dados e senhas)",
      "Backup automático em nuvem",
      "Atualização oficial do sistema operacional",
      "Criptografia de ponta a ponta"
    ],
    answer: "Phishing (pescaria digital para roubo de dados e senhas)"
  },
  {
    id: 222,
    baseText: "Tudo o que publicamos, curtimos, comentamos ou compartilhamos na internet deixa rastros permanentes, conhecidos como 'pegada digital'. Mesmo quando apagamos uma postagem minutos depois, outras pessoas já podem ter feito capturas de tela ou compartilhado o conteúdo.",
    text: "Com base no conceito de pegada digital e cidadania online, qual atitude demonstra uso ético e responsável das redes?",
    options: [
      "Refletir antes de postar, respeitar a privacidade alheia e não compartilhar boatos ou ofensas",
      "Criar perfis anônimos para criticar colegas sem ser identificado",
      "Compartilhar fotos de outras pessoas sem autorização, pois a internet é pública",
      "Usar a mesma senha simples em todas as redes sociais para não esquecer"
    ],
    answer: "Refletir antes de postar, respeitar a privacidade alheia e não compartilhar boatos ou ofensas"
  },
  {
    id: 223,
    text: "Por que a Autenticação em Dois Fatores (2FA) aumenta drasticamente a segurança de uma conta digital?",
    options: [
      "Porque exige uma segunda confirmação (como um código no celular) além da senha",
      "Porque permite entrar na conta sem precisar digitar nenhuma senha",
      "Porque apaga automaticamente todas as mensagens a cada 24 horas",
      "Porque aumenta a velocidade da internet Wi-Fi da residência"
    ],
    answer: "Porque exige uma segunda confirmação (como um código no celular) além da senha"
  },
  {
    id: 224,
    baseText: "Na escola, um grupo de estudantes criou uma montagem ridicularizando um colega de sala e passou a espalhar a imagem em grupos de mensagens, causando constrangimento e exclusão social. Esse tipo de agressão sistemática praticada por meio de tecnologias digitais possui nome específico e consequências legais.",
    text: "Como é chamada essa prática e qual é a conduta adequada ao presenciar uma situação assim?",
    options: [
      "Cyberbullying; não compartilhar o conteúdo, apoiar a vítima e denunciar a um adulto/escola",
      "Netiqueta; curtir a postagem apenas para não contrariar o grupo",
      "Software Livre; editar a imagem novamente para melhorar a resolução",
      "Algoritmo de recomendação; ignorar pois na internet não existem leis"
    ],
    answer: "Cyberbullying; não compartilhar o conteúdo, apoiar a vítima e denunciar a um adulto/escola"
  },
  {
    id: 225,
    baseText: "Antes de compartilhar uma notícia alarmante sobre saúde ou segurança pública nas redes sociais, um cidadão digitalmente letrado realiza a checagem de fatos (fact-checking). Ele observa a data da publicação, verifica se o texto tem tom sensacionalista e consulta veículos jornalísticos confiáveis.",
    text: "Qual característica costuma ser um forte indício de desinformação (Fake News)?",
    options: [
      "Títulos extremamente alarmistas em letras maiúsculas, ausência de fontes verificáveis e pedidos urgentes de compartilhamento",
      "Presença de data de publicação recente, nome do autor e links para pesquisas científicas oficiais",
      "Publicação simultânea em diversos portais de notícias reconhecidos e órgãos públicos",
      "Texto escrito de forma neutra, informativa e sem apelos emocionais exagerados"
    ],
    answer: "Títulos extremamente alarmistas em letras maiúsculas, ausência de fontes verificáveis e pedidos urgentes de compartilhamento"
  },
  {
    id: 226,
    text: "No Brasil, qual lei garante aos cidadãos o controle sobre o uso, a coleta e a proteção de seus dados pessoais por empresas e sites?",
    options: [
      "LGPD (Lei Geral de Proteção de Dados)",
      "Código de Trânsito Brasileiro (CTB)",
      "Lei da Gravitação Universal",
      "Estatuto do Torcedor"
    ],
    answer: "LGPD (Lei Geral de Proteção de Dados)"
  },
  {
    id: 227,
    text: "Qual das opções abaixo representa a criação de uma senha verdadeiramente forte e segura?",
    options: [
      "T7#mK9@pL2$vQ (mistura de maiúsculas, minúsculas, números e símbolos sem dados pessoais)",
      "12345678 (sequência numérica fácil de lembrar)",
      "joaopedro2012 (nome próprio seguido do ano de nascimento)",
      "senha123 (palavra comum seguida de números sequenciais)"
    ],
    answer: "T7#mK9@pL2$vQ (mistura de maiúsculas, minúsculas, números e símbolos sem dados pessoais)"
  },
  {
    id: 228,
    baseText: "Os algoritmos das redes sociais e plataformas de vídeo analisam cada clique, curtida e tempo de visualização do usuário para sugerir novos conteúdos parecidos. Embora isso facilite encontrar assuntos de interesse, também pode criar as chamadas 'bolhas digitais' (ou câmaras de eco).",
    text: "Qual é o principal risco das 'bolhas digitais' criadas pelos algoritmos de recomendação?",
    options: [
      "Limitar o acesso da pessoa a opiniões diferentes, mostrando apenas conteúdos que reforçam o que ela já acredita",
      "Queimar a placa-mãe do smartphone por excesso de vídeos recomendados",
      "Impedir que o usuário consiga fazer chamadas telefônicas de emergência",
      "Apagar todos os contatos salvos na agenda do aparelho"
    ],
    answer: "Limitar o acesso da pessoa a opiniões diferentes, mostrando apenas conteúdos que reforçam o que ela já acredita"
  },
  {
    id: 229,
    text: "O que significa respeitar os Direitos Autorais ao utilizar imagens, músicas ou textos encontrados na internet para um trabalho escolar?",
    options: [
      "Dar os devidos créditos ao autor e verificar se a licença permite o uso ou compartilhamento",
      "Copiar todo o texto da internet e assinar como se fosse de sua própria autoria",
      "Remover a assinatura do artista da imagem antes de colocar nos slides",
      "Acreditar que tudo o que aparece no Google Imagens não tem dono"
    ],
    answer: "Dar os devidos créditos ao autor e verificar se a licença permite o uso ou compartilhamento"
  },
  {
    id: 230,
    text: "O que é um 'Ransomware', um dos tipos mais perigosos de malware (programa malicioso) na atualidade?",
    options: [
      "Um vírus que sequestra e criptografa os arquivos do computador, exigindo pagamento de resgate para liberá-los",
      "Um programa gratuito usado para editar vídeos e áudios em alta definição",
      "Uma extensão do navegador que bloqueia propagandas indesejadas",
      "Um cabo especial usado para conectar dois monitores ao mesmo tempo"
    ],
    answer: "Um vírus que sequestra e criptografa os arquivos do computador, exigindo pagamento de resgate para liberá-los"
  },

  // --- BLOCO 4: INTELIGÊNCIA ARTIFICIAL (CONCEITOS, APLICAÇÕES E ÉTICA) ---
  {
    id: 231,
    baseText: "Diferente de um programa tradicional — onde o programador escreve manualmente cada regra do tipo 'se acontecer X, faça Y' —, o Aprendizado de Máquina (Machine Learning) permite que sistemas de Inteligência Artificial identifiquem padrões a partir de grandes volumes de exemplos e dados.",
    text: "De acordo com o texto, como um sistema de Inteligência Artificial aprende a reconhecer fotos de gatos e cachorros?",
    options: [
      "Analisando milhares de imagens rotuladas de gatos e cachorros até identificar padrões visuais entre eles",
      "Consultando um dicionário de português para ler a definição escrita da palavra gato",
      "Perguntando diretamente ao usuário qual animal aparece antes de cada foto",
      "Por meio de sentimentos e intuição biológica idênticos aos do cérebro humano"
    ],
    answer: "Analisando milhares de imagens rotuladas de gatos e cachorros até identificar padrões visuais entre eles"
  },
  {
    id: 232,
    baseText: "As Inteligências Artificiais Generativas (como ChatGPT, Gemini e geradores de imagens) são capazes de criar textos, códigos de programação, músicas e ilustrações inéditas a partir de comandos escritos pelos usuários. A qualidade da resposta obtida depende diretamente da clareza e dos detalhes fornecidos na instrução.",
    text: "Como é chamado o comando ou instrução em texto que o usuário escreve para orientar uma Inteligência Artificial Generativa?",
    options: ["Prompt", "Hardware", "Firewall", "Pendrive"],
    answer: "Prompt"
  },
  {
    id: 233,
    baseText: "Ao pedir para uma Inteligência Artificial generativa escrever uma biografia sobre um personagem histórico pouco conhecido, o modelo gerou um texto muito bem escrito, porém inventou datas de nascimento e livros que nunca existiram. Esse fenômeno é conhecido na área de tecnologia como 'alucinação da IA'.",
    text: "Por que ocorrem as chamadas 'alucinações' nas IAs geradoras de texto e qual cuidado o estudante deve ter?",
    options: [
      "Porque a IA prevê palavras estatisticamente prováveis sem ter consciência da verdade; por isso, é essencial conferir as informações em fontes confiáveis",
      "Porque o computador está com defeito na placa de vídeo; basta reiniciar o monitor para corrigir",
      "Porque a IA decide mentir propositalmente para testar a inteligência do estudante",
      "Porque textos gerados por IA nunca contêm erros e dispensam qualquer revisão humana"
    ],
    answer: "Porque a IA prevê palavras estatisticamente prováveis sem ter consciência da verdade; por isso, é essencial conferir as informações em fontes confiáveis"
  },
  {
    id: 234,
    text: "Qual das situações abaixo é um exemplo real de uso de Inteligência Artificial no cotidiano?",
    options: [
      "Filtros de reconhecimento facial em câmeras de celular, assistentes de voz e sistemas de tradução automática",
      "Uma calculadora simples que apenas soma e subtrai dois números digitados",
      "Um interruptor comum de parede que acende e apaga a lâmpada da sala",
      "Uma régua escolar de plástico usada para medir centímetros no caderno"
    ],
    answer: "Filtros de reconhecimento facial em câmeras de celular, assistentes de voz e sistemas de tradução automática"
  },
  {
    id: 235,
    baseText: "Uma empresa treinou uma Inteligência Artificial para selecionar currículos de candidatos a uma vaga de emprego usando apenas dados históricos dos últimos 20 anos. Como no passado a maioria dos contratados naquele setor era de homens, a IA passou a descartar automaticamente currículos de mulheres igualmente qualificadas.",
    text: "Esse problema ético ilustra o conceito de 'Viés Algorítmico'. Qual é a causa principal desse fenômeno?",
    options: [
      "Os dados usados para treinar a IA continham preconceitos e desigualdades históricas, que foram aprendidos e reproduzidos pelo algoritmo",
      "Os computadores têm preferência biológica por determinados grupos de pessoas",
      "A energia elétrica do servidor estava oscilando durante a análise dos currículos",
      "A linguagem Portugol não permite o uso de variáveis femininas"
    ],
    answer: "Os dados usados para treinar a IA continham preconceitos e desigualdades históricas, que foram aprendidos e reproduzidos pelo algoritmo"
  },
  {
    id: 236,
    baseText: "Com o avanço da Inteligência Artificial, surgiram ferramentas capazes de clonar a voz de uma pessoa ou inserir o rosto dela em um vídeo em que ela nunca esteve, criando cenas falsas extremamente realistas.",
    text: "Como são chamadas essas mídias sintéticas manipuladas por IA para imitar pessoas reais e qual o principal perigo associado a elas?",
    options: [
      "Deepfakes; podem ser usadas para aplicar golpes financeiros, difamar pessoas e espalhar desinformação",
      "Planilhas eletricas; podem apagar o sistema operacional do computador",
      "Antivírus; servem para proteger contas bancárias contra invasores",
      "Cookies; servem apenas para salvar o idioma preferido em sites de compras"
    ],
    answer: "Deepfakes; podem ser usadas para aplicar golpes financeiros, difamar pessoas e espalhar desinformação"
  },
  {
    id: 237,
    text: "Como um estudante do 8º ano pode usar a Inteligência Artificial de forma ética e inteligente para aprender programação?",
    options: [
      "Pedindo à IA que explique passo a passo a lógica de um código e aponte erros, em vez de apenas copiar a resposta pronta sem entender",
      "Copiando e colando as respostas da IA na prova sem ler nenhuma linha do código",
      "Usando a IA para gerar ofensas contra colegas em grupos da escola",
      "Informando seu CPF, endereço e senhas pessoais no chat da IA"
    ],
    answer: "Pedindo à IA que explique passo a passo a lógica de um código e aponte erros, em vez de apenas copiar a resposta pronta sem entender"
  },
  {
    id: 238,
    text: "Na Inteligência Artificial, qual é o papel dos 'Dados de Treinamento'?",
    options: [
      "Fornecer exemplos em grande quantidade para que o modelo aprenda a identificar padrões e realizar tarefas",
      "Servir como cabo de alimentação entre o teclado e o gabinete do computador",
      "Impedir que o usuário acesse a internet durante o horário de aula",
      "Substituir a tela do monitor por comandos de voz"
    ],
    answer: "Fornecer exemplos em grande quantidade para que o modelo aprenda a identificar padrões e realizar tarefas"
  },
  {
    id: 239,
    baseText: "Na medicina moderna, sistemas de Visão Computacional (um ramo da Inteligência Artificial) analisam milhares de exames de raio-X e ressonância magnética em poucos segundos, ajudando os médicos a identificar sinais iniciais de doenças com mais rapidez.",
    text: "Nesse cenário hospitalar, qual é a relação ideal entre a Inteligência Artificial e o médico humano?",
    options: [
      "A IA atua como ferramenta de apoio ao diagnóstico, mas a decisão final e a responsabilidade ética pertencem ao médico humano",
      "O médico humano é totalmente dispensado, pois a IA assume responsabilidade legal pelos pacientes",
      "A IA realiza cirurgias sozinha sem nenhum acompanhamento profissional",
      "Os exames médicos passam a ser publicados automaticamente nas redes sociais"
    ],
    answer: "A IA atua como ferramenta de apoio ao diagnóstico, mas a decisão final e a responsabilidade ética pertencem ao médico humano"
  },
  {
    id: 240,
    text: "O que significa 'Processamento de Linguagem Natural' (PLN) na área da Inteligência Artificial?",
    options: [
      "É a capacidade de os computadores compreenderem, interpretarem e gerarem a linguagem humana (falada ou escrita)",
      "É o plantio de árvores para compensar o gasto de energia dos data centers",
      "É a montagem física de placas de circuito dentro de robôs industriais",
      "É a tradução exclusiva de números decimais para números romanos"
    ],
    answer: "É a capacidade de os computadores compreenderem, interpretarem e gerarem a linguagem humana (falada ou escrita)"
  },
  {
    id: 241,
    baseText: "Um estudante escreveu um prompt muito vago para uma IA: 'Fale sobre água'. Como resultado, recebeu um texto genérico e longo demais que não ajudava em sua pesquisa de Ciências sobre economia de água nas residências.",
    text: "Qual melhoria no prompt resolveria o problema desse estudante?",
    options: [
      "Especificar o contexto, o público e o formato: 'Liste 5 dicas práticas para economizar água em casa, explicadas para alunos do 8º ano'",
      "Escrever apenas a palavra 'ÁGUA' em letras maiúsculas dez vezes seguidas",
      "Desligar o roteador Wi-Fi antes de enviar a pergunta para a Inteligência Artificial",
      "Pedir à IA que responda utilizando apenas símbolos matemáticos sem palavras"
    ],
    answer: "Especificar o contexto, o público e o formato: 'Liste 5 dicas práticas para economizar água em casa, explicadas para alunos do 8º ano'"
  },
  {
    id: 242,
    text: "Sobre os limites da Inteligência Artificial atual, qual afirmação está CORRETA?",
    options: [
      "A IA não possui consciência, sentimentos, valores morais próprios nem compreensão real do mundo como os seres humanos",
      "A IA já possui emoções humanas e sofre fisicamente quando recebe comandos difíceis",
      "A IA nunca comete erros matemáticos ou factuais, independentemente dos dados recebidos",
      "A IA funciona por mágica, sem precisar de algoritmos, servidores ou energia elétrica"
    ],
    answer: "A IA não possui consciência, sentimentos, valores morais próprios nem compreensão real do mundo como os seres humanos"
  }
];

// Variáveis Globais
let selectedStudent = "";
let currentExamMode = ""; // "P1", "REC", "P2" ou "REC2"
let selectedQuestions = [];
let focusLossCount = 0;
let consolidatedRows = [];

// ==========================================
// FUNÇÕES DE NORMALIZAÇÃO E BUSCA
// ==========================================
function makeFirebaseKey(studentName) {
  return studentName.replace(/[^a-zA-Z0-9]/g, "_");
}

function normalizeLetters(str) {
  if (!str) return "";
  return str
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z]/g, "")
    .toUpperCase()
    .trim();
}

function findStudentRecord(dataObj, targetStudentName) {
  if (!dataObj) return null;

  const exactKey = makeFirebaseKey(targetStudentName);
  if (dataObj[exactKey]) return dataObj[exactKey];

  const targetLetters = normalizeLetters(targetStudentName);

  for (const [key, value] of Object.entries(dataObj)) {
    if (!value) continue;
    if (value.studentName === targetStudentName) return value;
    if (normalizeLetters(value.studentName) === targetLetters) return value;
    if (normalizeLetters(key) === targetLetters) return value;
  }
  return null;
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
        alert(`ATENÇÃO ${selectedStudent}!\nVocê saiu da aba da prova ${focusLossCount} vez(es).\nA troca de abas é registrada e enviada ao professor.`);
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
// 6. LÓGICA DO ESTUDANTE (PROVA 1, REC 1, PROVA 2 E REC 2)
// ==========================================
function initStudentPage() {
  const select = document.getElementById("studentSelect");

  studentList.forEach(student => {
    const opt = document.createElement("option");
    opt.value = student;
    opt.textContent = student;
    select.appendChild(opt);
  });

  select.addEventListener("change", renderStudentDashboard);

  const btnAdmin = document.getElementById("btnAdminAccess");
  if (btnAdmin) {
    btnAdmin.addEventListener("click", () => {
      const pass = prompt("Digite a senha do Administrador:");
      if (pass === "masaju1820") {
        window.location.href = "admin.html";
      } else if (pass !== null) {
        alert("Senha incorreta!");
      }
    });
  }

  const quizForm = document.getElementById("quizForm");
  if (quizForm) {
    quizForm.addEventListener("submit", submitQuiz);
  }

  const btnBackHome = document.getElementById("btnBackHome");
  if (btnBackHome) {
    btnBackHome.addEventListener("click", () => {
      document.getElementById("cardSuccess").style.display = "none";
      document.getElementById("cardLogin").style.display = "block";
      renderStudentDashboard();
    });
  }
}

async function renderStudentDashboard() {
  const select = document.getElementById("studentSelect");
  const dashboard = document.getElementById("studentDashboard");
  selectedStudent = select.value;

  if (!selectedStudent) {
    dashboard.style.display = "none";
    return;
  }

  dashboard.style.display = "block";
  document.getElementById("dashboardTitle").textContent = `Situação de: ${selectedStudent}`;

  const boxP1 = document.getElementById("boxProva1");
  const boxRec = document.getElementById("boxRec");
  const boxP2 = document.getElementById("boxProva2");
  let boxRec2 = document.getElementById("boxRec2");

  // Cria automaticamente o container boxRec2 caso o index.html esteja em cache antigo
  if (!boxRec2) {
    boxRec2 = document.createElement("div");
    boxRec2.className = "exam-option-card";
    boxRec2.id = "boxRec2";
    dashboard.appendChild(boxRec2);
  }

  boxP1.innerHTML = "<p>Consultando banco de dados...</p>";
  boxRec.innerHTML = "";
  boxP2.innerHTML = "";
  boxRec2.innerHTML = "";

  try {
    const [dataP1, dataRec, dataP2, dataRec2] = await Promise.all([
      dbGet("evaluations_8f").catch(() => null),
      dbGet("evaluations_8f_rec").catch(() => null),
      dbGet("evaluations_8f_p2").catch(() => null),
      dbGet("evaluations_8f_p2_rec").catch(() => null)
    ]);

    const recP1 = findStudentRecord(dataP1, selectedStudent);
    const recRecuperacao = findStudentRecord(dataRec, selectedStudent);
    const recP2 = findStudentRecord(dataP2, selectedStudent);
    const recRecuperacao2 = findStudentRecord(dataRec2, selectedStudent);

    // --- 1. BLOCO PROVA 1 ---
    if (recP1 && recP1.score !== undefined) {
      boxP1.innerHTML = `
        <div class="exam-option-info">
          <h4>1. Prova 1 - Portugol Básico (15 questões)</h4>
          <p>✅ Concluída | Nota obtida: <strong>${Number(recP1.score).toFixed(1)}</strong> / 3,0</p>
        </div>
        <span style="color: #27ae60; font-weight: 600;">Realizada</span>
      `;
    } else {
      boxP1.innerHTML = `
        <div class="exam-option-info">
          <h4>1. Prova 1 - 2ª Chamada (15 questões)</h4>
          <p>⚠️ Pendente (Você ainda não realizou a Prova 1).</p>
        </div>
        <button class="btn-action" id="btnStartP1">Realizar Prova 1</button>
      `;
      document.getElementById("btnStartP1").addEventListener("click", () => startQuiz("P1"));
    }

    // --- 2. BLOCO RECUPERAÇÃO DA PROVA 1 ---
    if (!recP1) {
      boxRec.innerHTML = `
        <div class="exam-option-info">
          <h4>2. Recuperação da Prova 1 (15 questões)</h4>
          <p>🔒 Disponível apenas para quem já realizou a Prova 1.</p>
        </div>
        <span style="color: #7f8c8d;">Bloqueada</span>
      `;
    } else if (recRecuperacao && recRecuperacao.score !== undefined) {
      boxRec.innerHTML = `
        <div class="exam-option-info">
          <h4>2. Recuperação da Prova 1 (15 questões)</h4>
          <p>✅ Concluída | Nota obtida: <strong>${Number(recRecuperacao.score).toFixed(1)}</strong> / 3,0</p>
        </div>
        <span style="color: #27ae60; font-weight: 600;">Realizada</span>
      `;
    } else {
      boxRec.innerHTML = `
        <div class="exam-option-info">
          <h4>2. Recuperação da Prova 1 (15 questões)</h4>
          <p>Tentativa única para melhorar a nota da Prova 1 (Vale até 3,0 pontos - 0,2 cada).</p>
        </div>
        <button class="btn-action" id="btnStartRec">Realizar Recuperação 1</button>
      `;
      document.getElementById("btnStartRec").addEventListener("click", () => startQuiz("REC"));
    }

    // --- 3. BLOCO PROVA 2 (30 QUESTÕES - 0,1 CADA - PARA TODOS) ---
    if (recP2 && recP2.score !== undefined) {
      boxP2.innerHTML = `
        <div class="exam-option-info">
          <h4>3. Prova 2 - Portugol, Ed. Digital, Computação e IA (30 questões)</h4>
          <p>✅ Concluída | Nota obtida: <strong>${Number(recP2.score).toFixed(1)}</strong> / 3,0</p>
        </div>
        <span style="color: #27ae60; font-weight: 600;">Realizada</span>
      `;
    } else {
      boxP2.innerHTML = `
        <div class="exam-option-info">
          <h4>3. Prova 2 - Portugol, Ed. Digital, Computação e IA (30 questões)</h4>
          <p>Sorteio individual de 30 questões com textos-base (Vale até 3,0 pontos - 0,1 cada).</p>
        </div>
        <button class="btn-action" id="btnStartP2">Realizar Prova 2</button>
      `;
      document.getElementById("btnStartP2").addEventListener("click", () => startQuiz("P2"));
    }

    // --- 4. BLOCO RECUPERAÇÃO DA PROVA 2 (25 QUESTÕES - 0,2 CADA = 5,0 - FACULTADA A TODOS) ---
    if (recRecuperacao2 && recRecuperacao2.score !== undefined) {
      boxRec2.innerHTML = `
        <div class="exam-option-info">
          <h4>4. Recuperação da Prova 2 - Portugol, Ed. Digital, Computação e IA (25 questões)</h4>
          <p>✅ Concluída | Nota obtida: <strong>${Number(recRecuperacao2.score).toFixed(1)}</strong> / 5,0</p>
        </div>
        <span style="color: #27ae60; font-weight: 600;">Realizada</span>
      `;
    } else {
      boxRec2.innerHTML = `
        <div class="exam-option-info">
          <h4>4. Recuperação da Prova 2 (25 questões - Facultativa para todos)</h4>
          <p>Conteúdo da Prova 2 | Sorteio de 25 questões (Vale até 5,0 pontos - 0,2 cada).</p>
        </div>
        <button class="btn-action" id="btnStartRec2">Realizar Recuperação 2</button>
      `;
      document.getElementById("btnStartRec2").addEventListener("click", () => startQuiz("REC2"));
    }

  } catch (err) {
    console.error("Erro ao ler Firebase:", err);
    boxP1.innerHTML = `<p style='color:red;'>Erro ao conectar com o banco de dados (${err.message}).</p>`;
  }
}

function startQuiz(mode) {
  currentExamMode = mode;
  focusLossCount = 0;

  let titleText = "";

  if (mode === "P1") {
    selectedQuestions = [...questionBankP1].sort(() => 0.5 - Math.random()).slice(0, 15);
    titleText = "Prova 1 (2ª Chamada) - 15 Questões (0,2 cada | Vale 3,0)";
  } else if (mode === "REC") {
    selectedQuestions = [...questionBankP1].sort(() => 0.5 - Math.random()).slice(0, 15);
    titleText = "Recuperação da Prova 1 - 15 Questões (0,2 cada | Vale 3,0)";
  } else if (mode === "P2") {
    selectedQuestions = [...questionBankP2].sort(() => 0.5 - Math.random()).slice(0, 30);
    titleText = "Prova 2 (Portugol, Ed. Digital, Computação e IA) - 30 Questões (0,1 cada | Vale 3,0)";
  } else if (mode === "REC2") {
    selectedQuestions = [...questionBankP2].sort(() => 0.5 - Math.random()).slice(0, 25);
    titleText = "Recuperação da Prova 2 (Portugol, Ed. Digital, Computação e IA) - 25 Questões (0,2 cada | Vale 5,0)";
  }

  renderQuestions();

  document.getElementById("cardLogin").style.display = "none";
  document.getElementById("cardQuiz").style.display = "block";
  document.getElementById("studentGreeting").textContent = `Estudante: ${selectedStudent}`;
  document.getElementById("examSubtitle").textContent = titleText;
  window.scrollTo(0, 0);
}

function renderQuestions() {
  const container = document.getElementById("questionsContainer");
  container.innerHTML = "";

  selectedQuestions.forEach((q, index) => {
    const shuffledOptions = [...q.options].sort(() => 0.5 - Math.random());

    const qDiv = document.createElement("div");
    qDiv.className = "card question-card";

    let baseTextHTML = q.baseText
      ? `<div class="base-text-box"><span class="base-text-label">Texto-Base / Situação-Problema</span>${q.baseText}</div>`
      : "";

    let codeHTML = q.code ? `<div class="code-block">${q.code}</div>` : "";

    let optionsHTML = shuffledOptions.map(opt => `
      <label class="option-label">
        <input type="radio" name="q_${index}" value="${opt.replace(/"/g, '&quot;')}" required>
        <span>${opt}</span>
      </label>
    `).join("");

    qDiv.innerHTML = `
      ${baseTextHTML}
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
  const totalQ = selectedQuestions.length;

  selectedQuestions.forEach((q, index) => {
    const selectedOption = document.querySelector(`input[name="q_${index}"]:checked`);
    if (selectedOption && selectedOption.value === q.answer) {
      correctCount++;
    }
  });

  // Prova 2 = 30 questões x 0,1 (máx 3,0) | Recuperação 2 = 25 questões x 0,2 (máx 5,0) | Prova 1 & Rec 1 = 15 questões x 0,2 (máx 3,0)
  const pointPerQuestion = currentExamMode === "P2" ? 0.1 : 0.2;
  const maxScore = currentExamMode === "REC2" ? "5,0" : "3,0";
  const finalScore = parseFloat((correctCount * pointPerQuestion).toFixed(1));
  const studentKey = makeFirebaseKey(selectedStudent);
  const now = new Date();

  const record = {
    studentName: selectedStudent,
    score: finalScore,
    correctAnswers: correctCount,
    totalQuestions: totalQ,
    tabSwitches: focusLossCount,
    timestamp: now.toISOString(),
    formattedDate: now.toLocaleDateString("pt-BR") + " " + now.toLocaleTimeString("pt-BR")
  };

  let targetPath = "evaluations_8f";
  if (currentExamMode === "REC") targetPath = "evaluations_8f_rec";
  if (currentExamMode === "P2") targetPath = "evaluations_8f_p2";
  if (currentExamMode === "REC2") targetPath = "evaluations_8f_p2_rec";

  try {
    await dbPut(`${targetPath}/${studentKey}`, record);

    document.getElementById("finalScoreDisplay").textContent = `Nota: ${finalScore.toFixed(1)} / ${maxScore}`;
    document.getElementById("finalHitsDisplay").textContent = `Você acertou ${correctCount} de ${totalQ} questões.`;

    document.getElementById("cardQuiz").style.display = "none";
    document.getElementById("cardSuccess").style.display = "block";
    window.scrollTo(0, 0);
  } catch (err) {
    console.error(err);
    alert("Erro ao salvar suas respostas no banco de dados: " + err.message);
  }
}

// ==========================================
// 7. LÓGICA DO PAINEL ADMIN (CONSOLIDADO 8ºF)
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
    const [dataP1, dataRec, dataP2, dataRec2] = await Promise.all([
      dbGet("evaluations_8f").catch(() => null),
      dbGet("evaluations_8f_rec").catch(() => null),
      dbGet("evaluations_8f_p2").catch(() => null),
      dbGet("evaluations_8f_p2_rec").catch(() => null)
    ]);

    const tbody = document.querySelector("#adminTable tbody");
    tbody.innerHTML = "";
    consolidatedRows = [];

    let countP1 = 0, countRec = 0, countP2 = 0, countRec2 = 0;
    let scoresRec2 = [];

    studentList.forEach(student => {
      const r1 = findStudentRecord(dataP1, student);
      const rRec = findStudentRecord(dataRec, student);
      const r2 = findStudentRecord(dataP2, student);
      const rRec2 = findStudentRecord(dataRec2, student);

      if (r1) countP1++;
      if (rRec) countRec++;
      if (r2) countP2++;
      if (rRec2) {
        countRec2++;
        scoresRec2.push(Number(rRec2.score));
      }

      const s1 = r1 && r1.score !== undefined ? Number(r1.score) : null;
      const sRec = rRec && rRec.score !== undefined ? Number(rRec.score) : null;
      const s2 = r2 && r2.score !== undefined ? Number(r2.score) : null;
      const sRec2 = rRec2 && rRec2.score !== undefined ? Number(rRec2.score) : null;

      let finalP1 = null;
      if (s1 !== null && sRec !== null) finalP1 = Math.max(s1, sRec);
      else if (s1 !== null) finalP1 = s1;
      else if (sRec !== null) finalP1 = sRec;

      let finalP2 = null;
      if (s2 !== null && sRec2 !== null) finalP2 = Math.max(s2, sRec2);
      else if (s2 !== null) finalP2 = s2;
      else if (sRec2 !== null) finalP2 = sRec2;

      const row = {
        studentName: student,
        p1: s1 !== null ? s1.toFixed(1) : "-",
        rec: sRec !== null ? sRec.toFixed(1) : "-",
        finalP1: finalP1 !== null ? finalP1.toFixed(1) : "-",
        p2: s2 !== null ? s2.toFixed(1) : "-",
        rec2: sRec2 !== null ? sRec2.toFixed(1) : "-",
        finalP2: finalP2 !== null ? finalP2.toFixed(1) : "-",
        tabsRec: rRec ? (rRec.tabSwitches || 0) : 0,
        tabsP2: r2 ? (r2.tabSwitches || 0) : 0,
        tabsRec2: rRec2 ? (rRec2.tabSwitches || 0) : 0
      };

      consolidatedRows.push(row);

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${row.studentName}</strong></td>
        <td>${row.p1}</td>
        <td>${row.rec} ${row.tabsRec > 0 ? `<small style="color:#c0392b;">(${row.tabsRec}x aba)</small>` : ""}</td>
        <td><strong>${row.finalP1}</strong></td>
        <td>${row.p2} ${row.tabsP2 > 0 ? `<small style="color:#c0392b;">(${row.tabsP2}x aba)</small>` : ""}</td>
        <td>${row.rec2} ${row.tabsRec2 > 0 ? `<small style="color:#c0392b;">(${row.tabsRec2}x aba)</small>` : ""}</td>
        <td><strong>${row.finalP2}</strong></td>
      `;
      tbody.appendChild(tr);
    });

    const elTotalP1 = document.getElementById("mTotalP1");
    const elTotalRec = document.getElementById("mTotalRec");
    const elTotalP2 = document.getElementById("mTotalP2");
    const elTotalRec2 = document.getElementById("mTotalRec2");
    const elAvgRec2 = document.getElementById("mAverageRec2");

    if (elTotalP1) elTotalP1.textContent = `${countP1} / 33`;
    if (elTotalRec) elTotalRec.textContent = `${countRec} / 33`;
    if (elTotalP2) elTotalP2.textContent = `${countP2} / 33`;
    if (elTotalRec2) elTotalRec2.textContent = `${countRec2} / 33`;

    if (elAvgRec2) {
      if (scoresRec2.length > 0) {
        const avgRec2 = (scoresRec2.reduce((a, b) => a + b, 0) / scoresRec2.length).toFixed(1);
        elAvgRec2.textContent = avgRec2;
      } else {
        elAvgRec2.textContent = "0.0";
      }
    }

  } catch (err) {
    console.error("Erro no painel admin:", err);
  }
}

function exportToCSV() {
  if (consolidatedRows.length === 0) return;

  let csvContent = "\uFEFF";
  csvContent += "Estudante;Prova 1;Recuperacao P1;Nota Final P1;Prova 2 (max 3.0);Recuperacao P2 (max 5.0);Nota Final P2\n";

  consolidatedRows.forEach(r => {
    csvContent += `"${r.studentName}";"${r.p1}";"${r.rec}";"${r.finalP1}";"${r.p2}";"${r.rec2}";"${r.finalP2}"\n`;
  });

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", "relatorio_consolidado_8F_CESF.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

async function resetDatabase() {
  const choice = prompt("Qual etapa deseja resetar?\nDigite 1 para Recuperação P1 (evaluations_8f_rec)\nDigite 2 para Prova 2 (evaluations_8f_p2)\nDigite 3 para Recuperação P2 (evaluations_8f_p2_rec)\n(As notas da 1ª chamada original não serão apagadas)");

  if (choice !== "1" && choice !== "2" && choice !== "3") return;

  const confirmPass = prompt("Digite a senha do admin para confirmar a exclusão:");
  if (confirmPass === "masaju1820") {
    let node = "evaluations_8f_rec";
    if (choice === "2") node = "evaluations_8f_p2";
    if (choice === "3") node = "evaluations_8f_p2_rec";

    try {
      await dbDelete(node);
      alert("Registros apagados com sucesso!");
      loadAdminData();
    } catch (err) {
      console.error(err);
      alert("Erro ao resetar dados: " + err.message);
    }
  } else if (confirmPass !== null) {
    alert("Senha incorreta!");
  }
}