import { PROFILE_DATA } from "@/data/profile";

export interface LegalNavLink {
  href: string;
  label: string;
  shortLabel: string;
}

export interface LegalSection {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  listTitle?: string;
  list?: readonly string[];
  subsections?: readonly {
    title: string;
    paragraphs?: readonly string[];
    list?: readonly string[];
  }[];
}

export interface LegalDocument {
  slug: "/privacidade" | "/exclusao-de-dados" | "/termos";
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  lastUpdated: string;
  sections: readonly LegalSection[];
}

export const EMFSYSTEM_ENTITY = {
  brand: "EMFSYSTEM",
  operatorName: PROFILE_DATA.name,
  contactEmail: PROFILE_DATA.socials.email ?? "emfeloan@gmail.com",
  domain: "me.emfsystems.com.br",
  lastUpdated: "14 de novembro de 2026",
} as const;

export const LEGAL_DOCUMENTS_NAV: readonly LegalNavLink[] = [
  {
    href: "/privacidade",
    label: "Política de Privacidade",
    shortLabel: "Privacidade",
  },
  {
    href: "/exclusao-de-dados",
    label: "Exclusão de Dados",
    shortLabel: "Exclusão de Dados",
  },
  {
    href: "/termos",
    label: "Termos de Uso",
    shortLabel: "Termos de Uso",
  },
];

