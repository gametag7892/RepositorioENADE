/**
 * Banco de Questões — Simulado ENADE Sistemas de Informação
 * Baseado em provas oficiais do INEP (2014, 2017, 2021) — algumas reais, outras adaptadas.
 * Cada item declara: ano de origem, tema, dificuldade, enunciado, alternativas, gabarito e comentário.
 *
 * @license Uso acadêmico — Trabalho Final de Redes 2.
 */

export const QUESTIONS = [
  /* ============================ ANÁLISE E PROJETO DE SISTEMAS (UML) ============================ */
  {
    id: 1, year: 2021, theme: "Análise e Projeto de Sistemas (UML)", difficulty: "Média",
    origem: "ENADE 2021 — adaptada da Q9",
    question: "Um gestor de uma instituição seguradora solicitou o projeto de uma solução computacional. " +
              "Após o levantamento de requisitos, foi esboçado um diagrama UML em que aparecem 'Cliente', " +
              "'Atendente', 'Realizar Vistoria', 'Emitir Apólice' e 'Pagar Sinistro', com setas entre os " +
              "atores e as ações. Qual diagrama UML foi utilizado nesse esboço?",
    options: [
      "Diagrama de Classes",
      "Diagrama de Sequência",
      "Diagrama de Casos de Uso",
      "Diagrama de Estados",
      "Diagrama de Atividades"
    ],
    answer: 2,
    explanation: "O Diagrama de Casos de Uso representa atores externos (Cliente, Atendente) e as funcionalidades " +
                 "(casos de uso) que o sistema oferece. Não modela ordem temporal de mensagens (Sequência) nem " +
                 "estrutura de classes."
  },
  {
    id: 2, year: 2021, theme: "Análise e Projeto de Sistemas (UML)", difficulty: "Média",
    origem: "ENADE 2021 — adaptada da Q32",
    question: "Um analista desenhou um diagrama em que o objeto SAMU envia a mensagem 'solicitarLeito()' " +
              "para Regulação, que chama 'procurarLeitos()' em API, que por sua vez consulta hospitalA e " +
              "hospitalB em ordem. As mensagens são numeradas 1, 2, 3, 4, 5. Qual diagrama UML está sendo " +
              "utilizado?",
    options: [
      "Diagrama de Classes",
      "Diagrama de Sequência",
      "Diagrama de Atividades",
      "Diagrama de Componentes",
      "Diagrama de Implantação"
    ],
    answer: 1,
    explanation: "O Diagrama de Sequência mostra a interação ordenada (numerada) entre objetos por meio de " +
                 "mensagens síncronas/assíncronas ao longo do tempo, exatamente como descrito."
  },
  {
    id: 3, year: 2021, theme: "Análise e Projeto de Sistemas (UML)", difficulty: "Difícil",
    origem: "ENADE 2021 — adaptada da D5",
    question: "Uma loja modelará seu sistema com UML. Existem dois colaboradores (Atendente e Gerente) que " +
              "executam ações em comum (consultar produto, registrar venda) e outras específicas. Qual " +
              "relacionamento melhor representa a herança entre 'Funcionário' e os tipos 'Atendente'/'Gerente'?",
    options: [
      "Dependência",
      "Composição",
      "Generalização",
      "Realização",
      "Agregação"
    ],
    answer: 2,
    explanation: "Generalização (seta de triângulo vazio) representa herança em UML: as subclasses Atendente e " +
                 "Gerente herdam atributos/operações de Funcionário."
  },

  /* ============================ BANCO DE DADOS ============================ */
  {
    id: 4, year: 2021, theme: "Banco de Dados", difficulty: "Difícil",
    origem: "ENADE 2021 — adaptada da Q21",
    question: "Considere as tabelas relacionais Peça(CodPeça, NomePeça), Fornecedor(CodFornecedor, NomeFornecedor) " +
              "e Embarque(CodPeça, CodFornecedor, Quantidade). Qual consulta SQL retorna o nome dos fornecedores " +
              "que embarcaram a peça com NomePeça = 'Parafuso'?",
    options: [
      "SELECT NomeFornecedor FROM Fornecedor WHERE NomePeça = 'Parafuso';",
      "SELECT f.NomeFornecedor FROM Fornecedor f JOIN Embarque e ON f.CodFornecedor = e.CodFornecedor JOIN Peça p ON p.CodPeça = e.CodPeça WHERE p.NomePeça = 'Parafuso';",
      "SELECT NomeFornecedor FROM Embarque, Peça WHERE NomePeça = 'Parafuso';",
      "SELECT * FROM Fornecedor WHERE CodFornecedor IN (SELECT * FROM Peça);",
      "SELECT NomeFornecedor FROM Peça WHERE CodPeça = 'Parafuso';"
    ],
    answer: 1,
    explanation: "É necessário fazer JOIN das três tabelas (Fornecedor ↔ Embarque ↔ Peça) para chegar do nome da " +
                 "peça ao nome do fornecedor. A alternativa B é a única que executa a junção corretamente."
  },
  {
    id: 5, year: 2021, theme: "Banco de Dados", difficulty: "Média",
    origem: "ENADE 2021 — adaptada da Q29",
    question: "Em um sistema para clínica médica, modelou-se: Médico(CRM, Nome) e Especialidade(Código, Descrição), " +
              "com o relacionamento 'possui' entre eles. Considerando que um médico pode possuir VÁRIAS " +
              "especialidades e cada especialidade pode ser possuída por VÁRIOS médicos, qual é a cardinalidade?",
    options: [
      "1:1 (um para um)",
      "1:N (um para muitos)",
      "N:1 (muitos para um)",
      "N:N ou M:N (muitos para muitos)",
      "0:1 (zero ou um)"
    ],
    answer: 3,
    explanation: "Como ambos os lados aceitam múltiplas ocorrências, é um relacionamento muitos-para-muitos (N:N), " +
                 "que no modelo relacional gera uma tabela associativa (Médico_Especialidade)."
  },
  {
    id: 6, year: 2014, theme: "Banco de Dados", difficulty: "Média",
    origem: "ENADE 2014 — adaptada da Q11",
    question: "Em uma rede de supermercados que mantém milhões de registros de vendas diárias, o gestor " +
              "deseja consultar quantos produtos foram vendidos por categoria nos últimos 30 dias. Qual " +
              "abordagem é mais adequada?",
    options: [
      "Construir um data warehouse com consultas OLAP",
      "Usar arquivos texto sequenciais",
      "Replicar manualmente os dados em planilhas",
      "Imprimir relatórios em papel para análise",
      "Realizar consulta SQL diretamente na base transacional (OLTP) em horário de pico"
    ],
    answer: 0,
    explanation: "Para análises agregadas sobre grandes volumes históricos, um data warehouse com OLAP é a " +
                 "abordagem ideal. Executar consultas OLAP diretamente em OLTP degrada a performance transacional."
  },

  /* ============================ ENGENHARIA DE SOFTWARE ============================ */
  {
    id: 7, year: 2021, theme: "Engenharia de Software", difficulty: "Média",
    origem: "ENADE 2021 — adaptada da Q14",
    question: "O modelo CMMI (Capability Maturity Model Integration) define níveis de maturidade no processo " +
              "de desenvolvimento de software. Qual é o nível MAIS ALTO no CMMI por estágios?",
    options: [
      "Nível 1 — Inicial",
      "Nível 2 — Gerenciado",
      "Nível 3 — Definido",
      "Nível 4 — Gerenciado Quantitativamente",
      "Nível 5 — Em Otimização"
    ],
    answer: 4,
    explanation: "Os níveis do CMMI são: 1-Inicial, 2-Gerenciado, 3-Definido, 4-Gerenciado Quantitativamente, " +
                 "5-Em Otimização. O nível 5 representa melhoria contínua baseada em dados."
  },
  {
    id: 8, year: 2017, theme: "Engenharia de Software", difficulty: "Média",
    origem: "ENADE 2017 — adaptada da Q19",
    question: "Em metodologias ágeis (Scrum), qual cerimônia tem por objetivo INSPECIONAR o trabalho realizado " +
              "na sprint e ADAPTAR o próximo ciclo, identificando o que funcionou e o que pode melhorar?",
    options: [
      "Daily Scrum",
      "Sprint Planning",
      "Sprint Review",
      "Sprint Retrospective",
      "Refinement"
    ],
    answer: 3,
    explanation: "A Sprint Retrospective foca o processo da equipe (o como), buscando melhorias contínuas. A " +
                 "Sprint Review (alternativa C) inspeciona o produto entregue."
  },
  {
    id: 9, year: 2021, theme: "Engenharia de Software", difficulty: "Fácil",
    origem: "Adaptada",
    question: "Em engenharia de requisitos, qual é a diferença entre requisitos FUNCIONAIS e NÃO FUNCIONAIS?",
    options: [
      "Funcionais descrevem o QUE o sistema faz; não funcionais descrevem QUALIDADES e restrições (desempenho, segurança, usabilidade)",
      "Funcionais são opcionais; não funcionais são obrigatórios",
      "Funcionais são técnicos; não funcionais são de negócio",
      "Funcionais são levantados depois; não funcionais antes",
      "Não há diferença prática"
    ],
    answer: 0,
    explanation: "Requisitos funcionais descrevem comportamento (ex.: 'o sistema deve emitir nota fiscal'); " +
                 "não-funcionais descrevem qualidades (ex.: 'o sistema deve responder em até 2s')."
  },

  /* ============================ GERÊNCIA DE PROJETOS ============================ */
  {
    id: 10, year: 2021, theme: "Gerência de Projetos", difficulty: "Fácil",
    origem: "ENADE 2021 — adaptada da Q15",
    question: "Segundo o Guia PMBOK (6ª edição), o que caracteriza um PROJETO?",
    options: [
      "Esforço contínuo, sem prazo definido",
      "Esforço temporário empreendido para criar um produto, serviço ou resultado único",
      "Atividade rotineira da operação",
      "Conjunto de tarefas executadas todo mês",
      "Trabalho realizado por um único profissional"
    ],
    answer: 1,
    explanation: "PMBOK define projeto como esforço TEMPORÁRIO (com início e fim) que gera entrega ÚNICA, em " +
                 "contraposição às operações, que são contínuas e repetitivas."
  },
  {
    id: 11, year: 2021, theme: "Gerência de Projetos", difficulty: "Média",
    origem: "ENADE 2021 — adaptada da Q22",
    question: "Em projetos de software, são responsabilidades CENTRAIS do Gerente de Projetos, EXCETO:",
    options: [
      "Planejar o cronograma e o orçamento",
      "Gerenciar riscos e comunicação com stakeholders",
      "Codificar a maior parte das funcionalidades do sistema",
      "Acompanhar entregas e qualidade",
      "Garantir alinhamento entre escopo, prazo e custo"
    ],
    answer: 2,
    explanation: "Codificar não é função do Gerente de Projetos — essa atividade pertence à equipe de " +
                 "desenvolvimento. O gerente foca em coordenação, planejamento, riscos e stakeholders."
  },

  /* ============================ REDES DE COMPUTADORES ============================ */
  {
    id: 12, year: 2021, theme: "Redes de Computadores", difficulty: "Difícil",
    origem: "ENADE 2021 — adaptada da Q17",
    question: "Sobre o protocolo IP e o roteamento, avalie as afirmações:\n" +
              "I. O campo TTL (Time To Live) do IPv4 impede loops infinitos, sendo decrementado a cada roteador.\n" +
              "II. IPv6 substituiu o TTL pelo campo Hop Limit, com função análoga.\n" +
              "III. Um pacote IPv4 NUNCA pode entrar em loop, pois o roteamento é determinístico.\n" +
              "É CORRETO o que se afirma em:",
    options: [
      "I, apenas",
      "II, apenas",
      "I e II, apenas",
      "II e III, apenas",
      "I, II e III"
    ],
    answer: 2,
    explanation: "I e II estão corretas: TTL e Hop Limit servem para evitar loops. III está errada — sem o " +
                 "TTL, loops são possíveis quando há configuração inadequada de rotas."
  },
  {
    id: 13, year: 2014, theme: "Redes de Computadores", difficulty: "Média",
    origem: "Adaptada",
    question: "Em uma rede local, um administrador precisa segmentar o tráfego entre dois departamentos " +
              "(Vendas e Engenharia) mantendo-os no mesmo switch físico. Qual recurso é mais adequado?",
    options: [
      "Firewall stateful",
      "VLAN (Virtual LAN)",
      "VPN (Virtual Private Network)",
      "Servidor proxy",
      "Bridge tradicional"
    ],
    answer: 1,
    explanation: "VLANs permitem segmentação lógica de redes em um mesmo switch físico, isolando broadcasts " +
                 "e mantendo separação entre departamentos."
  },

  /* ============================ SEGURANÇA DA INFORMAÇÃO ============================ */
  {
    id: 14, year: 2021, theme: "Segurança da Informação", difficulty: "Fácil",
    origem: "ENADE 2021 — adaptada da Q12",
    question: "A segurança da informação é fundamentada em três pilares clássicos. Quais são?",
    options: [
      "Confidencialidade, Integridade, Disponibilidade (CID/CIA)",
      "Velocidade, Volume, Variedade",
      "Hardware, Software, Pessoas",
      "Senha, Token, Biometria",
      "Backup, Antivírus, Firewall"
    ],
    answer: 0,
    explanation: "A 'tríade CID' (ou CIA em inglês: Confidentiality, Integrity, Availability) é o fundamento " +
                 "da segurança da informação, presente em normas como ISO/IEC 27001 e 27002."
  },
  {
    id: 15, year: 2021, theme: "Segurança da Informação", difficulty: "Média",
    origem: "ENADE 2021 — adaptada da Q25",
    question: "A norma ABNT NBR ISO/IEC 27002 fornece um conjunto de controles para a gestão da segurança " +
              "da informação. Sobre essa norma, é CORRETO afirmar:",
    options: [
      "É uma certificação obrigatória para empresas brasileiras",
      "Substitui a LGPD",
      "Apresenta boas práticas e controles, podendo ser usada como referência por organizações",
      "É exclusiva para o setor financeiro",
      "Define apenas controles de criptografia"
    ],
    answer: 2,
    explanation: "A ISO/IEC 27002 é um código de boas práticas com controles (não é certificação — a 27001 sim). " +
                 "Aplica-se a qualquer organização."
  },
  {
    id: 16, year: 2017, theme: "Segurança da Informação", difficulty: "Difícil",
    origem: "Adaptada",
    question: "Em criptografia assimétrica (chave pública), Alice quer enviar uma mensagem secreta para Bob " +
              "de modo que SÓ BOB possa lê-la. Qual chave Alice deve usar para CIFRAR?",
    options: [
      "Chave privada de Alice",
      "Chave pública de Alice",
      "Chave privada de Bob",
      "Chave pública de Bob",
      "Uma chave simétrica compartilhada"
    ],
    answer: 3,
    explanation: "Para garantir confidencialidade, Alice cifra com a chave PÚBLICA de Bob, pois somente Bob " +
                 "(detentor da chave privada correspondente) consegue decifrar. Se quisesse autenticar-se, " +
                 "Alice usaria sua chave privada (assinatura)."
  },

  /* ============================ GOVERNANÇA E GESTÃO DE TI ============================ */
  {
    id: 17, year: 2021, theme: "Governança e Gestão de TI", difficulty: "Média",
    origem: "ENADE 2021 — adaptada da Q19",
    question: "No modelo ITIL, o gerenciamento de serviços de TI estabelece acordos com os clientes para " +
              "garantir entrega alinhada às expectativas. Qual artefato formaliza esses compromissos?",
    options: [
      "SLA (Service Level Agreement)",
      "RACI (Responsibility Assignment Matrix)",
      "WBS (Work Breakdown Structure)",
      "BPMN (Business Process Model and Notation)",
      "GANTT (Cronograma)"
    ],
    answer: 0,
    explanation: "O SLA (Acordo de Nível de Serviço) estabelece formalmente, entre provedor e cliente, métricas " +
                 "de qualidade, disponibilidade, tempo de resposta e penalidades."
  },
  {
    id: 18, year: 2021, theme: "Governança e Gestão de TI", difficulty: "Média",
    origem: "ENADE 2021 — adaptada da Q28",
    question: "A Governança de TI alinha tecnologia ao negócio. Qual framework é referência mundial em " +
              "GOVERNANÇA (não apenas gestão) de TI, com foco em controles e auditoria?",
    options: [
      "ITIL",
      "PMBOK",
      "COBIT",
      "SCRUM",
      "TOGAF"
    ],
    answer: 2,
    explanation: "COBIT (Control Objectives for Information and Related Technologies) é o framework de governança " +
                 "de TI mais conhecido. ITIL foca em gerenciamento de serviços; PMBOK em projetos; TOGAF em " +
                 "arquitetura corporativa."
  },

  /* ============================ COMPUTAÇÃO EM NUVEM ============================ */
  {
    id: 19, year: 2021, theme: "Computação em Nuvem", difficulty: "Média",
    origem: "ENADE 2021 — adaptada da Q16",
    question: "Em computação em nuvem, qual modelo de serviço fornece ao cliente a INFRAESTRUTURA " +
              "(servidores virtuais, armazenamento, rede), deixando sob responsabilidade do cliente o " +
              "sistema operacional, middleware e aplicações?",
    options: [
      "SaaS (Software as a Service)",
      "PaaS (Platform as a Service)",
      "IaaS (Infrastructure as a Service)",
      "FaaS (Function as a Service)",
      "DaaS (Desktop as a Service)"
    ],
    answer: 2,
    explanation: "IaaS entrega infraestrutura virtualizada (ex.: AWS EC2, Azure VMs). PaaS adiciona plataforma " +
                 "(banco, runtime); SaaS é a aplicação pronta (ex.: Gmail, Office 365)."
  },
  {
    id: 20, year: 2021, theme: "Computação em Nuvem", difficulty: "Fácil",
    origem: "Adaptada",
    question: "Qual característica essencial da computação em nuvem permite aumentar ou diminuir recursos " +
              "automaticamente conforme demanda?",
    options: [
      "Multi-tenancy",
      "Elasticidade",
      "Self-service",
      "Pay-per-use",
      "Resiliência"
    ],
    answer: 1,
    explanation: "Elasticidade (rapid elasticity, segundo NIST) é a capacidade de escalar recursos para mais ou " +
                 "para menos, automaticamente, conforme a carga."
  },

  /* ============================ ALGORITMOS E ESTRUTURAS DE DADOS ============================ */
  {
    id: 21, year: 2021, theme: "Algoritmos e Estruturas de Dados", difficulty: "Média",
    origem: "ENADE 2021 — adaptada da Q33 (ANULADA)",
    question: "Qual estrutura de dados calcula a posição de um elemento a partir do valor da chave, " +
              "permitindo acesso O(1) em média?",
    options: [
      "Lista encadeada",
      "Árvore binária de busca",
      "Tabela Hash",
      "Heap",
      "Fila circular"
    ],
    answer: 2,
    explanation: "Tabela Hash aplica uma função hash sobre a chave para indexar um array, viabilizando busca, " +
                 "inserção e remoção em O(1) médio (colisões podem degradar para O(n) no pior caso)."
  },
  {
    id: 22, year: 2014, theme: "Algoritmos e Estruturas de Dados", difficulty: "Média",
    origem: "Adaptada",
    question: "Qual a complexidade de tempo de pior caso do algoritmo Quicksort?",
    options: [
      "O(n)",
      "O(n log n)",
      "O(n²)",
      "O(log n)",
      "O(1)"
    ],
    answer: 2,
    explanation: "Embora Quicksort tenha complexidade O(n log n) MÉDIA, no pior caso (pivô sempre o menor/maior " +
                 "elemento) ele degrada para O(n²). Mergesort mantém O(n log n) em todos os casos."
  },

  /* ============================ PROGRAMAÇÃO ============================ */
  {
    id: 23, year: 2021, theme: "Programação", difficulty: "Difícil",
    origem: "ENADE 2021 — adaptada da Q20",
    question: "O paradigma de programação LÓGICA é caracterizado pela definição de fatos e regras, e a " +
              "execução ocorre por consultas. Qual linguagem é representativa desse paradigma?",
    options: [
      "Java",
      "Prolog",
      "JavaScript",
      "C",
      "Python"
    ],
    answer: 1,
    explanation: "Prolog é a linguagem clássica de programação lógica. As demais são imperativas/OO. Outros " +
                 "exemplos de programação lógica: Datalog, Mercury."
  },

  /* ============================ PESQUISA OPERACIONAL ============================ */
  {
    id: 24, year: 2021, theme: "Pesquisa Operacional", difficulty: "Difícil",
    origem: "ENADE 2021 — adaptada da Q24",
    question: "Em Programação Linear, qual elemento DEFINE o que deve ser maximizado ou minimizado " +
              "(ex.: lucro, custo)?",
    options: [
      "Variável de decisão",
      "Restrição",
      "Função objetivo",
      "Base viável",
      "Variável de folga"
    ],
    answer: 2,
    explanation: "A função objetivo expressa o critério a ser otimizado. As variáveis de decisão são as " +
                 "incógnitas; as restrições delimitam o espaço viável de soluções."
  },

  /* ============================ SISTEMAS DE INFORMAÇÃO GERENCIAIS ============================ */
  {
    id: 25, year: 2021, theme: "Sistemas de Informação Gerenciais", difficulty: "Média",
    origem: "ENADE 2021 — adaptada da D3",
    question: "A hierarquia DIKW (Data-Information-Knowledge-Wisdom) organiza níveis de processamento. Qual " +
              "é a ORDEM CORRETA do mais elementar ao mais elaborado?",
    options: [
      "Conhecimento → Informação → Dado → Sabedoria",
      "Dado → Informação → Conhecimento → Sabedoria",
      "Informação → Dado → Sabedoria → Conhecimento",
      "Sabedoria → Conhecimento → Informação → Dado",
      "Dado → Sabedoria → Conhecimento → Informação"
    ],
    answer: 1,
    explanation: "Dado (registro bruto) → Informação (dado contextualizado) → Conhecimento (informação " +
                 "interpretada e aplicada) → Sabedoria (conhecimento que orienta decisões éticas)."
  },
  {
    id: 26, year: 2021, theme: "Sistemas de Informação Gerenciais", difficulty: "Fácil",
    origem: "ENADE 2021 — adaptada da Q30",
    question: "Quais são tipos clássicos de Sistemas de Informação por nível organizacional?",
    options: [
      "SPT (Operacional) → SIG (Tático) → SAE (Estratégico)",
      "ERP → CRM → SCM",
      "OLAP → OLTP → ETL",
      "B2B → B2C → C2C",
      "TCP → UDP → IP"
    ],
    answer: 0,
    explanation: "A classificação clássica de Laudon & Laudon: SPT (Sistemas de Processamento de Transações) " +
                 "no operacional; SIG no tático/gerencial; SAE (Sistemas de Apoio ao Executivo) no estratégico."
  },

  /* ============================ BIG DATA ============================ */
  {
    id: 27, year: 2021, theme: "Ciência de Dados e Big Data", difficulty: "Média",
    origem: "ENADE 2021 — adaptada da Q26",
    question: "Os 'V's clássicos que caracterizam Big Data incluem:",
    options: [
      "Visibilidade, Variação, Verbosidade",
      "Volume, Velocidade, Variedade, Veracidade, Valor",
      "Virtualização, Voltagem, Velocidade",
      "Vetor, Variável, Vínculo, Volume",
      "Vantagem, Vendas, Vitória"
    ],
    answer: 1,
    explanation: "Os 5 V's mais difundidos: Volume (quantidade), Velocidade (taxa de geração/processamento), " +
                 "Variedade (formatos), Veracidade (confiabilidade) e Valor (utilidade analítica)."
  },

  /* ============================ SISTEMAS OPERACIONAIS ============================ */
  {
    id: 28, year: 2021, theme: "Sistemas Operacionais", difficulty: "Difícil",
    origem: "ENADE 2021 — adaptada da Q27",
    question: "Um servidor processa em média 4.000 requisições por segundo (req/s) e o gestor avalia uma " +
              "infraestrutura com capacidade de 5.000 req/s. Qual a TAXA DE OCUPAÇÃO (utilization) atual?",
    options: [
      "20%",
      "50%",
      "60%",
      "80%",
      "100%"
    ],
    answer: 3,
    explanation: "Utilization = chegada/capacidade = 4000/5000 = 0,8 = 80%. Em teoria das filas, sistemas " +
                 "com utilização próxima de 100% têm filas crescentes — boas práticas recomendam manter < 80%."
  },

  /* ============================ INTERAÇÃO HUMANO-COMPUTADOR ============================ */
  {
    id: 29, year: 2021, theme: "Interação Humano-Computador", difficulty: "Fácil",
    origem: "ENADE 2021 — adaptada da Q35",
    question: "Em projeto de interfaces, a LEGIBILIDADE é influenciada por:",
    options: [
      "Apenas o tamanho da fonte",
      "Apenas a cor do texto",
      "Tamanho da fonte, contraste letra/fundo, espaçamento e tipografia",
      "Apenas o tema do site",
      "Apenas o navegador utilizado"
    ],
    answer: 2,
    explanation: "Múltiplos fatores afetam legibilidade: tamanho, contraste, espaçamento (kerning, leading), " +
                 "família tipográfica e ambiente de leitura."
  },

  /* ============================ CIDADES INTELIGENTES / IOT ============================ */
  {
    id: 30, year: 2021, theme: "Cidades Inteligentes/IoT", difficulty: "Fácil",
    origem: "ENADE 2021 — adaptada da Q34",
    question: "O conceito de 'Cidades Inteligentes' (Smart Cities) baseia-se principalmente em:",
    options: [
      "Uso intensivo de papel para registros",
      "Uso de TIC e IoT para melhorar serviços urbanos e qualidade de vida",
      "Construção de mais avenidas para carros",
      "Eliminação total do uso de tecnologia",
      "Redução do número de habitantes"
    ],
    answer: 1,
    explanation: "Smart Cities combinam sensores (IoT), dados em tempo real, conectividade e análise para " +
                 "otimizar mobilidade, energia, segurança, saúde e gestão pública."
  },

  /* ============================ FORMAÇÃO GERAL ============================ */
  {
    id: 31, year: 2021, theme: "Formação Geral", difficulty: "Média",
    origem: "ENADE 2021 — adaptada da Q4 (FG)",
    question: "A 'Gig Economy' (economia dos bicos), impulsionada por plataformas digitais, caracteriza-se por:",
    options: [
      "Vínculo empregatício formal CLT para todos os trabalhadores",
      "Trabalhadores autônomos sem vínculo, sem direitos trabalhistas tradicionais",
      "Garantia de FGTS, férias e décimo terceiro",
      "Jornada fixa de 8 horas",
      "Salário mínimo regional garantido"
    ],
    answer: 1,
    explanation: "A Gig Economy opera com freelancers/autônomos via plataformas digitais (apps de mobilidade, " +
                 "delivery), geralmente sem direitos trabalhistas tradicionais — tema central no debate jurídico."
  },
  {
    id: 32, year: 2021, theme: "Formação Geral", difficulty: "Média",
    origem: "ENADE 2021 — adaptada da D2 (FG)",
    question: "Cidades inteligentes contribuem para o desenvolvimento sustentável PRINCIPALMENTE porque:",
    options: [
      "Aumentam o consumo de energia urbano",
      "Substituem totalmente a participação humana nas decisões",
      "Integram tecnologia, dados e gestão para tornar serviços mais eficientes e ambientalmente responsáveis",
      "Eliminam por completo o uso de transporte público",
      "Restringem o acesso da população à informação"
    ],
    answer: 2,
    explanation: "O conceito-chave é a integração tecnologia + gestão para eficiência e responsabilidade " +
                 "socioambiental, beneficiando toda a população (acesso, mobilidade, infraestrutura, governança)."
  },

  /* ============================ ÉTICA E LEGISLAÇÃO ============================ */
  {
    id: 33, year: 2014, theme: "Ética e Legislação em TI", difficulty: "Média",
    origem: "Adaptada — atualizada à luz da LGPD",
    question: "A Lei Geral de Proteção de Dados (LGPD — Lei 13.709/2018) estabelece princípios para o tratamento " +
              "de dados pessoais. Qual NÃO é um princípio da LGPD?",
    options: [
      "Finalidade",
      "Minimização",
      "Transparência",
      "Segurança",
      "Maximização do uso comercial"
    ],
    answer: 4,
    explanation: "A LGPD prevê princípios como finalidade, adequação, necessidade (minimização), transparência, " +
                 "segurança, prevenção, não-discriminação e responsabilização — o OPOSTO de maximizar uso."
  },

  /* ============================ MODELAGEM DE PROCESSOS ============================ */
  {
    id: 34, year: 2014, theme: "Modelagem de Processos de Negócio", difficulty: "Média",
    origem: "Adaptada",
    question: "BPMN (Business Process Model and Notation) é uma notação padrão para modelar processos. Qual " +
              "elemento BPMN representa uma atividade?",
    options: [
      "Círculo (evento)",
      "Losango (gateway)",
      "Retângulo com cantos arredondados (task)",
      "Seta tracejada (fluxo de mensagem)",
      "Triângulo (anotação)"
    ],
    answer: 2,
    explanation: "Atividades (tarefas) em BPMN são representadas por retângulos com cantos arredondados. " +
                 "Eventos (círculos) marcam início/fim/intermediário; gateways (losangos) representam decisões."
  },

  /* ============================ INTELIGÊNCIA ARTIFICIAL ============================ */
  {
    id: 35, year: 2017, theme: "Inteligência Artificial", difficulty: "Média",
    origem: "Adaptada",
    question: "Em aprendizado de máquina (machine learning), o que caracteriza o aprendizado SUPERVISIONADO?",
    options: [
      "O modelo aprende sem rótulos, apenas agrupando padrões",
      "O modelo recebe dados rotulados e aprende a prever o rótulo de novos exemplos",
      "O modelo só interage com o ambiente por recompensa",
      "O modelo é programado manualmente regra a regra",
      "O modelo é apenas estatística descritiva"
    ],
    answer: 1,
    explanation: "Supervisionado usa pares (entrada, rótulo) — ex.: classificar e-mail como spam/não-spam. " +
                 "Não-supervisionado (clustering) e por reforço (RL) são paradigmas distintos."
  },

  /* ============================ ARQUITETURA DE COMPUTADORES ============================ */
  {
    id: 36, year: 2014, theme: "Arquitetura de Computadores", difficulty: "Fácil",
    origem: "Adaptada",
    question: "Quantos bits compõem um BYTE?",
    options: [
      "2", "4", "8", "16", "32"
    ],
    answer: 2,
    explanation: "1 byte = 8 bits. Múltiplos: 1 KB = 1024 bytes; 1 MB = 1024 KB. Em padronização SI moderna, " +
                 "também se usa 1 KB = 1000 bytes (KiB para a versão binária)."
  },

  /* ============================ DESENVOLVIMENTO WEB ============================ */
  {
    id: 37, year: 2017, theme: "Programação", difficulty: "Média",
    origem: "Adaptada",
    question: "Qual padrão arquitetural separa a aplicação em três camadas: dados, lógica e apresentação?",
    options: [
      "Singleton",
      "MVC (Model-View-Controller)",
      "Observer",
      "Factory",
      "Decorator"
    ],
    answer: 1,
    explanation: "MVC: Model (dados/regras), View (apresentação) e Controller (mediação). É padrão arquitetural " +
                 "(não de projeto puro), amplamente usado em web e desktop."
  },

  /* ============================ EMPREENDEDORISMO ============================ */
  {
    id: 38, year: 2017, theme: "Empreendedorismo e Inovação", difficulty: "Média",
    origem: "ENADE 2017 — adaptada da Q21",
    question: "Em uma startup de tecnologia que pretende validar uma hipótese de mercado rapidamente, qual " +
              "abordagem é mais aderente à metodologia Lean Startup?",
    options: [
      "Construir o produto completo antes de mostrar a qualquer cliente",
      "Construir um MVP (Minimum Viable Product), medir e aprender com clientes reais",
      "Esperar por concorrentes para validar o mercado",
      "Investir todo o capital em marketing antes do produto",
      "Lançar várias linhas de produto simultaneamente"
    ],
    answer: 1,
    explanation: "MVP (Produto Mínimo Viável) é o pilar do Lean Startup: construir, medir, aprender em ciclos " +
                 "curtos para validar hipóteses com baixo investimento."
  },

  /* ============================ EXTRAS PARA COMPLETAR 40 ============================ */
  {
    id: 39, year: 2021, theme: "Engenharia de Software", difficulty: "Média",
    origem: "Adaptada",
    question: "Em DevOps, qual prática consiste em integrar continuamente o código dos desenvolvedores em um " +
              "repositório central, com builds e testes automatizados a cada commit?",
    options: [
      "Continuous Deployment (CD)",
      "Continuous Integration (CI)",
      "Sprint Planning",
      "Code Freeze",
      "Pair Programming"
    ],
    answer: 1,
    explanation: "CI (Integração Contínua) automatiza build e testes a cada integração. CD pode ser Continuous " +
                 "Delivery (entrega contínua) ou Continuous Deployment (deploy automático em produção)."
  },
  {
    id: 40, year: 2021, theme: "Banco de Dados", difficulty: "Média",
    origem: "Adaptada",
    question: "Em SQL, qual cláusula é usada para AGRUPAR linhas por valor de uma coluna a fim de aplicar " +
              "funções de agregação (SUM, COUNT, AVG)?",
    options: [
      "ORDER BY",
      "WHERE",
      "GROUP BY",
      "HAVING",
      "JOIN"
    ],
    answer: 2,
    explanation: "GROUP BY agrupa linhas para agregar; HAVING filtra grupos APÓS o GROUP BY; WHERE filtra linhas " +
                 "antes do agrupamento; ORDER BY ordena o resultado final."
  }
];

// Exporta para o escopo global
if (typeof window !== 'undefined') {
  window.QUESTIONS = QUESTIONS;
}
