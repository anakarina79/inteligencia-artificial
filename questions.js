const questions = [
{
    "enunciado": "A IA generativa consiste em técnicas de IA baseadas prioritariamente na utilização de aprendizado supervisionado para a criação de novas amostras de dados que se assemelham aos dados de treinamento.",
    "correta": "E",
    "tema": "IA Generativa",
    "justificativa": "A IA generativa não se baseia *prioritariamente* em aprendizado supervisionado (onde cada dado tem um rótulo explícito), mas frequentemente em aprendizado não supervisionado ou auto-supervisionado para aprender a distribuição de probabilidade dos dados e gerar novas amostras [1], [2]. Analogia: É como um artista que aprende a pintar observando milhares de quadros (não supervisionado) para criar algo novo, em vez de pintar apenas seguindo números pré-determinados por um instrutor (supervisionado)."
  },
  {
    "enunciado": "A análise preditiva utiliza algoritmos estatísticos e modelos de machine learning para identificar padrões históricos nos dados e projetar tendências futuras, de forma a guiar decisões proativas e permitir a antecipação de cenários críticos para o negócio.",
    "correta": "C",
    "tema": "Business Intelligence e Análise de Dados",
    "justificativa": "A definição está correta. A análise preditiva usa o histórico para inferir probabilidades futuras, permitindo antecipação [2], [3]. Analogia: É como um meteorologista que estuda o clima dos últimos 10 anos para prever se vai chover no próximo fim de semana."
  },
  {
    "enunciado": "Um prompt é um conjunto de instruções que o modelo generativo utiliza para prever a resposta desejada.",
    "correta": "C",
    "tema": "Engenharia de Prompt",
    "justificativa": "O prompt é a entrada (input) fornecida ao modelo, contendo o contexto e as instruções para guiar a geração da resposta [3], [4]. Analogia: É como a 'receita' ou o 'pedido' detalhado que você entrega a um chef de cozinha para que ele prepare o prato exatamente como você quer."
  },
  {
    "enunciado": "Uma IA generativa cujo aprendizado é realizado a partir da distribuição de probabilidade conjunta p(x,y), em que x é o dado de entrada e y é o rótulo que se queira classificar, pode gerar mais amostras por si só artificialmente, com base em suposições a respeito da distribuição de dados.",
    "correta": "C",
    "tema": "Modelos Generativos vs Discriminativos",
    "justificativa": "Modelos generativos aprendem a distribuição conjunta (como os dados são gerados), o que lhes permite criar novas instâncias de dados (amostras) [4], [5]. Analogia: Um modelo discriminativo sabe diferenciar um gato de um cachorro. Um modelo generativo sabe desenhar um gato do zero porque aprendeu 'o que faz um gato ser um gato'."
  },
  {
    "enunciado": "Os algoritmos supervisionados de ML do tipo regressão linear são capazes de prever uma variável dependente contínua usando determinado conjunto de variáveis independentes.",
    "correta": "C",
    "tema": "Machine Learning - Regressão",
    "justificativa": "A regressão linear é usada especificamente para prever valores numéricos contínuos (como preço, temperatura) baseando-se em variáveis preditoras [5], [6]. Analogia: É como calcular o preço de venda de uma casa (valor contínuo) com base no seu tamanho e número de quartos."
  },
  {
    "enunciado": "No contexto da IA generativa, o conceito de latent space refere-se a um espaço vetorial multidimensional em que características abstratas de dados de entrada são representadas e manipuladas para gerarem novos dados.",
    "correta": "C",
    "tema": "Latent Space (Espaço Latente)",
    "justificativa": "O espaço latente é uma representação comprimida onde dados semelhantes ficam próximos, permitindo a geração e manipulação de características [6], [7]. Analogia: Imagine descrever pessoas não por seus átomos, mas por eixos como 'idade', 'altura' e 'cor do cabelo'. Esse mapa simplificado onde você pode ajustar a 'idade' para mudar a pessoa é o espaço latente."
  },
  {
    "enunciado": "No sistema bancário, sensores podem ser utilizados para identificar as emoções dos clientes e direcionar a sua abordagem.",
    "correta": "C",
    "tema": "IA Afetiva / Sensores",
    "justificativa": "O uso de IA para reconhecimento de emoções (via vídeo ou voz) é uma aplicação real para personalizar o atendimento [7], [8]. Analogia: Um atendente experiente percebe se o cliente está nervoso e fala mais calmamente; a IA faz isso analisando microexpressões ou tom de voz."
  },
  {
    "enunciado": "O treinamento de modelos como o ChatGPT envolve bilhões de atualizações nos parâmetros da rede neural a fim de melhorar suas previsões.",
    "correta": "C",
    "tema": "Treinamento de LLMs",
    "justificativa": "Durante o treinamento (backpropagation), os pesos (parâmetros) da rede são ajustados bilhões de vezes para minimizar o erro na previsão da próxima palavra [8], [9]. Analogia: É como um estudante fazendo milhares de simulados e corrigindo suas respostas um pouquinho a cada erro até dominar a matéria."
  },
  {
    "enunciado": "A IA já estava integrada a diversas aplicações décadas atrás, a exemplo da leitura de cheques e correspondências, mas apenas recentemente ganhou notoriedade com a ascensão dos modelos generativos.",
    "correta": "C",
    "tema": "História da IA",
    "justificativa": "Técnicas como OCR (reconhecimento de caracteres) e sistemas especialistas existem há muito tempo, mas a IA Generativa trouxe a tecnologia para o foco do público geral recentemente [9], [10]. Analogia: A eletricidade já existia nas baterias, mas foi a lâmpada elétrica que a tornou famosa e onipresente nas casas."
  },
  {
    "enunciado": "Como os dados usados para treinar as inteligências artificiais provêm predominantemente de fontes confiáveis, os modelos generativos produzem informações majoritariamente precisas e imparciais.",
    "correta": "E",
    "tema": "Viés e Alucinação em IA",
    "justificativa": "Modelos são treinados com dados da internet (Common Crawl, etc.), que contêm erros, preconceitos e desinformação, levando a alucinações e vieses [10], [11]. Analogia: Se você aprender a história do mundo lendo todos os posts de uma rede social, você aprenderá fatos, mas também muitas mentiras e opiniões enviesadas."
  },
  {
    "enunciado": "A sigla GPT, presente no nome da ferramenta de IA ChatGPT, significa “gerador de processamento de texto”, sendo o principal objetivo da referida ferramenta gerar respostas automáticas baseadas em padrões linguísticos.",
    "correta": "E",
    "tema": "Definição de GPT",
    "justificativa": "GPT significa *Generative Pre-trained Transformer* (Transformador Pré-treinado Generativo), referindo-se à arquitetura do modelo, não a 'gerador de processamento de texto' [11], [12]. Analogia: Chamar um 'DVD' de 'Disco de Vídeo Digital' é aceitável, mas dizer que significa 'Disco Voador Divertido' estaria fundamentalmente errado sobre o que a tecnologia é."
  },
  {
    "enunciado": "Um dos objetivos da Estratégia Brasileira de Inteligência Artificial é contribuir para a elaboração de princípios éticos para o desenvolvimento e o uso responsáveis de IA.",
    "correta": "C",
    "tema": "Ética e Legislação em IA",
    "justificativa": "A EBIA e marcos regulatórios visam garantir que a IA seja segura, ética e responsável [12], [13]. Analogia: Criar leis de trânsito antes de colocar carros autônomos nas ruas para garantir a segurança de todos."
  },
  {
    "enunciado": "A IA generativa é capaz de criar conteúdos novos, como textos, imagens, músicas e vídeos, além de resolver problemas inéditos com base em conhecimentos prévios, permitindo gerar novos artefatos realistas em escala, sem repeti-los.",
    "correta": "C",
    "tema": "Capacidades da IA Generativa",
    "justificativa": "A capacidade central da IA Generativa é a criação de conteúdo novo e original (não apenas cópia) através da aprendizagem de padrões [13], [14]. Analogia: Um copiadora apenas repete o documento; um escritor fantasma escreve uma nova história baseada no estilo que você pediu."
  },
  {
    "enunciado": "O conceito de inteligência artificial fraca compreende sistemas desenvolvidos para realizar tarefas específicas, por exemplo, reconhecimento de voz.",
    "correta": "C",
    "tema": "Tipos de IA (Fraca vs Forte)",
    "justificativa": "IA Fraca (Narrow AI) é especializada em uma tarefa única, ao contrário da IA Geral (AGI) que teria capacidade humana ampla [14], [15]. Analogia: Uma calculadora é genial em matemática (IA Fraca), mas não sabe cozinhar ou escrever poesia."
  },
  {
    "enunciado": "Diferentemente do aprendizado supervisionado e não supervisionado, o aprendizado por reforço baseia-se em um agente que interage com um ambiente e recebe recompensas ou penalidades conforme suas ações, buscando maximizar um retorno cumulativo ao longo do tempo.",
    "correta": "C",
    "tema": "Aprendizado por Reforço",
    "justificativa": "Esta é a definição clássica de Reinforcement Learning: aprender por tentativa e erro baseado em feedback (recompensa/punição) [15], [16]. Analogia: Adestrar um cachorro: se ele senta, ganha um biscoito (recompensa); se morde o sofá, recebe uma bronca (penalidade)."
  },
  {
    "enunciado": "As metodologias existentes para diferentes escalas de tomada de decisão se alinham às tecnologias incorporadas e a aplicativos orientados ao usuário, com base em ferramentas computacionais de gestão e processamento de dados, tais como webservices, SIGWeb, big data, computação em nuvem, processamento paralelo e modelagem cognitiva.",
    "correta": "C",
    "tema": "Tecnologias de Tomada de Decisão",
    "justificativa": "A integração de diversas tecnologias (Big Data, Cloud, IA) suporta a tomada de decisão moderna em várias escalas [16], [17]. Analogia: Um painel de controle de avião moderno integra GPS, radar, dados de motor e previsão do tempo para ajudar o piloto a decidir a rota."
  },
  {
    "enunciado": "Graças ao aumento no desempenho de processamento e à análise de grandes volumes de dados, a IA já superou o desempenho humano em várias tarefas específicas, embora a criatividade ainda seja um desafio para a IA.",
    "correta": "C",
    "tema": "Capacidades e Limitações da IA",
    "justificativa": "A IA supera humanos em tarefas específicas (como Xadrez ou detecção de certos padrões), mas a criatividade genuína e a senciência permanecem desafios [17], [18]. Analogia: Um carro de corrida corre muito mais que um humano (tarefa específica), mas não consegue compor uma sinfonia sobre a velocidade."
  },
  {
    "enunciado": "A inteligência artificial transforma a gestão do conhecimento ao organizar melhor as informações, facilitar o acesso, automatizar processos e gerar insights estratégicos, garantindo sempre a segurança e privacidade.",
    "correta": "C",
    "tema": "Gestão do Conhecimento e IA",
    "justificativa": "A IA potencializa a gestão do conhecimento através de automação e insights, sendo a segurança um aspecto crítico a ser gerenciado [18], [19]. *Nota: A questão original considera correta, assumindo que a IA visa garantir isso, embora na prática riscos existam.* Analogia: Substituir um arquivo de papel desorganizado por um bibliotecário digital que leu todos os livros e responde suas perguntas instantaneamente."
  },
  {
    "enunciado": "Os sistemas de inteligência artificial dependem de algoritmos simples e fixos, ou seja, que não podem ser ajustados ou aprimorados ao longo do tempo.",
    "correta": "E",
    "tema": "Natureza do Machine Learning",
    "justificativa": "A essência da IA moderna (Machine Learning) é a capacidade de ajustar seus parâmetros e 'aprender' com dados, não sendo fixa [19], [20]. Analogia: Uma receita de bolo escrita em pedra é fixa; um chef que prova a massa e adiciona açúcar conforme necessário é adaptável (como a IA)."
  },
  {
    "enunciado": "A inteligência artificial pode reconhecer padrões, identificar anomalias e antecipar tendências futuras por meio da análise de dados e informações.",
    "correta": "C",
    "tema": "Funções da IA",
    "justificativa": "Reconhecimento de padrões e detecção de anomalias são funções primárias de algoritmos de ML [20], [21]. Analogia: Como um segurança experiente que nota comportamento suspeito (anomalia) em uma multidão ou prevê onde haverá aglomeração (tendência)."
  },
  {
    "enunciado": "Com o auxílio da inteligência artificial, softwares de equipamentos conseguem armazenar dados, entender as informações presentes nesses dados e tomar decisões a partir deles.",
    "correta": "C",
    "tema": "IA Aplicada / Edge AI",
    "justificativa": "Equipamentos modernos usam IA para processar dados localmente e agir autonomamente [21], [22]. Analogia: Um termostato inteligente que não apenas mede a temperatura, mas 'entende' que você saiu de casa e desliga o ar condicionado para economizar."
  },
  {
    "enunciado": "A análise de regressão busca estabelecer a relação de uma variável de resposta enquanto dependente de uma ou mais variáveis independentes entre si.",
    "correta": "C",
    "tema": "Estatística / Regressão",
    "justificativa": "Regressão modela a relação entre variáveis para prever um valor alvo (dependente) com base em preditores (independentes) [22]. Analogia: Determinar o quanto seu peso (variável dependente) muda com base nas calorias ingeridas e horas de exercício (variáveis independentes)."
  },
  {
    "enunciado": "A visão computacional permite que máquinas interpretem imagens e vídeos, simulando a visão humana por meio de algoritmos de machine learning e deep learning.",
    "correta": "C",
    "tema": "Visão Computacional",
    "justificativa": "Visão computacional trata da extração de significado de imagens digitais, usando redes neurais (como CNNs) [23]. Analogia: Ensinar um computador a olhar para uma foto e dizer 'isso é um gato', da mesma forma que ensinamos uma criança."
  },
  {
    "enunciado": "Viés algorítmico pode ocorrer quando os dados utilizados no treinamento de um sistema de IA refletem desigualdades sociais, o que pode resultar em decisões discriminatórias automatizadas.",
    "correta": "C",
    "tema": "Viés (Bias) em IA",
    "justificativa": "Se os dados de treino contêm preconceitos históricos, o modelo aprenderá e replicará esses preconceitos [24], [25]. Analogia: Se você ensinar uma criança mostrando apenas fotos de cientistas homens, ela crescerá achando que mulheres não podem ser cientistas."
  },
  {
    "enunciado": "Modelos de linguagem de grande escala, como os do tipo transformer, são treinados exclusivamente com base em regras sintáticas explícitas extraídas de dados linguísticos anotados manualmente, o que assegura maior controle semântico.",
    "correta": "E",
    "tema": "LLMs e Transformers",
    "justificativa": "LLMs aprendem padrões estatísticos de imensos volumes de texto, não regras sintáticas manuais explícitas. Eles aprendem a sintaxe implicitamente [25], [26]. Analogia: Aprender uma língua morando no país e ouvindo as pessoas (aprendizado estatístico/implícito) versus decorar um livro de gramática (regras explícitas)."
  },
{
    "enunciado": "Uma entidade autônoma que percebe seu ambiente através de sensores, processa dados e seleciona ações para maximizar seu desempenho é definida na IA como um processo de decisão sequencial.",
    "correta": "E",
    "tema": "Conceito de Agente Racional",
    "justificativa": "A definição refere-se a um Agente Racional. Processo de decisão sequencial é um método, não a entidade [26], [27]. Analogia: Chamar um motorista de 'mapa de estradas'. O motorista é o agente; o mapa é uma ferramenta."
  },
  {
    "enunciado": "Uma entidade autônoma que percebe seu ambiente, processa dados e seleciona ações para maximizar seu desempenho é definida na IA como uma rede neural.",
    "correta": "E",
    "tema": "Conceito de Agente Racional",
    "justificativa": "Rede neural é uma arquitetura de aprendizado, não a definição da entidade autônoma (agente) [26], [27]. Analogia: Dizer que o motorista é o 'cérebro'. O cérebro é parte do motorista."
  },
  {
    "enunciado": "Uma entidade autônoma que percebe seu ambiente através de sensores, atua sobre ele e seleciona ações que maximizam sua medida de desempenho esperada é definida na IA como um agente racional.",
    "correta": "C",
    "tema": "Conceito de Agente Racional",
    "justificativa": "Esta é a definição clássica de Agente Racional em IA (Russell & Norvig): percebe e age para obter o melhor resultado [26], [27]. Analogia: Um robô aspirador que 'vê' a sujeira e decide o melhor caminho para limpar a sala toda antes que a bateria acabe."
  },
  {
    "enunciado": "Deepfakes são vídeos gerados por IA para produzir conteúdo altamente realista e podem ser criados por meio de rede adversária generativa (GAN), a qual corresponde a uma arquitetura de aprendizado profundo que treina duas redes neurais para competirem entre si.",
    "correta": "C",
    "tema": "Deepfakes e GANs",
    "justificativa": "GANs usam um Gerador (cria a falsificação) e um Discriminador (tenta detectar a falsificação) competindo para melhorar o resultado final [27], [28]. Analogia: Um falsificador de arte tentando enganar um perito; quanto melhor o perito fica em detectar fraudes, melhor o falsificador precisa ser na pintura."
  },
  {
    "enunciado": "O aprendizado por reforço é utilizado principalmente em tarefas de classificação supervisionada, nas quais o agente aprende com base em dados rotulados fornecidos previamente.",
    "correta": "E",
    "tema": "Aprendizado por Reforço vs Supervisionado",
    "justificativa": "Aprendizado por reforço baseia-se em recompensas por ações, não em dados rotulados prévios (isso é aprendizado supervisionado) [28], [29]. Analogia: Aprender a andar de bicicleta caindo e levantando (reforço) vs. aprender a identificar placas de trânsito olhando um livro com as respostas (supervisionado)."
  },
  {
    "enunciado": "A inteligência artificial generativa inclui modelos como as redes generativas adversárias e os modelos baseados em transformadores, os quais são capazes de criar novos conteúdos, como imagens, textos ou áudios.",
    "correta": "C",
    "tema": "Arquiteturas Generativas",
    "justificativa": "GANs e Transformers são as principais arquiteturas por trás da revolução da IA Generativa [29], [30]. Analogia: Tanto o pincel a óleo quanto a aquarela são ferramentas que permitem criar novas pinturas (conteúdo gerado)."
  },
  {
    "enunciado": "Na inteligência artificial, a representação completa de determinado assunto constitui uma ontologia.",
    "correta": "C",
    "tema": "Ontologias",
    "justificativa": "Ontologia é a especificação formal e explícita de uma conceituação, representando entidades e relações de um domínio [30], [31]. Analogia: Um mapa detalhado de uma cidade que não só mostra as ruas, mas define o que é uma rua, um prédio, e como eles se conectam."
  },
  {
    "enunciado": "O dispositivo computacional da inteligência artificial engloba, entre outros elementos, a percepção, que é a capacidade de provocar mudanças no ambiente.",
    "correta": "E",
    "tema": "Percepção vs Atuação",
    "justificativa": "Percepção é a capacidade de receber dados (sensores). A capacidade de provocar mudanças é a *atuação* (atuadores) [31], [32]. Analogia: Seus olhos (percepção) veem a bola, mas é seu pé (atuador) que a chuta."
  },
  {
    "enunciado": "Na inteligência artificial, o agente inteligente deve ser capaz de ter autonomia, isto é, deve ter a capacidade de acumular conhecimento que seja útil em suas ações.",
    "correta": "E",
    "tema": "Agentes Inteligentes",
    "justificativa": "Embora desejável em agentes complexos, a autonomia não exige estritamente acumulação de conhecimento em todos os tipos de agentes (ex: agentes reativos simples). O erro na questão geralmente reside na definição estrita ou na implicação de que *todo* agente tem essa capacidade plena [32], [33]. Analogia: Um termostato é um agente (reage ao ambiente), mas não 'aprende' nem acumula conhecimento, ele apenas segue uma regra fixa."
  },
  {
    "enunciado": "No processo de análise de dados, a identificação de correlação entre dois dados define também a causalidade entre esses dados.",
    "correta": "E",
    "tema": "Correlação vs Causalidade",
    "justificativa": "Correlação indica que variáveis mudam juntas, mas não que uma causa a outra. Correlação não implica causalidade [33], [34]. Analogia: O uso de guarda-chuvas e o número de acidentes de carro aumentam juntos (correlação com a chuva), mas abrir o guarda-chuva não causa a batida do carro."
  },
  {
    "enunciado": "A análise descritiva tem como objetivo responder à pergunta ‘o que aconteceu?’, ao passo que a análise diagnóstica visa responder à questão ‘por que isso aconteceu?’.",
    "correta": "C",
    "tema": "Tipos de Análise de Dados",
    "justificativa": "Descretiva foca no passado (fatos); Diagnóstica foca na causa raiz [34], [35]. Analogia: Descritiva: 'O paciente está com febre'. Diagnóstica: 'A febre é causada por uma infecção viral'."
  },
  {
    "enunciado": "A representação formal de ontologias é utilizada para que estas sejam consumidas por computadores, enquanto a representação gráfica é utilizada para compreensão humana.",
    "correta": "C",
    "tema": "Representação de Ontologias",
    "justificativa": "Computadores precisam de lógica formal (ex: OWL), humanos preferem diagramas visuais [35], [36]. Analogia: O código HTML de um site (para o computador) versus a página visualizada no navegador (para o humano)."
  },
  {
    "enunciado": "Ontologias podem ser entendidas como aplicações criadas para simular a ação de especialistas humanos, com o propósito de solucionar problemas específicos em um dado domínio.",
    "correta": "E",
    "tema": "Ontologias vs Sistemas Especialistas",
    "justificativa": "Ontologias são estruturas de dados/vocabulários. Sistemas Especialistas são as aplicações que simulam especialistas. A ontologia é a ferramenta, não o agente [36], [37]. Analogia: Um dicionário médico (ontologia) não é um médico (especialista); o médico usa o dicionário."
  },
  {
    "enunciado": "Na ontologia, o conjunto de axiomas do domínio é aquele que serve para modelar restrições e regras inerentes às instâncias.",
    "correta": "C",
    "tema": "Componentes da Ontologia",
    "justificativa": "Axiomas são verdades lógicas usadas para restringir o significado e as relações permitidas [37], [38]. Analogia: As regras de gramática que impedem você de dizer 'Nós vai', restringindo como as palavras (instâncias) podem ser combinadas."
  },
  {
    "enunciado": "Os sistemas de recomendação utilizam vários algoritmos, entre os quais estão os embasados em conteúdo, cuja abordagem consiste em analisar as interações passadas dos usuários com os produtos.",
    "correta": "E",
    "tema": "Sistemas de Recomendação",
    "justificativa": "Sistemas baseados em *conteúdo* analisam as características do item (ex: gênero do filme). A análise de interações passadas (usuário x item) é característica da *Filtragem Colaborativa* [38], [39]. Analogia: Conteúdo: 'Você gosta de filmes de ação, tome outro filme de ação'. Colaborativo: 'Pessoas que compraram o que você comprou, também levaram isto'."
  },
  {
    "enunciado": "A visão computacional usa algoritmos para alterar imagens, no que diz respeito, por exemplo, a nitidez, suavização, filtragem ou aprimoramento.",
    "correta": "E",
    "tema": "Visão Computacional vs Processamento de Imagens",
    "justificativa": "Isso descreve Processamento de Imagens. Visão Computacional foca na *compreensão* e *análise* do conteúdo da imagem (o que é isso?), não apenas na melhoria visual [39], [40]. Analogia: Limpar os óculos (Processamento) versus ler e entender o livro (Visão Computacional)."
  },
  {
    "enunciado": "A geração de imagens por meio de descrição de textos, sem a necessidade de inserir outras figuras ou ilustrações, é um dos recursos da inteligência artificial generativa.",
    "correta": "C",
    "tema": "IA Generativa (Text-to-Image)",
    "justificativa": "Modelos como DALL-E e Midjourney realizam exatamente isso: criar imagens do zero a partir de texto [40], [41]. Analogia: Descrever um sonho para um artista que o pinta instantaneamente."
  },
  {
    "enunciado": "A inteligência artificial generativa é capaz de criar novos conteúdos e áudios.",
    "correta": "C",
    "tema": "Multimodalidade na IA",
    "justificativa": "IA Generativa não se limita a texto ou imagem, criando também áudio, código e vídeo [41], [42]. Analogia: Um estúdio criativo completo em uma caixa, capaz de compor música, escrever roteiros e pintar cenários."
  },
  {
    "enunciado": "Pode-se utilizar machine learning, capaz de reconhecer e reproduzir padrões de inteligência artificial com base em experiência prévia, para um mecanismo de busca na Internet que funcione de forma automatizada.",
    "correta": "C",
    "tema": "Aplicações de ML (Busca)",
    "justificativa": "Mecanismos de busca usam ML para ranqueamento e entendimento de consultas (Learning to Rank) [42], [43]. Analogia: Um bibliotecário que aprende quais livros as pessoas mais gostam e os coloca na prateleira da frente."
  },
  {
    "enunciado": "Para a identificação de outliers, deve-se calcular o intervalo interquartil (IQR) e identificar dados que estão a mais de 1,5 vezes o IQR abaixo do primeiro quartil ou acima do terceiro quartil.",
    "correta": "C",
    "tema": "Detecção de Outliers (Estatística)",
    "justificativa": "Esta é a regra padrão do Boxplot (diagrama de caixa) para identificar valores discrepantes [43], [44]. Analogia: Definir que qualquer pessoa muito mais alta ou muito mais baixa que a média da turma (baseado na dispersão normal) é uma exceção estatística."
  },
  {
    "enunciado": "Outliers podem ser resultantes de erros de medição, entrada de dados ou processamento de dados, ou amostragem não representativa.",
    "correta": "C",
    "tema": "Origem de Outliers",
    "justificativa": "Valores extremos podem ser dados reais raros ou erros técnicos/humanos [44], [45]. Analogia: Um termômetro marcando 100°C num humano: ou é um erro do aparelho (erro de medição) ou a pessoa está em uma situação médica extrema (dado real raro)."
  },
  {
    "enunciado": "Matching, ou correspondência de dados, é o processo de identificação de registros que se referem ao mesmo item na mesma fonte de dados.",
    "correta": "E",
    "tema": "Data Matching / Deduplicação",
    "justificativa": "Embora matching possa ocorrer na mesma fonte (deduplicação), o termo geralmente abrange a correspondência entre fontes *distintas* (Record Linkage). A restrição 'na mesma fonte' muitas vezes torna a questão errada em contextos de integração de dados [45], [46]. Analogia: Encontrar o par de uma meia: pode ser na mesma gaveta ou ligando uma meia na gaveta A com outra na gaveta B."
  },
 {
    "enunciado": "RAG (Retrieval Augmented Generation) é o processo de recuperar informações contextuais relevantes de uma fonte de dados e integrá-las ao prompt do usuário em um modelo de linguagem, melhorando a qualidade da resposta gerada.",
    "correta": "C",
    "tema": "RAG e LLMs",
    "justificativa": "A técnica RAG combina a geração de texto de LLMs com a recuperação de informações precisas e atualizadas de uma base externa, inserindo esse contexto no prompt para evitar alucinações [1]. Analogia: É como permitir que um estudante faça uma prova com consulta (acesso a livros), em vez de depender apenas do que ele memorizou antes da prova."
  },
  {
    "enunciado": "O processo de tomada de decisão dos ecossistemas de big data é guiado por dados, mas a inteligência artificial limita-se a interpretar os textos existentes e dar respostas rápidas ao usuário.",
    "correta": "E",
    "tema": "Big Data e IA",
    "justificativa": "A IA vai muito além de interpretar textos; ela aplica algoritmos de aprendizado de máquina para prever cenários, otimizar processos e gerar novos conteúdos, sendo parte integral da análise avançada em Big Data [2]. Analogia: Dizer que a IA só lê e responde rápido é como dizer que um computador serve apenas como máquina de escrever veloz."
  },
  {
    "enunciado": "A inteligência artificial é definida tecnicamente como um sistema com capacidade de ponderar, aprender e agir para resolver um problema complexo.",
    "correta": "E",
    "tema": "Definição de IA",
    "justificativa": "Embora a IA simule aprendizado e ação, o termo 'ponderar' (refletir profundamente, ter consciência) é incorreto para descrever o funcionamento técnico de sistemas atuais, que operam baseados em processamento matemático e estatístico, não em cognição consciente [3], [4]. Analogia: Uma calculadora resolve problemas complexos, mas ela não 'pensa' ou 'pondera' sobre os números."
  },
  {
    "enunciado": "De acordo com os conceitos de inteligência artificial, as máquinas reativas têm a capacidade de compreender os seres humanos, entendendo seus estados mentais.",
    "correta": "E",
    "tema": "Tipos de IA (Máquinas Reativas)",
    "justificativa": "Máquinas reativas são o nível mais básico de IA (ex: Deep Blue). Elas não têm memória de experiências passadas nem teoria da mente para compreender estados mentais humanos [5]. Analogia: Uma porta automática reage à sua presença abrindo-se, mas ela não sabe quem você é nem entende sua pressa."
  },
  {
    "enunciado": "A inteligência artificial geralmente se enquadra em duas categorias: narrow AI (IA fraca), que opera dentro de um contexto limitado, e AGI (inteligência geral artificial), que pode aplicar inteligência para resolver qualquer problema, assim como um ser humano.",
    "correta": "C",
    "tema": "Narrow AI vs AGI",
    "justificativa": "A distinção está correta: Narrow AI é especialista (focada em tarefas específicas), enquanto AGI seria generalista e adaptável como a mente humana [6]. Analogia: Narrow AI é como um mestre de xadrez que não sabe cozinhar; AGI seria uma pessoa que pode aprender a jogar xadrez, cozinhar e escrever poemas."
  },
  {
    "enunciado": "A computação cognitiva, um subcampo da inteligência artificial, concentra-se no raciocínio e na compreensão em alto nível, sendo análoga à cognição, à lógica e ao julgamento humanos.",
    "correta": "C",
    "tema": "Computação Cognitiva",
    "justificativa": "A computação cognitiva busca simular o processo de pensamento humano em situações complexas e ambíguas, auxiliando na tomada de decisão [7]. Analogia: Enquanto uma IA padrão filtra spam (sim/não), a computação cognitiva ajuda um médico a diagnosticar uma doença rara analisando sintomas e histórico."
  },
  {
    "enunciado": "A capacidade de um agente computacional de alterar o próprio comportamento com base em situações anteriores é chamada de aprendizagem.",
    "correta": "C",
    "tema": "Agentes Inteligentes",
    "justificativa": "Em IA, 'aprendizagem' é o processo pelo qual um agente melhora seu desempenho em tarefas futuras observando dados ou experiências passadas [8]. Analogia: Se um robô bate numa parede e, na próxima vez, desvia antes de bater, ele aprendeu."
  },
  {
    "enunciado": "Apesar da aplicabilidade em classificação e regressão, as técnicas de regularização tendem a causar o sobreajuste (overfitting) devido à influência de coeficientes responsáveis por flutuações excessivas.",
    "correta": "E",
    "tema": "Regularização (Machine Learning)",
    "justificativa": "O objetivo da regularização (como L1 e L2) é exatamente o oposto: ela penaliza coeficientes grandes para *evitar* o overfitting e simplificar o modelo [9]. Analogia: Regularização é como colocar rodinhas na bicicleta para impedir que ela tombe (overfitting) e mantê-la estável no caminho."
  },
  {
    "enunciado": "Em um gráfico de dispersão onde os dados formam uma curva, um modelo representado por uma linha reta (função linear simples) que passa longe da maioria dos pontos indica que houve underfitting.",
    "correta": "C",
    "tema": "Underfitting",
    "justificativa": "Underfitting ocorre quando o modelo é simples demais para capturar a complexidade dos dados (ex: usar uma reta para modelar uma parábola) [10]. Analogia: Tentar cobrir uma estátua complexa com uma folha de papel rígida; o papel não vai se ajustar às curvas (dados)."
  },
  {
    "enunciado": "No trade-off entre variância e viés, o emprego de polinômios de ordem ímpar produz sempre melhores resultados na redução de variância e viés do que os de ordem par.",
    "correta": "E",
    "tema": "Bias-Variance Tradeoff",
    "justificativa": "Não existe regra geral de que polinômios de ordem ímpar são inerentemente superiores aos de ordem par para reduzir viés/variância; a escolha depende da natureza dos dados [11]. Analogia: Dizer que sapatos de tamanho ímpar são sempre mais confortáveis que os de tamanho par; depende inteiramente do pé (dados) que vai calçá-lo."
  },
  {
    "enunciado": "A ação de realizar agrupamento hierárquico tem como premissa básica encontrar elementos que impliquem a presença de outros elementos na mesma transação, utilizando índices como fator de confiança.",
    "correta": "E",
    "tema": "Agrupamento vs Associação",
    "justificativa": "A descrição refere-se a *Regras de Associação* (ex: Market Basket Analysis), não a Agrupamento Hierárquico (Clustering), que visa unir itens similares baseados em distância, não em implicação transacional [12]. Analogia: Confundir 'separar roupas por cor' (Agrupamento) com 'descobrir que quem veste camisa social geralmente usa gravata' (Associação)."
  },
  {
    "enunciado": "O algoritmo Random Forest é supervisionado e agrupa árvores de decisão, mas não é adequado para grandes conjuntos de dados.",
    "correta": "E",
    "tema": "Random Forest",
    "justificativa": "Random Forest é, na verdade, muito robusto e adequado para grandes conjuntos de dados, lidando bem com alta dimensionalidade e evitando overfitting melhor que uma árvore única [13]. Analogia: Dizer que consultar um conselho de 100 especialistas (Random Forest) é pior do que consultar um só, quando na verdade o consenso do grupo costuma ser mais preciso e seguro."
  },
  {
    "enunciado": "As aplicações em inteligência artificial são definidas como uma subárea da área de aprendizagem de máquina (machine learning).",
    "correta": "E",
    "tema": "Hierarquia da IA",
    "justificativa": "A hierarquia é o inverso: Machine Learning é uma subárea da Inteligência Artificial [14]. Analogia: Dizer que 'Matemática' é uma subárea da 'Aritmética', quando na verdade a Aritmética é que faz parte da Matemática."
  },
  {
    "enunciado": "A utilização de valores aleatórios nos métodos modernos de inicialização dos pesos das camadas das redes neurais artificiais permite evitar o problema do desaparecimento do gradiente.",
    "correta": "C",
    "tema": "Redes Neurais / Pesos",
    "justificativa": "Inicializações inteligentes (como He ou Xavier), que usam aleatoriedade controlada, ajudam a manter os gradientes fluindo durante o treinamento, mitigando o *vanishing gradient problem* [15]. Analogia: Começar um jogo de xadrez com as peças em posições estratégicas variadas para evitar que o jogo trave logo no início."
  },
  {
    "enunciado": "A grande diferença entre algoritmos fuzzy matching e stemming reside no fato de que, enquanto o primeiro combina palavras com a mesma raiz linguística, o segundo trabalha com semelhanças de ortografia.",
    "correta": "E",
    "tema": "NLP (Stemming vs Fuzzy)",
    "justificativa": "Os conceitos estão invertidos. *Stemming* reduz à raiz linguística (ex: correndo -> correr). *Fuzzy matching* lida com semelhanças aproximadas de ortografia (ex: casa vs caza) [16]. Analogia: Stemming é podar a árvore até o tronco; Fuzzy Matching é aceitar que 'arvore' e 'árvore' são a mesma coisa apesar do erro."
  },
  {
    "enunciado": "Aplicações de reconhecimento de voz fazem a transcrição de um áudio para texto diretamente, sem a necessidade de nenhum modelo intermediário.",
    "correta": "E",
    "tema": "Reconhecimento de Voz",
    "justificativa": "Sistemas tradicionais utilizam modelos acústicos e modelos de linguagem intermediários. Mesmo sistemas 'end-to-end' modernos possuem camadas internas complexas de representação, não sendo uma conversão direta e simples sem modelagem [17]. Analogia: Traduzir um idioma não é apenas trocar palavras (direto), exige entender gramática e contexto (modelos intermediários)."
  },
  {
    "enunciado": "No processo de avaliação de resultado de agrupamentos (clustering), a medida que compara as distâncias intragrupo e intergrupo é denominada índice de Dunn.",
    "correta": "C",
    "tema": "Métricas de Clustering",
    "justificativa": "O Índice de Dunn avalia a qualidade dos clusters: quanto maior, melhor, indicando grupos compactos (baixa distância intragrupo) e bem separados entre si (alta distância intergrupo) [18]. Analogia: Avaliar se as turmas de uma escola estão bem divididas verificando se os alunos de uma sala são parecidos entre si e muito diferentes dos alunos da sala ao lado."
  },
  {
    "enunciado": "Um dos modelos de garimpagem de dados é a agregação, que tem por objetivo calcular a probabilidade de uma amostra desconhecida pertencer a cada uma das classes possíveis.",
    "correta": "E",
    "tema": "Data Mining (Classificação vs Agregação)",
    "justificativa": "Calcular a probabilidade de pertencer a uma classe é tarefa de *Classificação*. Agregação (Summarization) visa resumir dados ou combiná-los [19]. Analogia: Agregação é somar o valor total das vendas; Classificação é prever se a próxima venda será alta ou baixa."
  },
  {
    "enunciado": "Em inteligência computacional, redes neurais e algoritmos genéticos estão associados ao paradigma conexionista/evolutivo, enquanto o uso de linguagens como Prolog e Lisp está relacionado ao paradigma simbólico.",
    "correta": "C",
    "tema": "Paradigmas da IA",
    "justificativa": "Correto. O paradigma simbólico (GOFAI) usa regras lógicas (Prolog). O conexionista (Redes Neurais) baseia-se em conexões semelhantes a neurônios [20]. Analogia: Simbólico é seguir um livro de receitas estrito; Conexionista é aprender a cozinhar experimentando e ajustando o tempero."
  },
  {
    "enunciado": "A análise preditiva é uma aplicação da IA em que são utilizadas técnicas de aprendizado de máquina para a previsão de resultados futuros com base em dados históricos.",
    "correta": "C",
    "tema": "Análise Preditiva",
    "justificativa": "Definição precisa. Usa-se o passado para treinar modelos que inferem o futuro [21]. Analogia: Olhar o histórico de trânsito das sextas-feiras passadas para prever se haverá engarrafamento hoje."
  },
  {
    "enunciado": "A matriz de confusão, que relaciona classes reais e classes preditas (positivos e negativos), refere-se inequivocamente a um modelo de aprendizagem de máquina supervisionada.",
    "correta": "C",
    "tema": "Avaliação de Modelos (Supervisionado)",
    "justificativa": "Para construir uma matriz de confusão, é necessário saber a resposta correta (classe real) para comparar com a predição, o que é a essência do aprendizado supervisionado [22]. Analogia: Só é possível corrigir um gabarito de prova (matriz de confusão) se o professor tiver as respostas certas (dados supervisionados)."
  },
  {
    "enunciado": "A técnica TF-IDF majora a importância de um termo que aparece muitas vezes em um documento específico, mas poucas vezes nos outros documentos de um mesmo corpus.",
    "correta": "C",
    "tema": "Processamento de Linguagem Natural (NLP)",
    "justificativa": "TF (Term Frequency) aumenta com a frequência no documento; IDF (Inverse Document Frequency) aumenta com a raridade no corpus. O produto destaca palavras únicas e relevantes daquele documento [23]. Analogia: Em uma biblioteca, a palavra 'o' aparece em todos os livros (baixo IDF), mas a palavra 'física' aparece muito apenas nos livros de ciência (alto TF-IDF), definindo o tema deles."
  },
  {
    "enunciado": "O uso de tokenizadores subword permite que LLMs aprendam palavras fora do vocabulário de treinamento (OOV), otimizando a compreensão sem estar restrito a um único idioma.",
    "correta": "C",
    "tema": "Tokenização (LLMs)",
    "justificativa": "Tokenização por subpalavras quebra palavras desconhecidas em pedaços conhecidos (morfemas, sufixos), permitindo processar neologismos ou palavras raras [24]. Analogia: Se você não conhece a palavra 'infelizmente', pode entendê-la juntando 'in', 'feliz' e 'mente'."
  },
  {
    "enunciado": "Em aprendizado supervisionado, o algoritmo random forest utiliza múltiplas árvores de decisão para melhorar a precisão das previsões e reduzir o risco de overfitting.",
    "correta": "C",
    "tema": "Random Forest",
    "justificativa": "Ao criar várias árvores com subconjuntos de dados e fazer a média (bagging), o Random Forest reduz a variância e o erro de generalização [25]. Analogia: Pedir a opinião de vários médicos (Random Forest) reduz a chance de erro de diagnóstico que um único médico (Árvore de Decisão) poderia cometer."
  },
  {
    "enunciado": "O RAG (retrieval-augmented generation) reduz a necessidade de contextualizar prompts, pois o LLM, sozinho, consegue acessar, dinamicamente, informações externas sem qualquer integração prévia com sistemas de recuperação.",
    "correta": "E",
    "tema": "RAG e LLMs",
    "justificativa": "O RAG é justamente a *integração* com sistemas de recuperação. Sem isso (sozinho), o LLM não acessa dados externos dinâmicos, limitando-se ao seu treino estático [26]. Analogia: Dizer que um computador desconectado da internet consegue acessar as notícias de hoje sozinho; ele precisa do cabo/wifi (integração/RAG) para buscar a informação."
  },
{
    "enunciado": "O RAG (retrieval-augmented generation) reduz a necessidade de contextualizar prompts, pois o LLM, sozinho, consegue acessar, dinamicamente, informações externas sem qualquer integração prévia com sistemas de recuperação.",
    "correta": "E",
    "tema": "RAG (Retrieval-Augmented Generation)",
    "justificativa": "O RAG é justamente a técnica que integra o LLM a sistemas de recuperação externos. Sozinho, um LLM é limitado aos dados de seu treinamento (estático) e não acessa informações dinâmicas externas sem essa integração [1]. Analogia: Dizer que um computador desconectado (LLM sozinho) consegue ler as notícias de hoje; ele precisa de um modem (sistema de recuperação/RAG) para buscar essas informações novas."
  },
  {
    "enunciado": "Os algoritmos de regressão linear, por minimizarem a soma dos resíduos quadrados para ajustar os coeficientes, são sensíveis a outliers, que podem distorcer os coeficientes e comprometer a previsão do modelo.",
    "correta": "C",
    "tema": "Regressão Linear e Outliers",
    "justificativa": "Como o método dos mínimos quadrados eleva os erros ao quadrado, um único ponto muito distante (outlier) penaliza desproporcionalmente o modelo, puxando a linha de regressão para si [2]. Analogia: Ao calcular a média de riqueza de um grupo de pessoas num bar, se um bilionário entrar (outlier), a média subirá drasticamente, distorcendo a realidade do grupo."
  },
  {
    "enunciado": "A normalização dos dados é importante na preparação de dados para modelos de aprendizado de máquina, pois garante que todas as variáveis estejam na mesma escala, independentemente de sua importância no modelo.",
    "correta": "E",
    "tema": "Pré-processamento de Dados (Normalização)",
    "justificativa": "A normalização coloca dados na mesma escala, mas o erro da questão está na implicação de que isso deve ser feito ignorando a importância ou que isso resolve a questão da importância das variáveis, ou ainda que seja sempre benéfico 'independentemente' do contexto (alguns modelos, como árvores, não exigem isso) [3]. Analogia: Cortar todos os ingredientes de uma receita no mesmo tamanho (normalização) ajuda no cozimento, mas não se deve fazer isso cegamente com ingredientes que deveriam dissolver ou permanecer inteiros dependendo da 'importância' ou função deles no prato."
  },
  {
    "enunciado": "Aprendizado de máquina (machine learning) é o processo de treinar um modelo para identificar padrões e fazer previsões ou gerar novos conteúdos com base nas informações processadas.",
    "correta": "C",
    "tema": "Definição de Machine Learning",
    "justificativa": "Essa é a definição fundamental de ML: algoritmos que aprendem padrões a partir de dados para realizar tarefas preditivas ou generativas [4]. Analogia: Ensinar uma criança a diferenciar frutas mostrando várias maçãs e bananas, para que depois ela consiga identificar uma fruta sozinha."
  },
  {
    "enunciado": "O aprendizado supervisionado analisa dados sem respostas predefinidas, identificando padrões ou categorias de forma autônoma, sem orientações específicas.",
    "correta": "E",
    "tema": "Aprendizado Supervisionado",
    "justificativa": "A descrição refere-se ao aprendizado *não supervisionado*. O supervisionado exige dados rotulados (respostas predefinidas) [5]. Analogia: Aprender matemática com um livro que tem as respostas no final (supervisionado) versus tentar decifrar um idioma desconhecido sozinho apenas ouvindo sons (não supervisionado)."
  },
  {
    "enunciado": "O algoritmo K-means garante a otimização dos clusters, independentemente da inicialização dos centroides, desde que a métrica de distância utilizada seja euclidiana e os dados estejam em um espaço vetorial de baixa dimensionalidade.",
    "correta": "E",
    "tema": "Algoritmo K-means",
    "justificativa": "O K-means é sensível à inicialização dos centroides e pode convergir para mínimos locais (soluções subótimas), não garantindo a otimização global independentemente de como começa [6]. Analogia: Se você marcar um ponto de encontro aleatório para grupos de pessoas em um parque, os grupos formados dependerão de onde você colocou as bandeiras iniciais, podendo não ser a divisão mais lógica."
  },
  {
    "enunciado": "A única maneira de se evitar o underfitting em um modelo de machine learning é reduzir a quantidade de dados de entrada, pois isso impede que o modelo fique sobrecarregado de informações irrelevantes.",
    "correta": "E",
    "tema": "Underfitting",
    "justificativa": "Para evitar underfitting (quando o modelo é simples demais), geralmente deve-se aumentar a complexidade do modelo ou adicionar mais características (features), e não reduzir dados. Reduzir dados pode piorar o aprendizado [7]. Analogia: Se um estudante não está entendendo a matéria (underfitting), a solução é dar livros mais detalhados e mais aulas (aumentar complexidade), e não tirar os livros dele."
  },
  {
    "enunciado": "Nos algoritmos supervisionados de ML, o modelo é treinado apenas com dados de entrada, e as saídas são geradas automaticamente pelo algoritmo com base nos padrões inferidos, sem necessidade de dados de saída rotulados.",
    "correta": "E",
    "tema": "Aprendizado Supervisionado",
    "justificativa": "Algoritmos supervisionados exigem pares de entrada (features) e saída (labels/rótulos) durante o treinamento para aprender a mapear um no outro [8]. Analogia: Tentar ensinar alguém a traduzir textos mostrando apenas o texto em inglês (entrada) sem mostrar a tradução correta em português (saída rotulada)."
  },
  {
    "enunciado": "O monitoramento contínuo em MLOps é utilizado para identificar desvios de desempenho de modelos em produção, incluindo mudanças na distribuição de dados usados em comparação a dados de treinamento.",
    "correta": "C",
    "tema": "MLOps (Data Drift)",
    "justificativa": "MLOps prevê o monitoramento para detectar *data drift* (mudança nos dados) ou *concept drift*, garantindo que o modelo continue preciso ao longo do tempo [9]. Analogia: Um piloto automático de avião que monitora constantemente o vento; se o vento mudar drasticamente (mudança nos dados), ele alerta que a rota precisa de ajuste."
  },
  {
    "enunciado": "O algoritmo Naive Bayes poderia ser utilizado na análise de dados numéricos (como idade e rendimento) para categorização, bem como na análise de texto (como emails) para detecção de spam.",
    "correta": "C",
    "tema": "Naive Bayes",
    "justificativa": "O Naive Bayes é versátil, podendo ser usado com atributos numéricos (geralmente assumindo distribuição Gaussiana) e com texto (contagem de palavras) para classificação [10], [11]. Analogia: Uma ferramenta que serve tanto para medir a temperatura (números) quanto para ler códigos de barras (padrões discretos)."
  },
  {
    "enunciado": "Considerando curvas ROC com AUC de 0,91 (A), 0,77 (B) e 0,59 (C), o modelo relativo à curva A é o melhor para classificar corretamente os dados, ainda que o modelo relativo à curva C tenha obtido o menor valor.",
    "correta": "C",
    "tema": "Avaliação de Modelos (Curva ROC/AUC)",
    "justificativa": "Quanto maior a AUC (Área Sob a Curva), melhor a capacidade do modelo de distinguir classes. 0,91 é excelente, enquanto 0,59 é próximo do aleatório (0,50) [11], [12]. Analogia: Em uma prova valendo 100, o aluno A tirou 91 e o C tirou 59. O aluno A é o 'melhor modelo' de estudante."
  },
  {
    "enunciado": "Em modelos de classificação, um modelo que apresenta fronteiras de decisão excessivamente complexas e ajustadas aos dados de treino (alto viés e alta acurácia no treino) é considerado o modelo ideal em comparação a modelos mais simples.",
    "correta": "E",
    "tema": "Bias-Variance Tradeoff (Overfitting)",
    "justificativa": "Um modelo excessivamente ajustado (fronteiras complexas) sofre de overfitting (alta variância), não generalizando bem para novos dados. O modelo ideal busca equilíbrio, não complexidade excessiva [12], [13]. Analogia: Um terno feito sob medida para você quando estava segurando a respiração (overfitting) pode parecer perfeito na loja, mas vai rasgar assim que você se mexer na vida real."
  },
  {
    "enunciado": "Random forest é um método de aprendizado de conjunto que combina várias árvores de decisão para formar um modelo mais robusto e preciso, podendo ser usado tanto para regressão quanto para classificação.",
    "correta": "C",
    "tema": "Random Forest",
    "justificativa": "Random Forest cria múltiplas árvores e agrega seus resultados (voto majoritário ou média), servindo para ambos os tipos de problemas e reduzindo overfitting [13], [14]. Analogia: Consultar um conselho de vários especialistas (várias árvores) para tomar uma decisão é mais seguro do que confiar na opinião de uma única pessoa."
  },
  {
    "enunciado": "O algoritmo de agrupamento K-means pode ser utilizado para identificar comunidades de usuários com interesses comuns em determinados assuntos a partir de uma base de dados de uma rede social.",
    "correta": "C",
    "tema": "K-means e Agrupamento",
    "justificativa": "K-means é eficaz para segmentar dados em grupos similares (clusters), como usuários com comportamentos parecidos [14], [15]. Analogia: Separar uma pilha de roupas misturadas em pilhas de 'camisas', 'calças' e 'meias' baseando-se em suas características visuais."
  },
  {
    "enunciado": "O algoritmo Naive Bayes é inadequado para análise de dados agrícolas (como previsão de qualidade de grãos) pois exige independência completa entre variáveis e não apresenta bons resultados quando essas variáveis são correlacionadas.",
    "correta": "E",
    "tema": "Naive Bayes e Correlação",
    "justificativa": "Embora o Naive Bayes assuma independência ('ingênuo'), na prática ele frequentemente funciona muito bem mesmo com variáveis correlacionadas, não sendo estritamente 'inadequado' por essa razão [15], [16]. Analogia: Um médico que assume que febre e tosse são sintomas independentes ainda consegue diagnosticar uma gripe corretamente na maioria das vezes, mesmo que os sintomas costumem aparecer juntos."
  },
  {
    "enunciado": "O aprendizado não supervisionado se caracteriza pela utilização de dados previamente rotulados para treinar um modelo de machine learning, permitindo que ele aprenda padrões automaticamente a partir dos rótulos desses dados.",
    "correta": "E",
    "tema": "Aprendizado Não Supervisionado",
    "justificativa": "Aprendizado não supervisionado lida com dados *não rotulados*. O uso de dados rotulados define o aprendizado supervisionado [16], [17]. Analogia: Dizer que um explorador está descobrindo uma terra desconhecida (não supervisionado) usando um mapa detalhado com todas as cidades marcadas (rotulados) — isso seria turismo guiado (supervisionado)."
  },
  {
    "enunciado": "O algoritmo de aprendizagem supervisionada K-means é amplamente utilizado para a classificação de dados rotulados e predição de resultados futuros.",
    "correta": "E",
    "tema": "K-means vs Classificação",
    "justificativa": "K-means é um algoritmo de *agrupamento* (clustering), que é *não supervisionado*, e não de classificação supervisionada [17], [18]. Analogia: Tentar usar um classificador de moedas (K-means agrupa por tamanho) para dizer o valor monetário exato escrito na moeda (classificação rotulada)."
  },
  {
    "enunciado": "Ferramentas de aprendizado de máquina, como algoritmos de classificação supervisionada e não supervisionada, bem como redes neurais convolucionais, podem ser utilizadas na geração de modelos de recomendação na agricultura digital.",
    "correta": "C",
    "tema": "Aplicações de ML (Agricultura)",
    "justificativa": "Diversas técnicas de ML, desde as clássicas até Deep Learning (CNNs), são aplicáveis para criar sistemas de recomendação e análise em agricultura [18], [19]. Analogia: Usar tanto enxadas (ferramentas simples) quanto tratores guiados por GPS (ferramentas complexas) para cuidar de uma fazenda eficiente."
  },
  {
    "enunciado": "Os algoritmos de regressão logística são utilizados para prever valores numéricos e baseiam-se em uma relação linear entre valores diferentes.",
    "correta": "E",
    "tema": "Regressão Logística",
    "justificativa": "A regressão logística é usada para *classificação* (prever probabilidades de categorias, ex: sim/não), não valores numéricos contínuos (função da regressão linear) [19], [20]. Analogia: Usar uma régua (regressão linear) para medir 'o quanto' alguém está doente, versus usar um teste rápido (regressão logística) para dizer 'se' está doente ou não."
  },
  {
    "enunciado": "O aprendizado de máquina não supervisionado utiliza algoritmos para analisar conjuntos de dados não rotulados, a fim de descobrir padrões ocultos sem necessidade de intervenção humana.",
    "correta": "C",
    "tema": "Aprendizado Não Supervisionado",
    "justificativa": "Definição correta. O foco é encontrar estrutura em dados brutos [20], [21]. Analogia: Um detetive olhando para um quadro de evidências sem saber quem é o culpado, tentando encontrar conexões lógicas por conta própria."
  },
  {
    "enunciado": "No código Python apresentado, a função mean_absolute_error calcula a raiz quadrada do erro quadrático médio (RMSE).",
    "correta": "E",
    "tema": "Métricas de Avaliação (Python)",
    "justificativa": "A função `mean_absolute_error` calcula o MAE (Erro Absoluto Médio). O RMSE é a raiz do MSE (`mean_squared_error`) [21], [22]. Analogia: Confundir medir a distância em linha reta (MAE) com medir a área de um quadrado e tirar a raiz (RMSE)."
  },
  {
    "enunciado": "No código Python apresentado, a variável y_pred contém as previsões do modelo sobre os valores de saída baseados nas características de X_test.",
    "correta": "C",
    "tema": "Implementação de ML (Python)",
    "justificativa": "O método `.predict(X_test)` gera as predições do modelo treinado para o conjunto de teste [23], [24]. Analogia: `y_pred` é a folha de respostas que o aluno (modelo) preencheu após fazer a prova (X_test)."
  },
  {
    "enunciado": "A fim de se evitar o underfitting no processamento de imagens, o primeiro passo é treinar os modelos para minimizar o erro de classificação, evitando que o modelo não consiga capturar padrões.",
    "correta": "E",
    "tema": "Underfitting vs Overfitting",
    "justificativa": "O foco excessivo em minimizar o erro de classificação no treino geralmente leva ao *overfitting*. Para evitar *underfitting*, deve-se aumentar a complexidade do modelo para que ele seja capaz de capturar padrões, mas a estratégia descrita (foco puramente na minimização do erro como 'primeiro passo') é enganosa no contexto de generalização [22], [25]. Analogia: Decorar as respostas exatas da prova anterior (minimizar erro) não resolve o problema de falta de entendimento da matéria (underfitting), apenas cria uma ilusão de conhecimento."
  },
  {
    "enunciado": "O aprendizado de máquina é um sub-ramo da inteligência artificial utilizado principalmente por sua capacidade de identificar padrões e correlações para derivar informações úteis.",
    "correta": "C",
    "tema": "Conceito de Machine Learning",
    "justificativa": "ML é a vertente da IA focada em aprender com dados para extrair insights [24], [26]. Analogia: A IA é a 'Engenharia'; o ML é a disciplina de 'Cálculo' dentro dela, usada para resolver problemas numéricos complexos."
  },
  {
    "enunciado": "Na análise de dados, algoritmos de aprendizado de máquina realizam todas as etapas do processo, eliminando a necessidade de qualquer intervenção humana na interpretação dos resultados.",
    "correta": "E",
    "tema": "Papel Humano em Data Science",
    "justificativa": "A intervenção humana é crucial na definição do problema, limpeza de dados, escolha de modelos e, principalmente, na interpretação e validação dos resultados. A IA não automatiza o processo decisório completo sem supervisão [25], [27]. Analogia: Um piloto automático voa o avião, mas não elimina a necessidade do piloto humano para decolar, pousar e lidar com emergências."
  },
{
    "enunciado": "O algoritmo k-means é uma técnica de agrupamento por partição que visa encontrar k grupos disjuntos de observações, na qual a escolha inicial dos k centroides é feita aleatoriamente e o algoritmo itera ajustando esses centroides até convergir.",
    "correta": "C",
    "tema": "Algoritmo K-means",
    "justificativa": "O K-means opera iterativamente: inicializa centroides (frequentemente de forma aleatória), atribui pontos ao centroide mais próximo e recalcula a posição dos centroides até que eles se estabilizem [1]. Analogia: É como organizar convidados em mesas de festa: você coloca marcadores aleatórios (centroides), pede para cada um sentar na mesa mais próxima, e depois move a mesa para o centro do grupo de pessoas, repetindo até que ninguém mais precise trocar de lugar."
  },
  {
    "enunciado": "O algoritmo k-NN é um método de aprendizado baseado em instâncias que classifica novos exemplares por meio de um modelo previamente treinado, o que dispensa a necessidade de armazenar os dados de treinamento para futuras comparações.",
    "correta": "E",
    "tema": "Algoritmo K-NN (K-Nearest Neighbors)",
    "justificativa": "O K-NN é um algoritmo do tipo 'lazy learning' (aprendizado preguiçoso). Ele não gera um modelo explícito durante o treino; ele precisa armazenar os dados de treinamento para, no momento da classificação, calcular a distância entre o novo dado e os vizinhos armazenados [2]. Analogia: Um aluno que não estuda antes da prova (não treina modelo), mas leva o livro para a sala e procura a resposta na hora comparando a questão da prova com os exemplos do livro (precisa dos dados armazenados)."
  },
  {
    "enunciado": "Em um modelo de regressão linear estimado como Y = 30 + 0,8X para prever soja (Y) baseada em fertilizante (X), o coeficiente angular indica que aplicar 10 kg/ha a mais de fertilizante gera um aumento esperado de 8 sacas por hectare.",
    "correta": "C",
    "tema": "Interpretação de Regressão Linear",
    "justificativa": "Na equação Y = a + bX, 'b' (0,8) é a taxa de variação. Se X aumenta em 10, Y aumenta em 0,8 * 10 = 8. O termo independente (30) é a produção base sem fertilizante [3]. Analogia: Um táxi cobra uma taxa fixa de 30 reais (intercepto) mais 0,80 centavos por km rodado. Se você rodar 10km a mais, pagará 8 reais a mais."
  },
  {
    "enunciado": "O método de reamostragem bootstrap melhora a estimativa do desempenho de um modelo ao criar múltiplas amostras de treinamento a partir dos dados originais, o que reduz a variância das estimativas.",
    "correta": "C",
    "tema": "Bootstrap (Estatística/ML)",
    "justificativa": "Bootstrap envolve criar várias amostras (com reposição) do conjunto original para estimar a distribuição de uma estatística, permitindo intervalos de confiança mais precisos e avaliação robusta [4]. Analogia: Para saber a opinião de uma cidade, em vez de entrevistar todos uma única vez, você sorteia vários grupos pequenos repetidamente para ter uma média mais segura da opinião geral."
  },
  {
    "enunciado": "A técnica de machine learning é particularmente aplicável em situações em que há um baixo conjunto de dados para análise, ou quando se deseja automatizar o processo de análise de dados.",
    "correta": "E",
    "tema": "Aplicabilidade do Machine Learning",
    "justificativa": "Machine Learning geralmente requer grandes volumes de dados para aprender padrões complexos de forma confiável (generalização). Baixos conjuntos de dados costumam levar a *overfitting* ou modelos ineficazes [5]. Analogia: Tentar aprender um idioma novo lendo apenas uma página de um livro; você não terá exemplos suficientes para entender as regras gramaticais (padrões)."
  },
  {
    "enunciado": "Para um sistema que decide automaticamente se uma solicitação de garantia deve ser aprovada ou negada com base em exemplos históricos de aprovações e negações, o aprendizado não supervisionado é a escolha ideal.",
    "correta": "E",
    "tema": "Aprendizado Supervisionado vs Não Supervisionado",
    "justificativa": "Se há 'exemplos históricos' com o resultado (aprovada ou negada), trata-se de dados rotulados. O correto é utilizar **Aprendizado Supervisionado** (classificação) [6], [7]. Analogia: Ensinar um funcionário novo mostrando processos antigos e dizendo 'este foi aprovado' e 'este foi negado' é supervisão; pedir para ele adivinhar sozinho sem gabarito seria não supervisionado."
  },
  {
    "enunciado": "A regressão linear é um modelo preditivo supervisionado que estabelece uma relação entre variáveis independentes e uma variável dependente de natureza contínua.",
    "correta": "C",
    "tema": "Regressão Linear",
    "justificativa": "Definição correta. Regressão linear mapeia entradas (X) para uma saída contínua (Y), como prever preços ou temperatura, usando dados rotulados (supervisionado) [8]. Analogia: Prever a altura de uma criança (variável contínua) com base na altura dos pais."
  },
  {
    "enunciado": "O modelo de aprendizado supervisionado ajusta uma função de mapeamento a partir de exemplos rotulados para generalizar dados ainda não vistos.",
    "correta": "C",
    "tema": "Aprendizado Supervisionado",
    "justificativa": "O objetivo central do aprendizado supervisionado é aprender uma função f(x) que mapeie a entrada na saída correta, minimizando o erro nos dados de treino para acertar em dados novos [9]. Analogia: Um estudante pratica com exercícios que têm o gabarito no final do livro (exemplos rotulados) para aprender a resolver questões inéditas na prova (generalização)."
  },
  {
    "enunciado": "No agrupamento hierárquico, ao contrário do k-means, não se exige especificação prévia do número de clusters.",
    "correta": "C",
    "tema": "Agrupamento Hierárquico vs K-means",
    "justificativa": "O agrupamento hierárquico cria uma árvore de clusters (dendrograma) e o corte para definir o número de grupos pode ser decidido *post hoc*, diferentemente do K-means onde 'k' é um parâmetro de entrada obrigatório [10]. Analogia: O K-means exige que você diga 'quero 3 grupos' antes de começar. O hierárquico organiza tudo em uma árvore genealógica e você decide depois se quer cortar em 'famílias' grandes ou pequenas."
  },
  {
    "enunciado": "A regularização L2 (ridge) reduz a magnitude dos coeficientes sem anulá-los completamente, o que pode mitigar o overfitting, mas não realiza seleção automática de variáveis.",
    "correta": "C",
    "tema": "Regularização (Ridge/L2)",
    "justificativa": "A regularização Ridge penaliza o quadrado dos coeficientes, encolhendo-os para perto de zero, mas raramente tornando-os exatamente zero (ao contrário do Lasso/L1), mantendo todas as variáveis no modelo [11]. Analogia: É como diminuir o volume de todos os instrumentos de uma orquestra para que nenhum grite mais que o outro, mas sem expulsar nenhum músico do palco."
  },
  {
    "enunciado": "A aplicação de PCA (análise de componentes principais) em contexto não supervisionado independe de rótulos para extrair componentes de maior variância.",
    "correta": "C",
    "tema": "PCA (Principal Component Analysis)",
    "justificativa": "PCA é uma técnica não supervisionada de redução de dimensionalidade que busca eixos que maximizam a variância dos dados, ignorando quaisquer rótulos de classe [12]. Analogia: Tirar uma foto de um objeto 3D buscando o ângulo que mostre a maior quantidade de detalhes (variância) possível, transformando-o em 2D, sem saber o nome do objeto."
  },
  {
    "enunciado": "Um sistema de IA que aprende a dirigir um veículo virtual recebendo apenas pontuações positivas ou negativas baseadas em suas ações (manter na pista, colidir), sem exemplos prévios rotulados, caracteriza o aprendizado por reforço.",
    "correta": "C",
    "tema": "Aprendizado por Reforço",
    "justificativa": "O cenário descreve um agente aprendendo através de interação com o ambiente e feedback de recompensas/punições, a definição clássica de Reinforcement Learning [12], [13]. Analogia: Adestrar um cachorro dando biscoitos quando ele acerta e ignorando quando erra, em vez de explicar verbalmente como sentar."
  },
  {
    "enunciado": "No algoritmo Apriori, parâmetros como suporte mínimo e confiança são fundamentais para filtrar e determinar a relevância das regras geradas.",
    "correta": "C",
    "tema": "Regras de Associação (Apriori)",
    "justificativa": "O Apriori usa 'suporte' (frequência do item) e 'confiança' (probabilidade condicional) para podar o espaço de busca e manter apenas as regras fortes e frequentes [13], [14]. Analogia: Para descobrir padrões de compras, você ignora produtos que quase ninguém compra (suporte baixo) e foca apenas nas combinações que quase sempre acontecem juntas (confiança alta)."
  },
  {
    "enunciado": "Machine Learning é a ciência do desenvolvimento de algoritmos que permitem a computadores realizar tarefas sem instruções explícitas, aprendendo e melhorando automaticamente com base na experiência.",
    "correta": "C",
    "tema": "Definição de Machine Learning",
    "justificativa": "Esta é a definição formal de ML: capacidade de aprender padrões a partir de dados (experiência) em vez de ser explicitamente programado para cada regra [14], [15]. Analogia: Diferença entre programar um robô com 'se ver parede, vire à esquerda' (instrução explícita) e deixar o robô bater na parede várias vezes até aprender sozinho que deve virar (Machine Learning)."
  },
  {
    "enunciado": "Em machine learning supervisionado, o algoritmo aprende, a partir de um conjunto de dados rotulados, a identificar padrões e realizar previsões em novos dados.",
    "correta": "C",
    "tema": "Aprendizado Supervisionado",
    "justificativa": "Reafirma o conceito de aprendizado supervisionado: uso de *labels* (rótulos) para treinar o modelo preditivo [15], [16]. Analogia: Aprender a identificar pássaros usando um guia ilustrado que tem a foto e o nome da espécie ao lado."
  },
  {
    "enunciado": "Em aprendizado de máquina, as técnicas de classificação e regressão são exemplos de aplicações práticas para a solução de problemas.",
    "correta": "C",
    "tema": "Tipos de Tarefas em ML",
    "justificativa": "Classificação (prever categoria) e Regressão (prever valor) são as duas principais tarefas do aprendizado supervisionado [16], [17]. Analogia: Classificação é separar emails em 'Spam' ou 'Não Spam'; Regressão é prever o preço de uma casa amanhã."
  },
  {
    "enunciado": "Em aprendizado de máquina, não ocorre o fenômeno de overfitting, pois os algoritmos sempre generalizam perfeitamente.",
    "correta": "E",
    "tema": "Overfitting",
    "justificativa": "Overfitting é um problema comum e crítico em ML, onde o modelo decora os dados de treino e falha em generalizar. A afirmação de que 'não há overfitting' é falsa [17], [18]. Analogia: Dizer que nenhum estudante jamais decora a matéria sem entender; infelizmente, isso acontece (overfitting) e eles vão mal quando a pergunta muda um pouco."
  },
  {
    "enunciado": "Modelos que sofrem sobreajuste (overfitting) representam os exemplares de treinamento com alta fidelidade, mas perdem desempenho quando aplicados a novos exemplares.",
    "correta": "C",
    "tema": "Conceito de Overfitting",
    "justificativa": "Overfitting caracteriza-se por baixo erro no treino (alta fidelidade) e alto erro no teste (baixa generalização) [18], [19]. Analogia: Um terno feito sob medida para uma pessoa em uma pose específica estática fica perfeito (treino), mas rasga assim que a pessoa tenta andar (novos dados/teste)."
  },
  {
    "enunciado": "A confiança de uma regra de associação mede a proporção de transações que contêm o antecedente e também o consequente em relação ao total de transações que contêm apenas o antecedente.",
    "correta": "C",
    "tema": "Métricas de Associação (Confiança)",
    "justificativa": "Confiança é a probabilidade condicional P(B|A): dado que A aconteceu (antecedente), qual a chance de B (consequente) também acontecer? [20], [21]. Analogia: De todos os clientes que compraram pão (antecedente), quantos porcento também compraram manteiga (consequente)?"
  },
  {
    "enunciado": "Uma limitação do algoritmo k-means é a necessidade de que o número de grupos (k) seja definido antes da execução do algoritmo.",
    "correta": "C",
    "tema": "Limitações do K-means",
    "justificativa": "O K-means exige o hiperparâmetro 'k' a priori. Se você escolher o k errado, o resultado será ruim. Existem métodos para estimar o k (como o método do cotovelo), mas o algoritmo em si exige o número [21], [22]. Analogia: Tentar dividir alunos em grupos de trabalho sem saber quantos grupos o professor quer; o K-means só funciona se o professor disser 'quero 5 grupos'."
  },
  {
    "enunciado": "A análise descritiva envolve a utilização de técnicas estatísticas e algoritmos para fazer previsões ou estimativas sobre eventos futuros com base em dados históricos.",
    "correta": "E",
    "tema": "Análise Descritiva vs Preditiva",
    "justificativa": "Análise *Descritiva* foca em descrever o que aconteceu no passado/presente. A previsão de eventos futuros é função da Análise *Preditiva* [23]. Analogia: Ler um livro de história (descritiva) versus tentar adivinhar o final de um livro que ainda não foi escrito (preditiva)."
  },
  {
    "enunciado": "Em machine learning, os sistemas podem ser classificados nos tipos: supervisionado, não supervisionado, autônomo ou gerenciado.",
    "correta": "E",
    "tema": "Tipos de Aprendizado de Máquina",
    "justificativa": "As categorias padrão são Supervisionado, Não Supervisionado, Semi-supervisionado e Por Reforço. 'Autônomo' e 'Gerenciado' não são classificações técnicas padrão de tipos de aprendizado em ML [24]. Analogia: Classificar animais em 'Mamíferos', 'Répteis', 'Bonitos' e 'Feios'. As duas últimas não são categorias biológicas científicas."
  },
  {
    "enunciado": "As anomalias verificadas em um conjunto de dados devem ser sempre descartadas de modo a se manter a harmonia do conjunto analisado.",
    "correta": "E",
    "tema": "Tratamento de Anomalias (Outliers)",
    "justificativa": "Anomalias podem conter informações cruciais (como fraude bancária ou defeitos de fabricação). Descartá-las cegamente para 'manter a harmonia' pode remover a informação mais valiosa ou enviesar a análise [25]. Analogia: Um médico ignorar um sintoma estranho (anomalia) só para dizer que o paciente está perfeitamente saudável (harmonia); isso pode matar o paciente."
  },
  {
    "enunciado": "A tarefa do agrupamento consiste em segmentar uma base de dados não rotulada em grupos que tenham algum significado ou utilidade prática.",
    "correta": "E",
    "tema": "Definição de Agrupamento (Clustering)",
    "justificativa": "Embora o agrupamento (clustering) busque grupos em dados (geralmente não rotulados), a banca considerou a afirmação errada, possivelmente devido à imprecisão de 'segmentar uma base de dados' (termo mais ligado a banco de dados) ou por implicar exclusividade a dados não rotulados [26]. *Nota: O gabarito oficial é Errado, embora seja uma definição comum em contextos informais.* Analogia: Agrupamento é encontrar amizades em uma festa, não construir paredes físicas (segmentar a base) entre as pessoas."
  },
  {
    "enunciado": "No algoritmo K-means, a similaridade intragrupo é avaliada considerando-se o valor médio dos objetos em um grupo, que pode ser visto como o seu centro de gravidade ou o centroide.",
    "correta": "C",
    "tema": "Centroides no K-means",
    "justificativa": "O 'mean' em K-means refere-se justamente à média dos pontos do cluster, que define o centroide. O algoritmo busca minimizar a variância intragrupo em relação a esse centro [27]. Analogia: O centroide é como o 'representante médio' da turma; quanto mais parecidos os alunos forem com o representante, mais coeso é o grupo."
  },
{
    "enunciado": "A distância de Minkowski entre duas cadeias de caracteres é definida como o número mínimo de operações de edição necessárias para transformar a primeira cadeia de caracteres na segunda.",
    "correta": "E",
    "tema": "Métricas de Distância",
    "justificativa": "A definição apresentada refere-se à **Distância de Levenshtein** (distância de edição). A distância de Minkowski é uma métrica geométrica que generaliza as distâncias Euclidiana e de Manhattan em espaços vetoriais normados. Analogia: A distância de Minkowski mede o caminho físico entre dois pontos em um mapa, enquanto a de Levenshtein mede quantos erros de digitação você precisa corrigir para transformar a palavra 'casa' em 'caça'."
  },
  {
    "enunciado": "Se os números em um conjunto estiverem igualmente espaçados, então a mediana e a média desse conjunto serão iguais.",
    "correta": "C",
    "tema": "Estatística Descritiva",
    "justificativa": "Em uma progressão aritmética (números igualmente espaçados), a distribuição é simétrica, o que faz com que a média e a mediana coincidam no ponto central. Analogia: Em uma escada com degraus de altura uniforme, a altura média de todos os degraus é exatamente a altura do degrau do meio."
  },
  {
    "enunciado": "O objetivo das regras de associação é encontrar todos os conjuntos de itens que possuem confiança mínima com máximo de dados observados.",
    "correta": "E",
    "tema": "Regras de Associação",
    "justificativa": "O objetivo não é maximizar a quantidade de dados observados indiscriminadamente, mas sim encontrar regras que satisfaçam os limiares de **suporte** (frequência) e **confiança** (correlação) definidos pelo usuário, descartando o que é irrelevante. Analogia: Garimpar ouro não é sobre pegar o máximo de terra possível, mas sim filtrar apenas as pedras que atingem um grau mínimo de pureza (confiança) e tamanho (suporte)."
  },
  {
    "enunciado": "O algoritmo Apriori emprega busca em profundidade e gera conjuntos de itens candidatos (padrões) de k elementos a partir de conjuntos de itens de k − 1 elementos, sendo os padrões não frequentes eliminados.",
    "correta": "C",
    "tema": "Algoritmo Apriori",
    "justificativa": "O Apriori usa a propriedade de que um conjunto só pode ser frequente se todos os seus subconjuntos também forem. Ele constrói candidatos progressivamente (k-1 para k). Analogia: Você não pode ter um trio de amigos inseparáveis (k) se os pares dentro desse trio (k-1) não forem amigos primeiro."
  },
  {
    "enunciado": "Random forests fornecem pontuações de distância euclidiana entre os recursos que podem ser usadas para compreender a importância relativa de cada recurso na previsão.",
    "correta": "E",
    "tema": "Random Forest",
    "justificativa": "Random Forests avaliam a importância das variáveis (feature importance) baseando-se na redução de impureza (Gini ou Entropia) que cada variável proporciona nas árvores, e não calculando distâncias euclidianas entre elas. Analogia: Um juiz (Random Forest) decide qual testemunha é mais importante baseando-se em quanta clareza ela trouxe ao caso (redução de impureza), não medindo a distância física (euclidiana) entre as testemunhas."
  },
  {
    "enunciado": "As redes neurais permitem construir modelos que sejam padronizados de acordo com o funcionamento do cérebro humano.",
    "correta": "C",
    "tema": "Redes Neurais Artificiais",
    "justificativa": "Embora matematicamente simplificadas, as redes neurais artificiais são bio-inspiradas, modelando neurônios, sinapses (pesos) e ativações para simular o processamento de informação do cérebro. Analogia: Um avião é construído inspirado em pássaros (asas, aerodinâmica), mesmo que seus motores funcionem de forma diferente dos músculos biológicos."
  },
  {
    "enunciado": "Se um algoritmo induzir hipóteses que apresentam baixa taxa de acerto mesmo no conjunto de treino, então as hipóteses estão superajustadas aos dados.",
    "correta": "E",
    "tema": "Underfitting vs Overfitting",
    "justificativa": "Se o desempenho é ruim *até no treino*, trata-se de **subajuste** (underfitting). Superajuste (overfitting) ocorre quando o acerto é alto no treino, mas baixo em novos dados. Analogia: Se um aluno vai mal no simulado que ele acabou de estudar (treino), ele não 'decorou demais' (superajuste), ele simplesmente não aprendeu (subajuste)."
  },
  {
    "enunciado": "Kubeflow é um serviço de nuvem autônomo para gerenciamento e processamento de grandes volumes de dados.",
    "correta": "E",
    "tema": "MLOps / Kubeflow",
    "justificativa": "Kubeflow não é um serviço de nuvem autônomo, mas um toolkit para orquestrar fluxos de trabalho de Machine Learning rodando sobre Kubernetes. Ele facilita a implantação, mas depende da infraestrutura do Kubernetes. Analogia: O Kubeflow é o maestro da orquestra, mas ele precisa dos músicos e do palco (Kubernetes/Cluster) para funcionar, ele não toca a música sozinho no vácuo."
  },
  {
    "enunciado": "Apache Spark é frequentemente usado para escalabilidade em ambientes de aprendizado de máquina.",
    "correta": "C",
    "tema": "Big Data / Spark",
    "justificativa": "O Apache Spark é projetado para processamento distribuído em cluster, permitindo treinar modelos e processar dados em escala muito maior do que uma única máquina suportaria. Analogia: Em vez de uma única pessoa tentando carregar 1000 tijolos, o Spark coordena 100 pessoas para carregarem 10 tijolos cada uma simultaneamente."
  },
  {
    "enunciado": "MLflow é uma ferramenta exclusiva para uma única tarefa, como treinamento ou implantação de modelos, proporcionando funcionalidades para experimentação, rastreamento de parâmetros e métricas, reprodução de modelos, empacotamento e implantação.",
    "correta": "E",
    "tema": "MLOps / MLflow",
    "justificativa": "A descrição contradiz a si mesma: o MLflow é uma plataforma para o *ciclo de vida completo* do ML (rastreamento, projetos, modelos, registro), não sendo 'exclusiva para uma única tarefa'. Analogia: Dizer que um canivete suíço é uma ferramenta exclusiva apenas para cortar, quando ele possui lâmina, chave de fenda e abridor de garrafas."
  },
  {
    "enunciado": "A gestão eficiente de recursos como CPU e memória não é uma consideração crítica em pipelines de aprendizado de máquina, pois os recursos podem ser alocados dinamicamente, conforme necessário.",
    "correta": "E",
    "tema": "Engenharia de Dados / Recursos",
    "justificativa": "Mesmo com alocação dinâmica (nuvem), a gestão ineficiente gera custos exorbitantes e gargalos de performance. A eficiência de recursos continua sendo crítica. Analogia: Só porque você tem um cartão de crédito com limite alto (recursos dinâmicos), não significa que gastar dinheiro sem controle (gestão ineficiente) deixou de ser um problema."
  },
  {
    "enunciado": "O aprendizado de máquina computacional tem como objetivo aplicar técnicas computacionais na tentativa de validar padrões em dados e ratificar padrões que podem ser observados explicitamente nos dados.",
    "correta": "E",
    "tema": "Objetivo do Machine Learning",
    "justificativa": "O principal valor do ML é descobrir padrões **implícitos** e complexos que não são facilmente observáveis explicitamente ou programáveis por regras simples. Analogia: Usar IA apenas para validar o que já está explícito é como usar um supercomputador para somar 1+1; o objetivo real é usá-lo para resolver equações que humanos não conseguem ver a olho nu."
  },
  {
    "enunciado": "Aprendizado de máquina e mineração de dados são termos idênticos em relação aos seus objetivos e funções, pois ambos lidam com algoritmos de inteligência artificial para padrões em grandes conjuntos de dados em busca de conhecimento.",
    "correta": "E",
    "tema": "ML vs Data Mining",
    "justificativa": "Embora haja interseção, **Data Mining** foca na extração de conhecimento e padrões de dados (descritivo), enquanto **Machine Learning** foca na construção de modelos que aprendem e predizem (preditivo/adaptativo). Analogia: Um arqueólogo (Data Mining) escava para entender o passado; um engenheiro (Machine Learning) usa o conhecimento do solo para construir estruturas que resistam ao futuro."
  },
  {
    "enunciado": "Aprendizado de máquina pode ser definido como a criação e o uso de modelos que são aprendidos a partir dos dados.",
    "correta": "C",
    "tema": "Definição de Machine Learning",
    "justificativa": "Definição concisa e correta. O núcleo do ML é o aprendizado de modelos baseados em dados, em vez de programação explícita. Analogia: Ensinar uma criança a reconhecer cores mostrando objetos coloridos (dados), em vez de explicar a física dos comprimentos de onda da luz."
  },
  {
    "enunciado": "No contexto do aprendizado de máquina, um algoritmo é definido como a especificação de uma relação probabilística existente entre variáveis diferentes.",
    "correta": "E",
    "tema": "Conceito de Algoritmo em ML",
    "justificativa": "Um algoritmo é o *procedimento* ou sequência de passos computacionais usados para aprender. A relação probabilística é o *resultado* ou o *modelo* que o algoritmo tenta estimar, não a definição do algoritmo em si. Analogia: Confundir a receita do bolo (algoritmo) com o sabor do bolo (relação/modelo)."
  },
  {
    "enunciado": "Em aprendizado de máquina, um modelo de bom desempenho com dados já treinados, mas que não lide muito bem com novos dados é denominado subajuste, ou seja, no subajuste se aprende com base no ruído dos dados.",
    "correta": "E",
    "tema": "Overfitting vs Underfitting",
    "justificativa": "A descrição corresponde ao **sobreajuste (overfitting)**: vai bem no treino, mal no teste e aprende ruído. **Subajuste (underfitting)** é quando o modelo é ruim até mesmo nos dados de treino. Analogia: Um terno apertado demais (overfitting) fica perfeito parado, mas rasga ao se mover. Um saco de batatas (underfitting) fica ruim em qualquer situação."
  },
  {
    "enunciado": "Ocorre sobreajuste quando o modelo não pode determinar uma relação significativa entre os dados de entrada e saída, ou seja, quando o modelo não é treinado pelo período apropriado em relação à quantidade de dados.",
    "correta": "E",
    "tema": "Overfitting vs Underfitting",
    "justificativa": "Isso descreve **subajuste (underfitting)**. O sobreajuste ocorre quando o modelo determina relações até demais (inclusive ruído), não quando falha em determinar relações significativas. Analogia: Dizer que um aluno estudou demais (sobreajuste) quando na verdade ele não entendeu nada da matéria (subajuste)."
  },
  {
    "enunciado": "Overfitting é um comportamento esperado e desejável de aprendizado de máquina, uma vez que descreve assertividade e acurácia altas quando o modelo de aprendizado de máquina fornece previsões precisas para novos dados com base nos dados de treinamento.",
    "correta": "E",
    "tema": "Overfitting",
    "justificativa": "Overfitting é indesejável, pois significa que o modelo *não* fornece previsões precisas para novos dados (baixa generalização), apesar de ir bem no treino. Analogia: Decorar as respostas da prova anterior não é desejável se o objetivo é aprender a matéria para a vida."
  },
  {
    "enunciado": "As tarefas de aprendizado de máquina podem ser divididas em três grandes grupos: classificação, agrupamento e associação, devendo o primeiro grupo possuir uma classe que se pretenda prever.",
    "correta": "C",
    "tema": "Tarefas de ML",
    "justificativa": "Classificação exige rótulos (classes) para prever (Supervisionado). Agrupamento e Associação geralmente são Não Supervisionados. Analogia: Para separar correspondências (Classificação), você precisa saber os destinos possíveis (classes). Para apenas juntar cartas parecidas (Agrupamento), você não precisa dos endereços."
  },
  {
    "enunciado": "No aprendizado de máquinas, o aprendizado supervisionado compreende um conjunto de dados de treinamento para ensinar modelos a mostrar a saída desejada.",
    "correta": "C",
    "tema": "Aprendizado Supervisionado",
    "justificativa": "A essência do supervisionado é ter o par (entrada, saída desejada) para guiar o aprendizado. Analogia: Aprender a tocar piano com um professor corrigindo cada nota errada (supervisão)."
  },
  {
    "enunciado": "A regressão é um tipo de aprendizado não supervisionado cujo objetivo é entender a relação entre variáveis dependentes.",
    "correta": "E",
    "tema": "Regressão",
    "justificativa": "Regressão é um tipo de aprendizado **supervisionado** (prevê um valor numérico alvo conhecido no treino). Analogia: Tentar prever o preço de uma casa (regressão) exige saber os preços históricos das casas (dados rotulados/supervisionados)."
  },
  {
    "enunciado": "Clustering é uma técnica de mineração de dados que agrupa dados não rotulados com base em suas semelhanças ou diferenças; os algoritmos de cluster podem ser categorizados em sobrepostos, hierárquicos ou probabilísticos.",
    "correta": "C",
    "tema": "Clustering",
    "justificativa": "Correto. Clustering lida com dados não rotulados e possui diversas abordagens (particional, hierárquica, baseada em densidade, etc.). Analogia: Organizar uma biblioteca de livros sem capa (sem rótulo) agrupando-os pelo tamanho, cor ou textura das páginas."
  },
  {
    "enunciado": "A radiômica é um método para extrair, de uma região de interesse traçada na imagem, um grande número de valores (denominados features), os quais quantificam diferentes características do objeto de análise, como tamanho, forma e textura de um tumor em uma imagem de ressonância magnética.",
    "correta": "C",
    "tema": "Radiômica / ML em Saúde",
    "justificativa": "Radiômica transforma imagens médicas em dados quantitativos mineráveis (features) para análise via ML. Analogia: É como transformar a foto de uma impressão digital em um código numérico único que o computador pode comparar."
  },
  {
    "enunciado": "Ocorre sobreajuste quando um modelo de dados é incapaz de capturar o relacionamento entre as variáveis de entrada e saída com precisão, o que gera uma alta taxa de erro tanto no conjunto de treinamento quanto nos dados não exibidos.",
    "correta": "E",
    "tema": "Underfitting",
    "justificativa": "A incapacidade de capturar a relação e o erro alto em ambos (treino e teste) define o **subajuste (underfitting)**. Analogia: Se o sapato não entra no pé na loja (treino) nem em casa (teste), ele é pequeno demais (subajuste), e não moldado excessivamente ao pé (sobreajuste)."
  },
  {
    "enunciado": "Considere um modelo contendo regras de associação onde: Regra 1 ([A]+[B]=>[C]), Regra 2 ([D]=>[E]), Regra 3 ([D]=>[A]). É correto afirmar que as regras 1 e 2 pertencem a um mesmo grupo de regras conectadas.",
    "correta": "C",
    "tema": "Encadeamento de Regras",
    "justificativa": "As regras estão conectadas pelos itens que compartilham. A Regra 2 usa D; a Regra 3 também usa D e produz A; a Regra 1 usa A. Portanto, existe um caminho de dependência ou conexão (D -> A -> C) ligando o contexto das regras 1 e 2. Analogia: Se João conhece Maria (Regra 2/3) e Maria conhece José (Regra 1), então João e José estão na mesma rede de conhecidos."
  },
{
    "enunciado": "A classe de algoritmos denominada classificação é utilizada no grupo de aprendizado não supervisionado; esse modelo aprende a executar uma tarefa a partir de dados não rotulados (sem um resultado conhecido), apenas com base em suas características e padrões semelhantes.",
    "correta": "E",
    "tema": "Classificação vs Agrupamento",
    "justificativa": "A classificação é uma tarefa de aprendizado **supervisionado** que exige dados rotulados (com resultados conhecidos) para treinar o modelo. O aprendizado não supervisionado com dados não rotulados refere-se geralmente ao agrupamento (clustering) [1]. Analogia: Classificação é como separar cartas olhando o endereço de destino (rótulo); se você separar apenas pela cor do envelope sem saber o destino, seria agrupamento (não supervisionado)."
  },
  {
    "enunciado": "Os algoritmos de regras de associação constroem regras com apenas uma única conclusão, ao contrário dos algoritmos de árvore de decisão, que tentam localizar muitas regras, cada uma delas com uma conclusão diferente.",
    "correta": "E",
    "tema": "Regras de Associação",
    "justificativa": "Regras de associação podem ter múltiplos itens tanto no antecedente quanto no consequente (ex: {Pão, Leite} -> {Manteiga, Queijo}), não se limitando a uma única conclusão isolada [2]. Analogia: Ao fazer compras, comprar 'tinta' pode implicar comprar 'pincel' e 'solvente' ao mesmo tempo, uma regra com múltiplas conclusões."
  },
  {
    "enunciado": "A regressão linear é o método mais utilizado de análise preditiva; nela, são usadas relações lineares entre uma variável dependente (destino) e uma ou mais variáveis independentes (preditores) para prever o futuro do destino.",
    "correta": "C",
    "tema": "Regressão Linear",
    "justificativa": "Definição correta. A regressão linear modela a relação entre variáveis de entrada e uma saída contínua assumindo uma linearidade [3]. Analogia: Estimar o preço de uma corrida de táxi baseando-se na distância percorrida: há uma relação linear direta onde mais quilômetros (variável independente) aumentam o preço (variável dependente)."
  },
  {
    "enunciado": "O algoritmo random forest atribui a mesma importância para todas as variáveis ao fazer as predições.",
    "correta": "E",
    "tema": "Random Forest (Feature Importance)",
    "justificativa": "O Random Forest calcula a importância das variáveis (feature importance) baseando-se no quanto cada uma contribui para reduzir a impureza (erro) nas árvores. Variáveis mais preditivas têm maior peso [4]. Analogia: Em um conselho de médicos (floresta), a opinião do cardiologista tem mais peso para problemas de coração do que a opinião do clínico geral; nem todos têm a mesma importância para a decisão final."
  },
  {
    "enunciado": "O tratamento de dados ausentes é prescindível, pois muitos algoritmos de aprendizado de máquina funcionam bem com dados incompletos.",
    "correta": "E",
    "tema": "Pré-processamento de Dados",
    "justificativa": "A maioria dos algoritmos clássicos (como regressão, SVM, redes neurais) não lida nativamente com valores nulos, exigindo imputação ou remoção. Ignorar dados ausentes (missing values) pode causar falhas ou modelos enviesados [5]. Analogia: Tentar resolver uma equação matemática onde alguns números foram apagados; você precisa estimar esses números (imputação) ou não conseguirá chegar ao resultado."
  },
  {
    "enunciado": "O algoritmo de otimização Adam utiliza a média móvel quadrática dos gradientes para normalizá-los para atualização dos pesos.",
    "correta": "C",
    "tema": "Otimização (Adam)",
    "justificativa": "O Adam (Adaptive Moment Estimation) combina ideias do RMSProp e Momentum, utilizando médias móveis dos gradientes e de seus quadrados para adaptar a taxa de aprendizado [6]. Analogia: Um caminhante descendo uma montanha (otimização) que ajusta o tamanho do passo não apenas pela inclinação atual, mas lembrando o quão íngreme o terreno foi nos passos anteriores."
  },
  {
    "enunciado": "A máquina de vetores de suporte (SVM) não é considerada uma técnica de aprendizagem profunda (deep learning).",
    "correta": "C",
    "tema": "SVM vs Deep Learning",
    "justificativa": "SVM é um algoritmo de aprendizado de máquina clássico (shallow learning), enquanto Deep Learning refere-se a redes neurais artificiais com múltiplas camadas ocultas (como CNNs, Transformers) [7]. Analogia: Uma bicicleta (SVM) é um meio de transporte eficiente, mas não é um avião a jato (Deep Learning), embora ambos levem você a algum lugar."
  },
  {
    "enunciado": "Técnicas de clustering são comuns em sistemas de recomendação para recomendar conteúdos aos usuários de forma individualizada.",
    "correta": "C",
    "tema": "Sistemas de Recomendação / Clustering",
    "justificativa": "O clustering agrupa usuários com gostos similares. Se um usuário do Grupo A gostou de um item, esse item pode ser recomendado para outros do mesmo grupo [8]. Analogia: Se você pertence ao grupo de 'fãs de ficção científica', o sistema recomendará o novo filme de alienígenas porque outras pessoas do seu grupo gostaram."
  },
  {
    "enunciado": "O agrupamento é um método de aprendizado não supervisionado que busca a similaridade entre os dados e, uma vez identificada tal similaridade, organiza os itens em clusters específicos.",
    "correta": "C",
    "tema": "Agrupamento (Clustering)",
    "justificativa": "Definição precisa de clustering: encontrar estrutura intrínseca e grupos em dados não rotulados baseando-se em similaridade [9]. Analogia: Arrumar uma estante de livros misturados separando-os por cor da capa, sem ler os títulos ou gêneros."
  },
  {
    "enunciado": "O aprendizado por transferência transdutiva ocorre quando os domínios de origem e alvo são os mesmos, mas as tarefas que o modelo deve concluir são diferentes.",
    "correta": "E",
    "tema": "Transfer Learning",
    "justificativa": "No aprendizado por transferência transdutiva, a *tarefa* de origem e alvo é a mesma, mas os *domínios* são diferentes (geralmente sem rótulos no alvo). Quando as tarefas são diferentes, trata-se geralmente de aprendizado por transferência indutiva [10]. Analogia: Usar o conhecimento de dirigir um carro no Brasil para dirigir nos EUA (mesma tarefa, domínio diferente) versus usar o conhecimento de dirigir carro para pilotar um barco (tarefas diferentes)."
  },
  {
    "enunciado": "No processo de classificação do aprendizado de máquina, a etapa que inicia o processo é conhecida como treinamento.",
    "correta": "C",
    "tema": "Pipeline de ML",
    "justificativa": "Antes de classificar novos dados, o modelo precisa aprender os padrões através da etapa de treinamento com dados históricos [11]. Analogia: Um atleta precisa treinar antes de competir na olimpíada (classificação)."
  },
  {
    "enunciado": "No aprendizado ativo (active learning), o algoritmo tem a capacidade de selecionar quais dados serão utilizados para o treinamento.",
    "correta": "C",
    "tema": "Aprendizado Ativo",
    "justificativa": "No Active Learning, o modelo consulta interativamente um oráculo (humano) para rotular novos pontos de dados que ele considera mais informativos ou incertos, otimizando o treinamento [12]. Analogia: Um aluno que, em vez de ler o livro todo, pergunta ao professor apenas sobre as partes que ele tem mais dúvida para aprender mais rápido."
  },
  {
    "enunciado": "Tamanho do nó, número de árvores e número de recursos amostrados são parâmetros de algoritmos random forest.",
    "correta": "C",
    "tema": "Hiperparâmetros Random Forest",
    "justificativa": "Esses são hiperparâmetros clássicos configuráveis no Random Forest para controlar a complexidade e evitar overfitting [13]. Analogia: Os botões de ajuste de um forno (tempo, temperatura) para garantir que o bolo (modelo) asse perfeitamente."
  },
  {
    "enunciado": "Naive Bayes é um algoritmo de classificação baseado na aprendizagem por reforço, em que um agente realiza uma ação e recebe uma recompensa.",
    "correta": "E",
    "tema": "Naive Bayes",
    "justificativa": "Naive Bayes é um classificador probabilístico baseado no Teorema de Bayes (Estatística), não em Aprendizado por Reforço (agentes e recompensas) [14]. Analogia: Confundir calcular a probabilidade de chuva (estatística) com treinar um cachorro com biscoitos (reforço)."
  },
  {
    "enunciado": "Random forest é um algoritmo de classificação que utiliza uma única árvore de decisão para a classificação dos dados.",
    "correta": "E",
    "tema": "Random Forest",
    "justificativa": "O nome 'Forest' (floresta) indica justamente o oposto: é um conjunto (ensemble) de *múltiplas* árvores de decisão, não uma única [15]. Analogia: Dizer que uma floresta é composta por uma única árvore."
  },
  {
    "enunciado": "Nas árvores de decisão e em random forest, são utilizadas técnicas estatísticas com o objetivo de se produzir uma predição de valores em função de uma ou mais variáveis independentes contínuas e(ou) binárias.",
    "correta": "E",
    "tema": "Árvores de Decisão (Conceito)",
    "justificativa": "A banca considerou incorreto, possivelmente devido à generalização como 'técnicas estatísticas' clássicas (como regressão paramétrica) ou à implicação de restrições sobre os tipos de variáveis. Árvores são métodos não-paramétricos de particionamento recursivo, diferindo da modelagem estatística linear tradicional [16]. Analogia: Árvores funcionam como um jogo de '20 perguntas' (sim/não), diferente de uma fórmula matemática contínua (estatística clássica)."
  },
  {
    "enunciado": "KNN é um algoritmo de aprendizado supervisionado não paramétrico que não pode ser utilizado em problemas de classificação, uma vez que seu objetivo é prever valores numéricos e não valores categóricos.",
    "correta": "E",
    "tema": "KNN (K-Nearest Neighbors)",
    "justificativa": "O KNN é amplamente utilizado tanto para classificação (voto majoritário dos vizinhos) quanto para regressão (média dos valores). A afirmação de que não serve para classificação é falsa [17]. Analogia: Você pode usar a opinião dos seus vizinhos para decidir em quem votar (classificação) ou para estimar o preço da sua casa (regressão)."
  },
  {
    "enunciado": "SVM é um algoritmo de aprendizado de máquina supervisionado que pode ser usado para desafios de classificação ou regressão.",
    "correta": "C",
    "tema": "SVM (Support Vector Machines)",
    "justificativa": "O SVM possui variantes para classificação (SVC) e para regressão (SVR), sendo versátil para ambos os problemas [18]. Analogia: Um canivete suíço que possui lâmina para cortar (classificar) e chave de fenda para ajustar (regredir)."
  },
  {
    "enunciado": "Uma das formas de se realizar um agrupamento é por meio de técnicas baseadas em hierarquia, em que se cria uma estrutura de árvore binária de acordo com a proximidade entre os indivíduos.",
    "correta": "C",
    "tema": "Agrupamento Hierárquico",
    "justificativa": "O agrupamento hierárquico constrói um dendrograma (árvore), unindo ou dividindo clusters sucessivamente baseando-se na distância [19]. Analogia: Uma árvore genealógica que mostra como indivíduos estão conectados a ancestrais comuns baseando-se na proximidade genética."
  },
  {
    "enunciado": "O SVM classifica os dados encontrando uma linha ou hiperplano ideal; essa linha de separação é encontrada entre duas classes distintas pela análise dos dois pontos, um de cada grupo, mais próximos da outra classe.",
    "correta": "C",
    "tema": "Hiperplano e Vetores de Suporte",
    "justificativa": "O SVM busca o hiperplano que maximiza a margem entre as classes, apoiando-se nos 'vetores de suporte', que são os pontos mais difíceis (próximos da fronteira) [20]. Analogia: Desenhar uma fronteira entre dois países passando exatamente no meio da 'terra de ninguém', o mais longe possível das casas de ambos os lados."
  },
  {
    "enunciado": "Na regressão linear múltipla, a previsão do modelo é um valor entre 0 e 1, tal que 0 indica um evento improvável de acontecer e 1 indica a probabilidade máxima de que esse evento aconteça.",
    "correta": "E",
    "tema": "Regressão Linear vs Logística",
    "justificativa": "A regressão linear prevê valores contínuos (que podem ir de -infinito a +infinito). A descrição de probabilidade entre 0 e 1 refere-se à **Regressão Logística** [20]. Analogia: Um termômetro (regressão linear) pode marcar qualquer temperatura; um medidor de chance de chuva (regressão logística) só vai de 0% a 100%."
  },
  {
    "enunciado": "A regressão linear do aprendizado de máquina busca estabelecer uma relação entre as variáveis de entrada de um algoritmo.",
    "correta": "E",
    "tema": "Objetivo da Regressão Linear",
    "justificativa": "A regressão busca estabelecer a relação entre as variáveis de entrada (independentes) e a **variável de saída** (dependente/alvo), e não apenas entre as entradas (o que seria análise de correlação ou multicolinearidade) [21]. Analogia: Estudar como a quantidade de farinha e açúcar (entradas) afeta o tamanho do bolo (saída), e não como a farinha afeta o açúcar."
  },
  {
    "enunciado": "Quando algoritmos de aprendizado de máquina são usados para analisar e agrupar conjuntos de dados não rotulados, descobrindo padrões ocultos sem intervenção humana, usa-se a forma de aprendizado não supervisionado.",
    "correta": "C",
    "tema": "Aprendizado Não Supervisionado",
    "justificativa": "A ausência de rótulos e a busca autônoma por padrões definem o aprendizado não supervisionado [22]. Analogia: Um explorador em um planeta desconhecido categorizando plantas novas por aparência, sem ter um guia botânico prévio."
  },
  {
    "enunciado": "A matriz de confusão permite avaliar o desempenho de um modelo de classificação a partir da frequência de erros e acertos.",
    "correta": "C",
    "tema": "Avaliação de Modelos",
    "justificativa": "A matriz resume Verdadeiros Positivos, Verdadeiros Negativos, Falsos Positivos e Falsos Negativos, sendo base para métricas de desempenho [23]. Analogia: O placar detalhado de um jogo que não mostra só quem ganhou, mas quantos gols, faltas e cartões cada time teve."
  },
  {
    "enunciado": "A regressão logística utiliza variáveis independentes categóricas para prever uma variável lógica ou booliana.",
    "correta": "E",
    "tema": "Regressão Logística",
    "justificativa": "A regressão logística pode utilizar variáveis independentes tanto **categóricas quanto contínuas** (numéricas) para prever o alvo binário. A restrição a apenas variáveis categóricas torna o item errado [24]. Analogia: Para prever se alguém vai comprar um carro (booleano), você pode usar o sexo (categórico) e também o salário (contínuo)."
  },
 {
    "enunciado": "Em aprendizado de máquina, as características de entrada e saída são definidas, respectivamente, como atributos previsores e atributos alvo ou meta.",
    "correta": "C",
    "tema": "Conceitos de ML",
    "justificativa": "No aprendizado supervisionado, as variáveis independentes (input) são usadas para prever a variável dependente (output/target) [1]. Analogia: Ao fazer um bolo, os ingredientes (atributos previsores) determinam o sabor final (atributo alvo). Se você sabe os ingredientes, pode prever o sabor."
  },
  {
    "enunciado": "As técnicas de agrupamento têm por objetivo fazer a previsão de um atributo alvo a partir do agrupamento de dados que compartilhem padrões semelhantes.",
    "correta": "E",
    "tema": "Agrupamento (Clustering)",
    "justificativa": "Agrupamento é uma técnica não supervisionada, ou seja, não há atributo alvo (target) para ser previsto. O objetivo é encontrar estrutura intrínseca nos dados, não prever um valor futuro [2]. Analogia: Organizar uma biblioteca de livros sem capas (sem rótulos/alvo) separando-os apenas por tamanho e textura, sem tentar adivinhar o título de cada um."
  },
  {
    "enunciado": "A aplicação de inteligência artificial por meio da técnica de aprendizado de máquina para modernizar uma secretaria de finanças exige necessariamente a substituição de todos os computadores pessoais por outros com sistema operacional mais moderno baseado em linguagem natural.",
    "correta": "E",
    "tema": "Implementação de IA",
    "justificativa": "A implementação de IA/ML é feita via software e aplicações, não exigindo a substituição de hardware por sistemas operacionais hipotéticos baseados puramente em linguagem natural [3]. Analogia: Para instalar um novo aplicativo de navegação (IA) no seu celular, você não precisa trocar o aparelho inteiro por um modelo futurista que só obedece à voz."
  },
  {
    "enunciado": "Nos algoritmos de aprendizagem de máquina não supervisionados, os dados de treinamento são fornecidos sem rótulos e, nesse caso, o algoritmo deverá agrupar os dados de treinamento pelas similaridades de seus atributos.",
    "correta": "C",
    "tema": "Aprendizado Não Supervisionado",
    "justificativa": "Definição correta. Sem o gabarito (rótulos), o algoritmo busca padrões de similaridade para criar grupos [4]. Analogia: Uma criança separando peças de LEGO por cor e formato sem saber o nome das peças ou o que elas devem formar."
  },
  {
    "enunciado": "Um sistema de aprendizado não supervisionado, dotado de um conjunto de dados de treinamento que foram classificados manualmente, tenta aprender, a partir desses dados, uma forma de classificá-los.",
    "correta": "E",
    "tema": "Aprendizado Não Supervisionado",
    "justificativa": "Se os dados foram classificados manualmente (possuem rótulos), trata-se de aprendizado supervisionado, não não-supervisionado [5]. Analogia: Tentar aprender um idioma sozinho ouvindo o rádio (não supervisionado) é diferente de ter um professor corrigindo sua pronúncia (supervisionado/classificado)."
  },
  {
    "enunciado": "A regra de associação é uma técnica que busca relações de co-ocorrência entre objetos de uma base de dados.",
    "correta": "C",
    "tema": "Regras de Associação",
    "justificativa": "Técnicas como o algoritmo Apriori buscam itens que frequentemente aparecem juntos em transações [6]. Analogia: Descobrir que clientes que compram pão quase sempre compram manteiga na mesma visita ao mercado."
  },
  {
    "enunciado": "A compressão de atributos é uma técnica de redução de dimensionalidade na qual atributos irrelevantes ou redundantes são identificados e desconsiderados.",
    "correta": "E",
    "tema": "Redução de Dimensionalidade",
    "justificativa": "A descrição refere-se à *seleção* de atributos (descartar os irrelevantes). A *compressão* (ou extração) de atributos, como PCA, transforma os atributos originais em um novo conjunto menor, combinando informações, e não apenas descartando colunas [7]. Analogia: Jogar fora roupas que você não usa (seleção) versus dobrar as roupas a vácuo para caberem numa mala menor (compressão)."
  },
  {
    "enunciado": "O PCA é um procedimento estatístico que converte um conjunto de objetos com atributos possivelmente correlacionados em um conjunto de objetos com atributos linearmente descorrelacionados.",
    "correta": "C",
    "tema": "PCA (Análise de Componentes Principais)",
    "justificativa": "O PCA busca eixos ortogonais (componentes principais) onde a variância é maximizada e a correlação é removida [8]. Analogia: Tirar uma foto de um objeto 3D escolhendo o ângulo que mostre mais detalhes e evite que uma parte do objeto esconda a outra (descorrelação)."
  },
  {
    "enunciado": "O algoritmo k-means seleciona objetos reais de uma base de dados como centroide do grupo para realizar o agrupamento de objetos semelhantes.",
    "correta": "E",
    "tema": "K-means",
    "justificativa": "No K-means padrão, os centroides são as médias aritméticas dos pontos do cluster e geralmente são pontos virtuais no espaço, não correspondendo necessariamente a um objeto real da base (diferente do K-medoids) [9]. Analogia: A 'família média' tem 2,5 filhos, mas nenhuma família real existe com exatamente meia criança."
  },
  {
    "enunciado": "As técnicas de regressão utilizam um conjunto finito de hipóteses para, a partir dos atributos previsores, determinar a categoria de um objeto do conjunto de dados analisado.",
    "correta": "E",
    "tema": "Regressão vs Classificação",
    "justificativa": "Regressão prevê valores numéricos contínuos. Determinar a *categoria* (classe) de um objeto é tarefa de algoritmos de Classificação [10]. Analogia: Usar uma régua (regressão) para medir a temperatura versus usar uma peneira (classificação) para separar pedras grandes de pequenas."
  },
  {
    "enunciado": "Os algoritmos SVM (support vector machines) realizam apenas tarefas de regressão.",
    "correta": "E",
    "tema": "SVM (Support Vector Machines)",
    "justificativa": "SVMs são versáteis e podem ser usados tanto para classificação (SVC) quanto para regressão (SVR) [11]. Analogia: Um canivete que serve tanto para cortar (classificar) quanto para parafusar (regredir)."
  },
  {
    "enunciado": "A técnica de agrupamento é um tipo de aprendizado não supervisionado em que o algoritmo identifica padrões em um conjunto de dados de entrada sem ter recebido qualquer feedback prévio.",
    "correta": "C",
    "tema": "Agrupamento (Clustering)",
    "justificativa": "Agrupamento organiza dados sem rótulos (feedback prévio de qual é a resposta certa) [12]. Analogia: Um explorador organizando espécies de plantas desconhecidas em grupos visuais sem ter um livro de biologia para consultar."
  },
  {
    "enunciado": "O aprendizado por reforço é um tipo de aprendizagem de máquina que tem por objetivo prever o resultado de um atributo alvo exclusivamente por meio de reforço no treinamento do modelo.",
    "correta": "E",
    "tema": "Aprendizado por Reforço",
    "justificativa": "O objetivo do aprendizado por reforço é aprender uma *política de ações* para maximizar uma recompensa cumulativa, não simplesmente prever um atributo alvo estático como na supervisão [12, 13]. Analogia: Treinar um cachorro para buscar o jornal (sequência de ações para ganhar biscoito) é diferente de ensiná-lo a latir quando vê um gato (previsão simples baseada em entrada)."
  },
  {
    "enunciado": "Os métodos de aprendizado supervisionado são capazes de identificar padrões em um conjunto de dados sem a necessidade de receberem dados de treinamento rotulados.",
    "correta": "E",
    "tema": "Aprendizado Supervisionado",
    "justificativa": "A definição de supervisionado exige a presença de rótulos (labels) para guiar o aprendizado [13]. Analogia: É impossível corrigir uma prova (supervisão) se você não tiver o gabarito com as respostas certas (rótulos)."
  },
  {
    "enunciado": "Em um gráfico de erro de predição versus complexidade do modelo, a região entre as curvas de erro de treinamento e validação indica a região de erro de generalização.",
    "correta": "C",
    "tema": "Overfitting/Generalização",
    "justificativa": "A diferença (gap) entre o erro no treino (que cai com a complexidade) e o erro na validação (que sobe com o overfitting) representa a falha do modelo em generalizar [14, 15]. Analogia: A diferença entre o quanto um aluno diz que sabe (nota alta no treino em casa) e o quanto ele realmente tira na prova (nota na validação)."
  },
  {
    "enunciado": "O ensemble denominado bagging tem como foco principal a redução do viés e não da variância, treinando-se os modelos em sequência.",
    "correta": "E",
    "tema": "Ensembles (Bagging vs Boosting)",
    "justificativa": "Bagging (Bootstrap Aggregating) foca na redução da **variância** (treino paralelo). Boosting foca na redução do viés (treino sequencial) [15, 16]. Analogia: Bagging é como pedir a opinião de 10 amigos independentes para ter uma média segura (reduz variância); Boosting é como um amigo corrigindo o erro do outro em sequência para chegar à verdade exata (reduz viés)."
  },
  {
    "enunciado": "A otimização bayesiana de hiperparâmetros utiliza o conceito de probabilidade e resultados anteriores para encontrar o melhor valor de entrada, caracterizando um processo iterativo.",
    "correta": "C",
    "tema": "Otimização de Hiperparâmetros",
    "justificativa": "A otimização bayesiana constrói um modelo probabilístico da função objetivo e o usa para selecionar o hiperparâmetro mais promissor para testar a seguir [16, 17]. Analogia: Jogar batalha naval não atirando aleatoriamente, mas calculando onde é mais provável haver um navio com base nos tiros anteriores."
  },
  {
    "enunciado": "Mask RCNN é um método para segmentação de objetos que se baseia em detecção, enquanto o método SSAP se baseia em pixels.",
    "correta": "C",
    "tema": "Visão Computacional (Segmentação)",
    "justificativa": "Mask R-CNN estende detecção de objetos (Faster R-CNN) adicionando uma máscara. Métodos como SSAP são 'pixel-based' (bottom-up) [18]. Analogia: Mask RCNN desenha uma caixa em volta do gato e depois pinta o gato; SSAP pinta cada pixel da imagem decidindo se é 'gato' ou 'fundo'."
  },
  {
    "enunciado": "Stop-words constituem um conjunto de palavras que proporcionam pouca informação para o significado de uma frase.",
    "correta": "C",
    "tema": "NLP (Processamento de Linguagem Natural)",
    "justificativa": "Stop-words são palavras comuns (como 'o', 'de', 'para') que frequentemende são removidas por não carregarem o tema central do texto [19]. Analogia: Em um telegrama, você remove as preposições e artigos para economizar, pois a mensagem principal ('CHEGO AMANHÃ') é entendida sem elas."
  },
  {
    "enunciado": "O CBOW (Continuous Bag of Words) é um modelo de aprendizado de máquina desenhado para prever contexto com base em determinada palavra.",
    "correta": "E",
    "tema": "Word Embeddings (Word2Vec)",
    "justificativa": "O CBOW faz o oposto: prevê a **palavra** alvo com base no **contexto** (palavras vizinhas). Quem prevê o contexto com base na palavra é o Skip-gram [20]. Analogia: CBOW é como um jogo de completar a frase: 'O gato subiu no ___' (contexto -> palavra). Skip-gram é: Dado 'telhado', quais palavras costumam aparecer perto? (palavra -> contexto)."
  },
  {
    "enunciado": "Se a palavra 'amor' ocorre em todos os documentos de uma coleção, seu valor TF-IDF será alto devido à sua alta frequência.",
    "correta": "E",
    "tema": "TF-IDF",
    "justificativa": "Se a palavra aparece em *todos* os documentos, o termo IDF (Inverse Document Frequency) será zero (log(1)=0). Logo, o TF-IDF será zero, indicando que a palavra não é discriminante [21]. Analogia: Se todo mundo na sala está vestindo camisa azul, usar 'camisa azul' para identificar uma pessoa específica é inútil."
  },
  {
    "enunciado": "No método de imputação K-NN, a escolha da função de distância pode influenciar significativamente nos resultados da imputação de valores faltantes.",
    "correta": "C",
    "tema": "Imputação de Dados",
    "justificativa": "Como o KNN preenche valores baseando-se nos vizinhos 'mais próximos', a forma como se mede essa proximidade (Euclidiana, Manhattan, etc.) altera quem são os vizinhos e, consequentemente, o valor imputado [22, 23]. Analogia: Se você decidir que seu vizinho mais próximo é quem mora ao lado (distância física) ou quem tem gostos parecidos (distância de similaridade), a recomendação de filme que você receberá será diferente."
  },
  {
    "enunciado": "O algoritmo ZeroR é um classificador rudimentar que cria um modelo baseado simplesmente na moda da classe, classificando todas as instâncias de acordo com a classe dominante.",
    "correta": "C",
    "tema": "Algoritmos Baseline (ZeroR)",
    "justificativa": "ZeroR (Zero Rules) não usa nenhum atributo previsor, apenas a estatística da classe alvo (maioria) [23]. Analogia: Se 60% dos dias chove, o ZeroR prevê 'chuva' para todos os dias do ano, sem olhar para o céu."
  },
  {
    "enunciado": "Machine learning é definido estritamente como um tipo de aprendizado que executa entradas por meio de uma arquitetura de rede neural de inspiração biológica.",
    "correta": "E",
    "tema": "Definição de Machine Learning",
    "justificativa": "Machine Learning é um campo amplo que inclui árvores de decisão, SVM, bayes, etc. A definição dada restringe-se a Redes Neurais/Deep Learning, o que é incorreto para o termo geral [24]. Analogia: Definir 'Veículo' apenas como 'máquina que voa com asas' excluiria carros e barcos. Redes neurais são apenas um tipo de ML."
  },
];