export const PRIVACY_DOCUMENT: LegalDocument = {
  slug: "/privacidade",
  title: "Política de Privacidade",
  metaTitle: "Política de Privacidade — EMFSYSTEM",
  metaDescription:
    "Política de Privacidade aplicável aos sites, aplicativos, APIs, assistentes virtuais e integrações operadas pelo EMFSYSTEM.",
  intro:
    "Este documento explica como o EMFSYSTEM coleta, utiliza, armazena, protege e compartilha dados pessoais em seus sites, aplicativos, APIs, automações e integrações com plataformas externas.",
  lastUpdated: EMFSYSTEM_ENTITY.lastUpdated,
  sections: [
    {
      id: "introducao",
      title: "1. Introdução",
      paragraphs: [
        "O EMFSYSTEM desenvolve e mantém soluções digitais próprias e integradas, incluindo aplicações web, APIs, automações, assistentes virtuais com inteligência artificial e ferramentas de apoio financeiro e operacional.",
        "Esta Política de Privacidade tem como objetivo apresentar, de forma clara e acessível, como os dados pessoais são tratados ao longo da utilização desses serviços, em alinhamento com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD) e com os requisitos de transparência das plataformas integradas.",
      ],
    },
    {
      id: "responsavel",
      title: "2. Responsável pelo tratamento",
      paragraphs: [
        `Os serviços vinculados ao EMFSYSTEM estão sob responsabilidade técnica e operacional de ${EMFSYSTEM_ENTITY.operatorName}.`,
        `Para qualquer solicitação, dúvida ou exercício de direitos relacionados à privacidade e à proteção de dados pessoais, o canal oficial de contato é o e-mail ${EMFSYSTEM_ENTITY.contactEmail}.`,
      ],
    },
    {
      id: "abrangencia",
      title: "3. Abrangência",
      paragraphs: [
        "Esta política se aplica de forma geral aos diferentes produtos, projetos e interfaces mantidos sob a identificação EMFSYSTEM, observando as características específicas de cada serviço efetivamente utilizado pelo usuário:",
      ],
      list: [
        "Aplicativos web e painéis administrativos;",
        "APIs, webhooks e rotinas de automação;",
        "Assistentes virtuais com processamento por inteligência artificial;",
        "Ferramentas de apoio e organização financeira;",
        "Integrações oficiais ou conectadas a plataformas de mensageria, como WhatsApp Business e Telegram.",
      ],
      subsections: [
        {
          title: "Diferenciação entre serviços",
          paragraphs: [
            "Nem todos os projetos do EMFSYSTEM coletam ou processam os mesmos tipos de informação. Cada aplicação trata apenas os dados necessários para o funcionamento das funcionalidades disponibilizadas naquele serviço específico.",
          ],
        },
      ],
    },
    {
      id: "dados-coletados",
      title: "4. Dados coletados",
      paragraphs: [
        "Conforme o serviço utilizado e as informações fornecidas diretamente pelo usuário ou recebidas via integrações autorizadas, podem ser tratados os seguintes grupos de dados:",
      ],
      subsections: [
        {
          title: "4.1. Dados de identificação e contato",
          paragraphs: [
            "Nome, endereço de e-mail, número de telefone, nome de usuário ou identificadores de conta fornecidos em cadastros, solicitações de atendimento ou conexões com canais de mensagem.",
          ],
        },
        {
          title: "4.2. Mensagens, documentos, imagens e arquivos",
          paragraphs: [
            "Conteúdos enviados voluntariamente pelo usuário para interação com assistentes virtuais, robôs de atendimento ou aplicações web — incluindo textos, áudios transcritos, comprovantes, faturas, planilhas, PDFs, fotografias e outros anexos submetidos para processamento.",
          ],
        },
        {
          title: "4.3. Informações financeiras fornecidas pelo usuário",
          paragraphs: [
            "Registros de receitas, despesas, categorias, descrições de lançamentos e valores inseridos ou enviados pelo próprio usuário em ferramentas e assistentes de organização financeira. Esses serviços não coletam credenciais bancárias para movimentação financeira direta, salvo quando expressamente informado em módulo específico.",
          ],
        },
        {
          title: "4.4. Registros técnicos e operacionais",
          paragraphs: [
            "Endereço IP, data e hora de acesso, identificadores de requisição, tipo de navegador ou dispositivo, logs de erro e eventos de integração necessários para segurança, diagnóstico de falhas e auditoria operacional.",
          ],
        },
      ],
    },
    {
      id: "finalidades",
      title: "5. Finalidades do tratamento",
      paragraphs: [
        "Os dados pessoais coletados são utilizados estritamente para viabilizar os serviços do EMFSYSTEM, incluindo:",
      ],
      list: [
        "Viabilizar o funcionamento regular de aplicações web, APIs e integrações solicitadas;",
        "Executar automações, fluxos de atendimento e respostas em canais como WhatsApp e Telegram;",
        "Interpretar mensagens, textos, áudios, imagens ou documentos enviados pelo usuário para executar a funcionalidade requisitada;",
        "Organizar registros e gerar resumos ou classificações em ferramentas de apoio financeiro;",
        "Prevenir fraudes, abusos, acessos indevidos e manter a segurança e a estabilidade dos sistemas;",
        "Cumprir obrigações legais, regulatórias ou atender determinações de autoridades competentes.",
      ],
    },
    {
      id: "bases-legais",
      title: "6. Bases legais",
      paragraphs: [
        "O tratamento de dados pessoais pelo EMFSYSTEM não se baseia exclusivamente no consentimento. A depender do contexto e da funcionalidade utilizada, o tratamento fundamenta-se nas hipóteses legais previstas na LGPD, tais como:",
      ],
      list: [
        "Execução de contrato ou de procedimentos preliminares relacionados a serviço solicitado pelo próprio titular;",
        "Cumprimento de obrigação legal ou regulatória aplicável ao controlador;",
        "Legítimo interesse do responsável ou de terceiros, quando cabível e respeitados os direitos e liberdades fundamentais do titular, especialmente em segurança, prevenção a fraudes e melhoria operacional;",
        "Exercício regular de direitos em processo judicial, administrativo ou arbitral;",
        "Consentimento do titular, quando exigido para finalidade específica que não se enquadre nas hipóteses anteriores.",
      ],
    },
    {
      id: "inteligencia-artificial",
      title: "7. Inteligência artificial",
      paragraphs: [
        "Determinados serviços e assistentes virtuais do EMFSYSTEM utilizam modelos de inteligência artificial fornecidos por provedores externos especializados para interpretar solicitações, transcrever conteúdos, extrair informações de documentos e gerar respostas.",
        "Para executar essas tarefas, o conteúdo necessário da interação (como mensagens, textos extraídos ou arquivos submetidos) pode ser transmitido via API para esses provedores externos de IA.",
        "O EMFSYSTEM procura limitar o envio ao estritamente necessário para responder à solicitação do usuário e recomenda que dados sensíveis ou desnecessários à operação não sejam enviados nos atendimentos automatizados.",
      ],
    },
    {
      id: "integracoes-externas",
      title: "8. Integrações externas",
      paragraphs: [
        "Quando o usuário interage com soluções do EMFSYSTEM por meio de plataformas terceiras — como WhatsApp Business (Meta), Telegram ou outros serviços efetivamente integrados —, os dados trafegam inicialmente pela infraestrutura dessas plataformas antes de chegarem aos sistemas do EMFSYSTEM.",
        "Esses provedores externos operam como serviços independentes e possuem suas próprias políticas de privacidade e termos de uso, sobre os quais o EMFSYSTEM não exerce controle direto.",
      ],
    },
    {
      id: "armazenamento-seguranca",
      title: "9. Armazenamento e segurança",
      paragraphs: [
        "Os dados são armazenados em servidores e serviços de infraestrutura em nuvem com controles de acesso restrito, comunicação criptografada em trânsito (HTTPS/TLS) sempre que suportada pelo canal e separação lógica compatível com a arquitetura de cada aplicação.",
        "O EMFSYSTEM adota boas práticas técnicas e administrativas para reduzir riscos de acesso não autorizado, perda, alteração ou divulgação indevida. Ainda assim, nenhum sistema conectado à internet é completamente imune a incidentes, não sendo possível garantir segurança absoluta.",
      ],
    },
    {
      id: "retencao",
      title: "10. Retenção de dados",
      paragraphs: [
        "Os dados pessoais são mantidos apenas pelo tempo necessário para cumprir as finalidades que motivaram sua coleta, observando os seguintes critérios:",
      ],
      list: [
        "Duração do uso ativo do serviço ou manutenção da conta pelo usuário;",
        "Necessidade técnica para funcionamento de históricos, automações ou registros solicitados;",
        "Prazos exigidos para cumprimento de obrigações legais, fiscais ou regulatórias aplicáveis;",
        "Preservação de registros para segurança, auditoria e eventual exercício regular de direitos dentro dos prazos prescricionais aplicáveis.",
      ],
    },
    {
      id: "compartilhamento",
      title: "11. Compartilhamento",
      paragraphs: [
        "O EMFSYSTEM não comercializa dados pessoais. Contudo, o compartilhamento pode ocorrer nas seguintes situações estritamente necessárias à operação:",
      ],
      list: [
        "Provedores de infraestrutura, hospedagem, banco de dados e armazenamento em nuvem;",
        "Provedores de modelos e APIs de inteligência artificial utilizados nos assistentes;",
        "Plataformas de mensageria e comunicação integradas, como WhatsApp Business e Telegram, para entrega e recebimento de mensagens;",
        "Autoridades públicas, judiciais ou administrativas, quando houver obrigação legal ou ordem válida.",
      ],
    },
    {
      id: "direitos-titulares",
      title: "12. Direitos dos titulares",
      paragraphs: [
        "Nos termos da LGPD, o titular dos dados pessoais pode solicitar, mediante confirmação de identidade e dentro dos limites técnicos e legais aplicáveis:",
      ],
      list: [
        "Confirmação da existência de tratamento de dados pessoais;",
        "Acesso aos dados tratados;",
        "Correção de dados incompletos, inexatos ou desatualizados;",
        "Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a lei;",
        "Informações sobre entidades públicas ou privadas com as quais houve compartilhamento de dados;",
        "Revogação do consentimento, quando o tratamento depender dessa base legal;",
        "Eliminação de dados pessoais tratados com base no consentimento, observadas as hipóteses legais de conservação.",
      ],
    },
    {
      id: "exclusao-dados",
      title: "13. Exclusão de dados",
      paragraphs: [
        "O usuário pode solicitar a exclusão de seus dados pessoais vinculados aos serviços do EMFSYSTEM a qualquer momento. A análise da solicitação considera a verificação de identidade do solicitante e eventuais obrigações legais de retenção.",
        "As orientações completas sobre quem pode solicitar, quais dados podem ser removidos, tratamento de backups e como encaminhar o pedido estão detalhadas na página dedicada de Exclusão de Dados (/exclusao-de-dados).",
      ],
    },
    {
      id: "atualizacoes",
      title: "14. Atualizações desta política",
      paragraphs: [
        "Esta Política de Privacidade pode ser revisada periodicamente para refletir melhorias nos serviços, novas integrações ou adequações regulatórias. A versão vigente estará sempre publicada neste endereço com a respectiva data da última atualização.",
        `Última atualização registrada: ${EMFSYSTEM_ENTITY.lastUpdated}.`,
      ],
    },
    {
      id: "contato",
      title: "15. Contato",
      paragraphs: [
        `Em caso de dúvidas sobre esta Política de Privacidade ou para exercer seus direitos como titular de dados, entre em contato pelo e-mail ${EMFSYSTEM_ENTITY.contactEmail}.`,
      ],
    },
  ],
};

export const DATA_DELETION_DOCUMENT: LegalDocument = {
  slug: "/exclusao-de-dados",
  title: "Exclusão de Dados",
  metaTitle: "Exclusão de Dados — EMFSYSTEM",
  metaDescription:
    "Instruções claras sobre como solicitar a exclusão de dados pessoais tratados pelos aplicativos, assistentes, APIs e integrações do EMFSYSTEM.",
  intro:
    "Esta página explica de forma transparente quem pode solicitar a exclusão de dados nos serviços do EMFSYSTEM, como encaminhar o pedido, como a solicitação é validada e o que acontece com os registros e cópias de segurança.",
  lastUpdated: EMFSYSTEM_ENTITY.lastUpdated,
  sections: [
    {
      id: "quem-pode-solicitar",
      title: "1. Quem pode solicitar a exclusão",
      paragraphs: [
        "Qualquer titular de dados pessoais que utilize ou tenha interagido com aplicativos web, APIs, assistentes virtuais ou integrações operadas pelo EMFSYSTEM (incluindo interações via WhatsApp Business e Telegram) pode solicitar a exclusão de suas informações.",
        "Solicitações também podem ser feitas por representante legal devidamente identificado, mediante comprovação dessa condição.",
      ],
    },
    {
      id: "quais-dados",
      title: "2. Quais informações podem ser excluídas",
      paragraphs: [
        "Conforme o serviço específico utilizado, podem ser objeto de exclusão:",
      ],
      list: [
        "Dados de identificação e contato vinculados a uma conta ou atendimento (como nome, e-mail, telefone ou identificador de usuário);",
        "Histórico de mensagens e interações armazenadas nos sistemas do EMFSYSTEM;",
        "Documentos, comprovantes, imagens, áudios ou arquivos enviados pelo usuário durante o uso da plataforma ou de assistentes virtuais;",
        "Lançamentos e registros inseridos pelo usuário em aplicativos web ou ferramentas de apoio financeiro.",
      ],
      subsections: [
        {
          title: "Dados mantidos em plataformas terceiras",
          paragraphs: [
            "A exclusão realizada pelo EMFSYSTEM alcança os bancos de dados e armazenamentos sob controle direto do EMFSYSTEM. Mensagens e arquivos que permaneçam no aplicativo ou nos servidores próprios do WhatsApp, Telegram ou outros serviços externos permanecem regidos pelas ferramentas e políticas dessas respectivas plataformas.",
          ],
        },
      ],
    },
    {
      id: "como-enviar",
      title: "3. Como enviar uma solicitação",
      paragraphs: [
        `Atualmente, as solicitações de exclusão de dados são recebidas diretamente pelo canal oficial de contato: ${EMFSYSTEM_ENTITY.contactEmail}.`,
        "Para agilizar a localização dos seus registros, utilize no assunto do e-mail a referência \"Solicitação de Exclusão de Dados — EMFSYSTEM\" e informe:",
      ],
      list: [
        "Qual serviço, aplicativo, bot ou integração foi utilizado;",
        "Seu nome completo;",
        "O e-mail, número de telefone (com DDD) ou identificador de usuário utilizado no serviço;",
        "Se deseja excluir toda a conta/histórico vinculado ou apenas registros específicos.",
      ],
    },
    {
      id: "verificacao-identidade",
      title: "4. Verificação de identidade",
      paragraphs: [
        "Para proteger o titular contra pedidos indevidos ou solicitações feitas por terceiros sem autorização, o EMFSYSTEM realiza uma etapa de confirmação de identidade antes de executar qualquer remoção.",
        "Essa verificação é feita utilizando informações compatíveis com o canal de origem (por exemplo, envio do pedido a partir do mesmo e-mail cadastrado ou confirmação de dados básicos vinculados ao telefone/usuário informado). Caso os dados fornecidos não sejam suficientes para confirmar a titularidade, informações adicionais mínimas poderão ser solicitadas antes do prosseguimento.",
      ],
    },
    {
      id: "analise-e-resposta",
      title: "5. Análise da solicitação e comunicação do resultado",
      paragraphs: [
        "Após o recebimento do pedido e a confirmação da identidade, a equipe responsável identifica os registros existentes nos serviços indicados e avalia se há impedimentos legais ou técnicos para a remoção imediata de parte das informações.",
        "Concluída a análise e a execução das medidas aplicáveis, o solicitante recebe a resposta diretamente pelo mesmo endereço de e-mail utilizado no contato, informando:",
      ],
      list: [
        "Quais dados ou registros foram efetivamente excluídos ou anonimizados;",
        "Eventual impacto no funcionamento ou encerramento de acesso ao serviço utilizado;",
        "Quais informações precisaram ser mantidas temporariamente e o respectivo motivo legal ou técnico, quando aplicável.",
      ],
    },
    {
      id: "tratamento-documentos-mensagens",
      title: "6. Tratamento de documentos, mensagens e registros relacionados",
      paragraphs: [
        "Quando a exclusão é deferida, registros ativos em banco de dados, anexos armazenados (como imagens e documentos enviados para análise) e históricos de conversa mantidos na infraestrutura do EMFSYSTEM são removidos ou desvinculados de forma irreversível do perfil do usuário.",
        "Em integrações que envolvem chamadas a provedores externos de inteligência artificial, o EMFSYSTEM exclui os históricos armazenados em seus próprios sistemas, observando que o processamento já realizado em APIs externas segue as políticas de retenção e logs do respectivo provedor.",
      ],
    },
    {
      id: "dados-preservados",
      title: "7. Informações que podem precisar ser preservadas",
      paragraphs: [
        "Nem toda informação pode ser removida de forma integral ou imediata. Em conformidade com a LGPD, determinados dados podem precisar ser conservados mesmo após o pedido de exclusão, incluindo:",
      ],
      list: [
        "Registros necessários para o cumprimento de obrigações legais, fiscais ou regulatórias;",
        "Logs técnicos essenciais para segurança da informação, prevenção a fraudes, investigação de incidentes e auditoria de integridade;",
        "Dados necessários ao exercício regular de direitos em processos judiciais, administrativos ou arbitrais;",
        "Informações estatísticas ou técnicas devidamente anonimizadas, que não permitam identificar o titular.",
      ],
    },
    {
      id: "backups",
      title: "8. Backups e cópias de segurança",
      paragraphs: [
        "Os ambientes operados pelo EMFSYSTEM podem utilizar rotinas automáticas de backup para garantir continuidade operacional e recuperação contra falhas graves.",
        "Por razões técnicas de integridade, a exclusão não ocorre instantaneamente dentro de arquivos de backup já gerados e imutáveis. Contudo, os dados removidos do ambiente ativo não retornam à operação regular e são eliminados definitivamente dos backups conforme o ciclo natural de expiração e sobrescrita dessas cópias de segurança.",
      ],
    },
    {
      id: "prazo-atendimento",
      title: "9. Prazo de atendimento",
      paragraphs: [
        "O EMFSYSTEM analisa e responde às solicitações de exclusão de dados dentro de prazo razoável e em observância aos prazos legais aplicáveis previstos na LGPD, considerando o momento a partir da confirmação adequada da identidade do solicitante e do escopo do pedido.",
        "Não é prometida exclusão automática ou instantânea no ato do envio do e-mail, pois cada pedido passa por conferência humana e verificação técnica para garantir segurança ao próprio titular.",
      ],
    },
  ],
};

export const TERMS_DOCUMENT: LegalDocument = {
  slug: "/termos",
  title: "Termos de Uso",
  metaTitle: "Termos de Uso — EMFSYSTEM",
  metaDescription:
    "Condições gerais de utilização dos aplicativos web, APIs, automações, assistentes com IA e integrações operadas pelo EMFSYSTEM.",
  intro:
    "Estes Termos de Uso estabelecem as regras gerais aplicáveis ao acesso e à utilização dos aplicativos, APIs, automações, assistentes virtuais e integrações mantidos pelo EMFSYSTEM.",
  lastUpdated: EMFSYSTEM_ENTITY.lastUpdated,
  sections: [
    {
      id: "identificacao",
      title: "1. Apresentação e identificação",
      paragraphs: [
        `Os serviços identificados sob a marca EMFSYSTEM são desenvolvidos e mantidos por ${EMFSYSTEM_ENTITY.operatorName}, com canal de contato oficial em ${EMFSYSTEM_ENTITY.contactEmail}.`,
        "Estes Termos de Uso funcionam como base institucional para os diferentes produtos, APIs e integrações operados pelo EMFSYSTEM, podendo ser complementados por condições específicas quando determinado projeto exigir.",
      ],
    },
    {
      id: "aceitacao",
      title: "2. Aceitação e aplicação dos termos",
      paragraphs: [
        "Ao acessar, cadastrar-se ou utilizar qualquer aplicativo, API, assistente virtual ou integração vinculada ao EMFSYSTEM, o usuário declara ter lido, compreendido e concordado com estes Termos de Uso e com a Política de Privacidade correspondente.",
        "Caso não concorde com alguma das condições descritas, o usuário deve abster-se de utilizar os serviços.",
      ],
    },
    {
      id: "descricao-servicos",
      title: "3. Descrição geral dos serviços",
      paragraphs: [
        "O EMFSYSTEM disponibiliza soluções digitais que variam conforme o projeto ou ambiente contratado ou acessado, podendo abranger:",
      ],
      list: [
        "Aplicativos web e painéis de gestão operacional ou pessoal;",
        "APIs e rotinas automatizadas de integração entre sistemas;",
        "Assistentes virtuais com uso de inteligência artificial para atendimento, interpretação de texto/áudio/documentos e apoio à rotina do usuário;",
        "Ferramentas de organização e acompanhamento financeiro;",
        "Integrações conectadas a mensageiros como WhatsApp Business e Telegram.",
      ],
    },
    {
      id: "responsabilidades-usuario",
      title: "4. Requisitos e responsabilidades dos usuários",
      paragraphs: [
        "Para utilizar os serviços, o usuário compromete-se a:",
      ],
      list: [
        "Fornecer informações verdadeiras, atualizadas e completas quando solicitadas;",
        "Manter sob sigilo suas credenciais de acesso, tokens de API ou códigos de autenticação, sendo responsável pelas ações realizadas por meio de sua conta;",
        "Garantir que possui autorização legítima para enviar documentos, imagens, dados pessoais ou informações de terceiros submetidas aos sistemas ou assistentes;",
        "Utilizar dispositivos, conexões e versões de aplicativos compatíveis com os serviços integrados.",
      ],
    },
    {
      id: "uso-permitido",
      title: "5. Uso permitido e condutas proibidas",
      paragraphs: [
        "Os serviços devem ser utilizados exclusivamente para finalidades lícitas e compatíveis com a proposta de cada ferramenta. É expressamente proibido:",
      ],
      list: [
        "Utilizar os sistemas ou automações para envio de spam, mensagens não solicitadas em massa, fraudes, phishing ou violação às regras das plataformas conectadas;",
        "Tentar contornar mecanismos de autenticação, limites de uso, controles de acesso ou explorar vulnerabilidades técnicas;",
        "Realizar engenharia reversa, sobrecarga intencional (ataques de negação de serviço) ou raspagem automatizada não autorizada;",
        "Enviar conteúdos ilícitos, maliciosos ou que violem direitos de terceiros.",
      ],
    },
    {
      id: "integracoes-externas",
      title: "6. Funcionamento das integrações externas",
      paragraphs: [
        "Diversas funcionalidades do EMFSYSTEM dependem de serviços e APIs de terceiros, incluindo WhatsApp Business (Meta), Telegram, provedores de infraestrutura em nuvem e provedores de inteligência artificial.",
        "O funcionamento contínuo dessas integrações está sujeito à disponibilidade técnica, às políticas comerciais, às limitações de taxa e às regras de conformidade impostas por essas plataformas externas.",
      ],
    },
    {
      id: "inteligencia-artificial",
      title: "7. Uso de inteligência artificial e limitações das respostas",
      paragraphs: [
        "Quando um serviço do EMFSYSTEM empregar modelos de inteligência artificial, o usuário reconhece que respostas automatizadas, classificações, transcrições ou extrações de dados são geradas de forma probabilística.",
        "Por essa natureza, resultados produzidos por IA podem conter imprecisões, omissões ou interpretações incorretas, devendo ser tratados como apoio operacional, e nunca como aconselhamento jurídico, contábil, médico ou financeiro profissional definitivo.",
      ],
    },
    {
      id: "conferencia-financeira",
      title: "8. Conferência de informações financeiras e documentos",
      paragraphs: [
        "Nos projetos ou assistentes de organização financeira do EMFSYSTEM, a ferramenta atua exclusivamente como apoio na estruturação, categorização, registro e interpretação de informações fornecidas pelo próprio usuário.",
        "Esses assistentes financeiros não executam movimentações bancárias, transferências, pagamentos ou operações financeiras em nome do usuário, nem substituem a conferência direta de saldos, extratos, faturas, boletos, notas fiscais e demais documentos originais.",
        "O usuário permanece integralmente responsável por revisar e validar valores, datas, categorias e decisões tomadas a partir dos registros exibidos.",
      ],
    },
    {
      id: "disponibilidade",
      title: "9. Disponibilidade, manutenção e interrupções",
      paragraphs: [
        "O EMFSYSTEM empenha-se para manter seus sistemas estáveis e acessíveis, mas não garante operação ininterrupta ou livre de falhas.",
        "Os serviços podem passar por manutenções programadas, atualizações estruturais, ajustes de segurança ou sofrer indisponibilidades temporárias decorrentes de falhas em provedores de nuvem, operadoras de rede ou plataformas externas integradas.",
      ],
    },
    {
      id: "propriedade-intelectual",
      title: "10. Propriedade intelectual",
      paragraphs: [
        "O código-fonte proprietário, interfaces, fluxos, textos institucionais, marcas, identificações visuais e documentações associados ao EMFSYSTEM pertencem ao seu respectivo titular ou são utilizados mediante licença válida.",
        "O uso dos serviços não transfere ao usuário qualquer direito de propriedade intelectual sobre as aplicações, limitando-se à autorização de uso conforme a finalidade de cada serviço.",
        "Os dados, arquivos e conteúdos inseridos pelo próprio usuário permanecem sob sua titularidade.",
      ],
    },
    {
      id: "limitacao-responsabilidade",
      title: "11. Limitações de responsabilidade",
      paragraphs: [
        "Dentro dos limites permitidos pela legislação aplicável, o EMFSYSTEM não se responsabiliza por:",
      ],
      list: [
        "Decisões financeiras, comerciais ou operacionais tomadas pelo usuário sem a devida conferência dos documentos e dados originais;",
        "Indisponibilidades, bloqueios de conta ou alterações de regras promovidas por plataformas terceiras, como Meta/WhatsApp ou Telegram;",
        "Imprecisões pontuais em respostas ou extrações geradas por modelos de inteligência artificial;",
        "Danos decorrentes de mau uso, compartilhamento indevido de credenciais pelo usuário ou falhas em dispositivos e redes externas ao controle do EMFSYSTEM.",
      ],
    },
    {
      id: "suspensao-encerramento",
      title: "12. Suspensão e encerramento de acesso",
      paragraphs: [
        "O EMFSYSTEM poderá suspender ou encerrar o acesso de usuários ou integrações em caso de violação destes Termos de Uso, suspeita fundada de abuso ou fraude, risco à segurança da plataforma, descontinuação técnica de determinado serviço ou cumprimento de determinação legal.",
        "O usuário também pode encerrar o uso dos serviços a qualquer momento e solicitar a exclusão dos seus dados conforme descrito na página de Exclusão de Dados (/exclusao-de-dados).",
      ],
    },
    {
      id: "alteracoes-termos",
      title: "13. Alterações dos termos",
      paragraphs: [
        "Estes Termos de Uso podem ser atualizados periodicamente para refletir mudanças nos serviços, melhorias de segurança ou exigências legais e de plataformas integradas. A data da última atualização estará sempre indicada no topo e ao final do documento.",
      ],
    },
    {
      id: "legislacao-aplicavel",
      title: "14. Legislação aplicável",
      paragraphs: [
        "Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil, incluindo, no que couber, a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018) e o Marco Civil da Internet (Lei nº 12.965/2014).",
      ],
    },
    {
      id: "contato",
      title: "15. Contato",
      paragraphs: [
        `Dúvidas, solicitações ou comunicações relacionadas a estes Termos de Uso podem ser enviadas para ${EMFSYSTEM_ENTITY.contactEmail}.`,
      ],
    },
  ],
};
