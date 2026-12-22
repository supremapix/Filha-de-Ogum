// Hubs de busca (SEO/GEO/AIO) do amarracaoamorosacuritiba.shop — leva de 22/12/2026.
// Cada hub responde a uma intenção de busca com conteúdo próprio, sem promessa de resultado,
// prazo, depoimentos ou notas. Contatos e endereço iguais aos do restante do site.

export interface HubSection {
  id: string;
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface Hub {
  slug: string;
  keyword: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  h1Accent: string;
  summary: string;
  variations: string[];
  sections: HubSection[];
  faqs: [string, string][];
  related: string[];
  blog: string[];
}

export const HUBS: Hub[] = [
  {
    slug: 'traga-seu-amor-de-volta',
    keyword: 'traga seu amor de volta',
    navLabel: 'Traga seu amor de volta',
    title: 'Traga seu amor de volta em Curitiba: orientação espiritual sem promessas',
    description:
      'Procura "traga seu amor de volta" em Curitiba? Veja o que a consulta com Pai Laércio pode e não pode fazer, como agendar presencial no Jardim Social ou online e o que perguntar antes de pagar.',
    h1: 'Traga seu amor de volta',
    h1Accent: 'em Curitiba, com orientação e sem promessas',
    summary:
      '"Traga seu amor de volta" é uma das frases mais buscadas por quem passou por um término. No Espaço Pai Laércio, em Curitiba, a procura vira uma consulta espiritual com hora marcada, presencial no Jardim Social ou online, para conversar sobre o que aconteceu e o que você deseja. Nenhum trabalho espiritual garante que a outra pessoa volte, nem fixa prazo para isso.',
    variations: ['traga seu amor de volta', 'trazer amor de volta', 'traga a pessoa amada', 'amor de volta em Curitiba', 'trazer o amor de volta rápido', 'trago seu amor de volta'],
    sections: [
      {
        id: 'o-que-significa',
        heading: 'O que as pessoas querem dizer com "traga seu amor de volta"',
        paragraphs: [
          'A frase aparece em anúncios, cartazes e sites de atendimento espiritual há décadas. Para quem pesquisa, ela costuma resumir três desejos: entender por que a relação terminou, aliviar a saudade e saber se ainda existe espaço para uma reaproximação.',
          'Na consulta, esses desejos são tratados separadamente. Pai Laércio escuta a sua história e, conforme a condução do atendimento, pode usar búzios e cartas para organizar as perguntas. O foco é a sua vida afetiva e as suas escolhas, não o controle dos sentimentos de outra pessoa.',
        ],
      },
      {
        id: 'o-que-a-consulta-pode-fazer',
        heading: 'O que a consulta pode e o que não pode fazer',
        paragraphs: [
          'Uma consulta pode oferecer escuta, um olhar espiritual sobre o momento e um espaço para decidir com mais calma. Pode também explicar se existe algum trabalho espiritual indicado para o seu caso, quanto custa e como ele seria feito, para que você decida sem pressão.',
          'O que nenhuma consulta pode fazer é garantir que alguém volte, mudar a vontade de outra pessoa ou definir em quantos dias algo vai acontecer. Desconfie de quem promete "amor de volta em 24 horas", "resultado garantido" ou cobra valores crescentes dizendo que o trabalho "travou".',
        ],
        list: [
          'Pode: escutar, orientar, explicar opções e combinar valores com clareza.',
          'Não pode: prometer reconciliação, prazo ou mudança de sentimento alheio.',
          'Você decide: se quer seguir, esperar ou simplesmente conversar.',
        ],
      },
      {
        id: 'antes-de-insistir',
        heading: 'Antes de tentar uma reaproximação',
        paragraphs: [
          'Se a outra pessoa pediu distância, bloqueou o contato ou disse que não quer voltar, respeite o limite. Insistir por outros números, perfis ou amigos costuma afastar ainda mais e pode configurar perseguição. A orientação espiritual não substitui o respeito à decisão do outro.',
          'Quando houve violência, ameaças ou medo, a prioridade é a sua segurança, não reatar. Nesses casos, procure a rede de apoio, a Delegacia da Mulher ou o Ligue 180.',
        ],
      },
      {
        id: 'como-agendar',
        heading: 'Como agendar em Curitiba ou online',
        paragraphs: [
          'O atendimento presencial acontece no Centro Sagrado Coração de Jesus, na Rua Frei Orlando, 437, Jardim Social, Curitiba, sempre com hora marcada. Quem mora em outras cidades pode fazer a consulta online.',
          'Agende pelo WhatsApp (41) 98467-9910 ou pelo telefone (41) 3222-8276. No primeiro contato, diga que assunto quer conversar e peça o valor da consulta e o que ele inclui antes de confirmar.',
        ],
      },
    ],
    faqs: [
      ['Existe trabalho que traz o amor de volta com garantia?', 'Não. Práticas espirituais envolvem fé e crenças pessoais. Ninguém pode garantir que outra pessoa volte, mude de ideia ou passe a sentir algo.'],
      ['Em quantos dias o amor volta?', 'Não existe prazo que possa ser prometido. Uma reaproximação depende da vontade das duas pessoas. Desconfie de anúncios com prazos como 3 ou 7 dias.'],
      ['Posso fazer a consulta sem estar em Curitiba?', 'Sim. A consulta pode ser online. O atendimento presencial é no Jardim Social, em Curitiba, com hora marcada.'],
      ['Preciso enviar foto ou dados da outra pessoa?', 'Não para conversar sobre o seu momento. Evite enviar fotos íntimas, documentos, senhas ou conversas privadas de outra pessoa.'],
      ['Quanto custa?', 'O site não publica tabela de preços. Peça o valor da consulta pelo WhatsApp e, se for sugerido um trabalho espiritual, pergunte se é opcional e quanto custa antes de decidir.'],
    ],
    related: ['quero-meu-amor-de-volta', 'trazer-a-pessoa-amada-de-volta', 'feiticaria-do-amor', 'amarracao-amorosa-definitiva'],
    blog: ['trazer-amor-de-volta-o-que-a-orientacao-espiritual-pode-fazer', 'reconciliacao-amorosa-como-funciona-o-atendimento', 'sinais-de-reconciliacao-como-observar-com-calma'],
  },
  {
    slug: 'feiticaria-do-amor',
    keyword: 'feitiçaria do amor',
    navLabel: 'Feitiçaria do amor',
    title: 'Feitiçaria do amor e feitiço de amor: o que são e como decidir',
    description:
      'Entenda o que significam feitiçaria do amor, feitiço de amor e magia amorosa nas tradições espirituais, o que a consulta com Pai Laércio em Curitiba oferece e quais promessas evitar.',
    h1: 'Feitiçaria do amor',
    h1Accent: 'e feitiço de amor: o que são e o que esperar',
    summary:
      'Feitiçaria do amor e feitiço de amor são nomes populares para práticas espirituais e simbólicas ligadas à vida afetiva. Cada tradição usa as palavras de um jeito, e nenhuma delas permite controlar os sentimentos de outra pessoa. No Espaço Pai Laércio, em Curitiba, o primeiro passo é uma consulta para entender o seu momento antes de qualquer trabalho.',
    variations: ['feitiçaria do amor', 'feitiço de amor', 'feitiço para o amor voltar', 'feitiço para amarrar', 'bruxaria do amor', 'feitiço forte de amor'],
    sections: [
      {
        id: 'significado',
        heading: 'O que é feitiçaria do amor',
        paragraphs: [
          'No Brasil, "feitiçaria", "feitiço", "bruxaria" e "mandinga" são palavras usadas no dia a dia para falar de práticas espirituais com uma intenção. Quando a intenção envolve um relacionamento, as pessoas falam em feitiçaria do amor ou feitiço de amor.',
          'Muitas casas religiosas não usam esses termos e preferem falar em trabalho espiritual, oferenda ou pedido. A palavra muda, mas a dúvida de quem procura é a mesma: se existe algo que ajude no amor e quais são os limites.',
        ],
      },
      {
        id: 'feitico-x-simpatia',
        heading: 'Feitiço, simpatia e trabalho espiritual: qual a diferença',
        paragraphs: [
          'Simpatia costuma ser um ritual simples, feito pela própria pessoa, com ingredientes caseiros e uma oração. Feitiço e trabalho espiritual, nas casas que os realizam, normalmente são conduzidos por alguém com preparo religioso, dentro dos fundamentos daquela tradição.',
          'Em qualquer caso, nenhum desses caminhos tem eficácia comprovada para mudar a vontade de alguém. Eles pertencem ao campo da fé, e é assim que devem ser apresentados.',
        ],
        list: [
          'Simpatia: ritual caseiro, feito por você.',
          'Trabalho espiritual: conduzido por quem tem preparo na tradição.',
          'Consulta: conversa para entender o momento antes de decidir qualquer coisa.',
        ],
      },
      {
        id: 'sinais-de-alerta',
        heading: 'Sinais de alerta em anúncios de feitiço de amor',
        paragraphs: [
          'Como a busca vem quase sempre de quem está sofrendo, há muitos anúncios que exploram a urgência. Antes de pagar, observe se o atendimento explica com clareza o que faz, quanto custa e o que não pode prometer.',
        ],
        list: [
          'Promessa de resultado garantido ou "definitivo".',
          'Prazos curtos, como 24 horas, 3 dias ou 7 dias.',
          'Cobranças novas a cada etapa, com a justificativa de que "o trabalho travou".',
          'Pedidos de senhas, fotos íntimas ou dados bancários de outra pessoa.',
          'Pressão para decidir na hora, sem tempo para pensar.',
        ],
      },
      {
        id: 'consulta',
        heading: 'Como é a consulta com Pai Laércio',
        paragraphs: [
          'Pai Laércio atende no Centro Sagrado Coração de Jesus, na Rua Frei Orlando, 437, Jardim Social, em Curitiba, e também online. A conversa começa pela escuta e, conforme a condução do atendimento, pode incluir búzios e cartas.',
          'Se for indicado algum trabalho espiritual, peça a explicação, o valor e as condições antes de aceitar. Você pode sair da consulta sem contratar nada.',
        ],
      },
    ],
    faqs: [
      ['Feitiço de amor funciona?', 'Não há como comprovar. Feitiço e trabalho espiritual são práticas de fé e não garantem mudança nos sentimentos ou nas decisões de outra pessoa.'],
      ['Feitiçaria do amor faz mal?', 'Peça explicação de qualquer prática antes de concordar e não aceite nada que envolva prejudicar alguém ou violar a privacidade de outra pessoa. A orientação espiritual não substitui ajuda médica, psicológica ou jurídica.'],
      ['Posso fazer um feitiço de amor sozinho?', 'Simpatias caseiras existem em muitas tradições populares. Elas também não garantem resultado. Se tiver dúvida, converse antes com alguém de confiança ou com um atendimento espiritual sério.'],
      ['Onde fica o atendimento em Curitiba?', 'No Jardim Social, Rua Frei Orlando, 437, com hora marcada pelo WhatsApp (41) 98467-9910.'],
    ],
    related: ['magia-do-amor', 'macumba-para-o-amor', 'traga-seu-amor-de-volta', 'adocamento-amoroso'],
    blog: ['diferenca-entre-amarracao-amorosa-e-simpatia', 'alta-magia-o-que-e-e-como-funciona-o-atendimento', 'trabalho-para-o-amor-o-que-e-e-como-funciona'],
  },
  {
    slug: 'quero-meu-amor-de-volta',
    keyword: 'quero meu amor de volta',
    navLabel: 'Quero meu amor de volta',
    title: 'Quero meu amor de volta: o que fazer agora e quando buscar orientação',
    description:
      '"Quero meu amor de volta" ou "quero meu ex de volta"? Veja passos para o momento do término, quando uma consulta espiritual com Pai Laércio em Curitiba pode ajudar e os limites de qualquer promessa.',
    h1: 'Quero meu amor de volta',
    h1Accent: 'o que fazer agora e como buscar orientação',
    summary:
      'Quem digita "quero meu amor de volta" geralmente está no meio da dor de um término. Antes de qualquer decisão, vale cuidar de você, entender o que levou ao fim e respeitar o que a outra pessoa disse. Uma consulta espiritual com Pai Laércio, em Curitiba ou online, pode ser um espaço de escuta, mas não garante a volta de ninguém.',
    variations: ['quero meu amor de volta', 'quero meu ex de volta', 'quero minha ex de volta', 'como ter meu amor de volta', 'quero voltar com meu ex', 'meu amor me deixou'],
    sections: [
      {
        id: 'primeiros-dias',
        heading: 'Nos primeiros dias depois do término',
        paragraphs: [
          'A vontade de resolver tudo de uma vez é comum, mas decisões tomadas no pico da saudade costumam ser as mais arrependidas. Nos primeiros dias, tente manter o básico: dormir, comer, falar com alguém de confiança e evitar mensagens impulsivas de madrugada.',
          'Escrever o que você sente falta e o que não quer viver de novo ajuda a separar a saudade da relação real. Essa lista também é útil para levar a uma consulta, se você decidir procurar orientação.',
        ],
        list: [
          'Evite mensagens em sequência ou ligações repetidas.',
          'Não use perfis falsos, amigos ou parentes para vigiar a outra pessoa.',
          'Converse com alguém de confiança sobre como você está.',
        ],
      },
      {
        id: 'reconciliacao-possivel',
        heading: 'Quando uma reconciliação é possível',
        paragraphs: [
          'Reatar só faz sentido quando existe vontade dos dois lados e quando os motivos da separação podem ser conversados. Sinais concretos, como a iniciativa da outra pessoa em conversar com calma, valem mais do que visualizações ou curtidas.',
          'Se a outra pessoa pediu distância, bloqueou ou começou outra relação, respeitar esse limite é parte de cuidar de você. Insistir pode virar perseguição, que é crime no Brasil.',
        ],
      },
      {
        id: 'orientacao-espiritual',
        heading: 'Onde entra a orientação espiritual',
        paragraphs: [
          'Para quem tem fé, uma consulta pode ajudar a organizar sentimentos e perguntas. Com Pai Laércio, a conversa começa pela escuta e pode incluir búzios e cartas, conforme a condução do atendimento.',
          'A consulta não serve para obrigar ninguém a voltar e não tem prazo de resultado. Ela é um espaço para você pensar nos próximos passos com mais calma, seja tentando uma conversa honesta, seja seguindo em frente.',
        ],
      },
      {
        id: 'agendar',
        heading: 'Consulta presencial em Curitiba ou online',
        paragraphs: [
          'O atendimento presencial é no Jardim Social, Rua Frei Orlando, 437, Curitiba, com hora marcada. A consulta online atende quem está em outras cidades e estados.',
          'Fale pelo WhatsApp (41) 98467-9910 ou pelo telefone (41) 3222-8276, confirme o valor e o que está incluído antes de agendar.',
        ],
      },
    ],
    faqs: [
      ['Como fazer meu amor voltar?', 'Não existe método que garanta a volta de alguém. O que está ao seu alcance é cuidar de você, tentar uma conversa honesta se houver abertura e respeitar a resposta.'],
      ['Uma amarração faz meu ex voltar?', 'Nenhuma prática espiritual garante isso. Desconfie de quem promete a volta com prazo ou resultado garantido.'],
      ['Devo mandar mensagem para meu ex?', 'Se não houve pedido de distância e existe abertura, uma mensagem calma e única pode ser um caminho. Se houve bloqueio ou pedido de espaço, respeite.'],
      ['A consulta é sigilosa?', 'Pergunte pelo canal oficial como suas informações serão tratadas e compartilhe apenas o necessário para a conversa.'],
    ],
    related: ['traga-seu-amor-de-volta', 'trazer-a-pessoa-amada-de-volta', 'cartomante-do-amor-curitiba', 'amarracao-amorosa-definitiva'],
    blog: ['sinais-de-reconciliacao-como-observar-com-calma', 'reconciliacao-de-casais-como-funciona-a-consulta', 'amarracao-amorosa-urgente-o-que-considerar-antes'],
  },
  {
    slug: 'trazer-a-pessoa-amada-de-volta',
    keyword: 'trazer a pessoa amada de volta',
    navLabel: 'Trazer a pessoa amada',
    title: 'Trazer a pessoa amada de volta: limites, cuidados e consulta em Curitiba',
    description:
      'Procura como trazer a pessoa amada de volta? Entenda o que a orientação espiritual com Pai Laércio pode oferecer em Curitiba e online, os cuidados com a autonomia do outro e as perguntas antes de contratar.',
    h1: 'Trazer a pessoa amada de volta',
    h1Accent: 'limites, cuidados e consulta em Curitiba',
    summary:
      '"Trazer a pessoa amada de volta" é uma busca comum depois de uma separação. A consulta espiritual com Pai Laércio, presencial no Jardim Social em Curitiba ou online, pode ajudar você a refletir sobre a relação e sobre o que deseja. Nenhum trabalho espiritual consegue decidir pela outra pessoa ou garantir que ela volte.',
    variations: ['trazer a pessoa amada de volta', 'trazer a pessoa amada', 'trago a pessoa amada', 'trazer o ex de volta', 'pessoa amada de volta em 7 dias', 'trabalho para trazer a pessoa amada'],
    sections: [
      {
        id: 'autonomia',
        heading: 'A pessoa amada também tem escolhas',
        paragraphs: [
          'Toda reaproximação depende de duas vontades. Por isso, este site não promete "trazer" ninguém. O que a consulta oferece é um espaço para você entender o seu papel na história, o que sente e o que pode fazer de forma respeitosa.',
          'Quando a outra pessoa já deixou claro que não quer contato, a melhor forma de amar é respeitar. Isso inclui não usar terceiros, perfis falsos ou presentes insistentes para contornar o pedido.',
        ],
      },
      {
        id: 'promessas-de-prazo',
        heading: 'Por que desconfiar de "pessoa amada de volta em 7 dias"',
        paragraphs: [
          'Prazos curtos aparecem em muitos anúncios porque criam urgência. Na prática, ninguém consegue prever quando, ou se, alguém vai mudar de ideia.',
          'Quando o prazo passa, é comum surgir uma nova cobrança para "reforçar" ou "destravar" o trabalho. Se isso acontecer, pare e reavalie antes de pagar de novo.',
        ],
        list: [
          'Pergunte o que exatamente será feito e por quê.',
          'Peça o valor total por escrito antes de começar.',
          'Não aceite cobranças em sequência sem explicação clara.',
        ],
      },
      {
        id: 'como-funciona',
        heading: 'Como funciona a consulta com Pai Laércio',
        paragraphs: [
          'A consulta é com hora marcada. Você conta o que está vivendo, sem precisar enviar fotos, documentos ou conversas da outra pessoa. Conforme a condução do atendimento, búzios e cartas podem ajudar a organizar as perguntas.',
          'Se houver indicação de algum trabalho espiritual, ele é explicado e combinado antes, com valor e condições. Você decide se quer seguir.',
        ],
      },
      {
        id: 'onde',
        heading: 'Atendimento em Curitiba e online',
        paragraphs: [
          'Presencial no Centro Sagrado Coração de Jesus, Rua Frei Orlando, 437, Jardim Social, Curitiba. Online para quem está em outras cidades do Paraná, de Santa Catarina, do Rio Grande do Sul, de Goiás, do Distrito Federal ou de outros estados.',
          'Contato pelo WhatsApp (41) 98467-9910 ou telefone (41) 3222-8276.',
        ],
      },
    ],
    faqs: [
      ['É possível trazer a pessoa amada de volta?', 'A volta depende da vontade da outra pessoa. A consulta pode ajudar você a refletir e decidir, mas não garante reconciliação.'],
      ['Trazer a pessoa amada em 7 dias é real?', 'Não há prazo que possa ser prometido com honestidade. Desconfie de anúncios com dias contados.'],
      ['Preciso do nome completo e da data de nascimento da pessoa?', 'Não é necessário para conversar sobre o seu momento. Pergunte por que qualquer dado é pedido e evite enviar informações privadas de terceiros.'],
      ['Atende fora de Curitiba?', 'Sim, a consulta pode ser online. O presencial é no Jardim Social, em Curitiba.'],
    ],
    related: ['traga-seu-amor-de-volta', 'quero-meu-amor-de-volta', 'amarracao-amorosa-com-foto', 'adocamento-amoroso'],
    blog: ['trazer-amor-de-volta-o-que-a-orientacao-espiritual-pode-fazer', 'consequencias-da-amarracao-amorosa-o-que-considerar', 'quanto-custa-amarracao-amorosa-o-que-perguntar-antes'],
  },
  {
    slug: 'amarracao-amorosa-definitiva',
    keyword: 'amarração amorosa definitiva',
    navLabel: 'Amarração definitiva',
    title: 'Amarração amorosa definitiva: o que a palavra quer dizer de verdade',
    description:
      'O que significa "amarração amorosa definitiva", "forte" ou "permanente"? Entenda por que nenhuma prática garante amor para sempre e como é a consulta com Pai Laércio em Curitiba.',
    h1: 'Amarração amorosa definitiva',
    h1Accent: 'o que a palavra quer dizer de verdade',
    summary:
      '"Definitiva", "forte" e "permanente" são palavras usadas em anúncios de amarração amorosa para transmitir certeza. Elas não medem eficácia. Nenhuma prática espiritual garante que um relacionamento dure para sempre. No Espaço Pai Laércio, em Curitiba, a amarração amorosa é tratada como assunto de fé, conversado em consulta antes de qualquer decisão.',
    variations: ['amarração amorosa definitiva', 'amarração definitiva', 'amarração permanente', 'amarração amorosa forte', 'amarração eterna', 'amarração que não falha'],
    sections: [
      {
        id: 'definitiva',
        heading: 'Existe amarração amorosa definitiva?',
        paragraphs: [
          'Não no sentido de garantia. Relações mudam porque as pessoas mudam, e nenhuma prática espiritual tira de alguém a liberdade de escolher. Quando um anúncio diz "definitiva", está fazendo uma promessa que não pode ser cumprida com honestidade.',
          'Dentro das tradições que realizam a amarração, o que existe são fundamentos, pedidos e oferendas ligados à fé de quem procura. É assim que o tema deve ser apresentado: como crença, e não como contrato de resultado.',
        ],
      },
      {
        id: 'riscos',
        heading: 'O risco das promessas absolutas',
        paragraphs: [
          'Promessas absolutas costumam vir acompanhadas de cobranças altas e de novas taxas quando o resultado não aparece. Também podem prender a pessoa numa espera longa, sem que ela consiga seguir a vida.',
        ],
        list: [
          'Desconfie de "100% garantido", "não falha" ou "para sempre".',
          'Pergunte o que acontece se nada mudar e se haverá nova cobrança.',
          'Não comprometa dinheiro de contas essenciais.',
        ],
      },
      {
        id: 'como-decidir',
        heading: 'Como decidir com calma',
        paragraphs: [
          'Antes de qualquer trabalho, uma consulta ajuda a entender o que você realmente deseja: reatar, superar ou apenas ter clareza. Muitas pessoas descobrem na conversa que precisam de tempo, e não de um ritual.',
          'Com Pai Laércio, a consulta é com hora marcada, presencial no Jardim Social ou online. Se algum trabalho for indicado, ele é explicado, com valor e condições, para você decidir sem pressão.',
        ],
      },
      {
        id: 'contato',
        heading: 'Contato oficial',
        paragraphs: [
          'Centro Sagrado Coração de Jesus, Rua Frei Orlando, 437, Jardim Social, Curitiba. WhatsApp (41) 98467-9910 e telefone (41) 3222-8276. Use somente estes canais para evitar perfis falsos.',
        ],
      },
    ],
    faqs: [
      ['Amarração definitiva existe?', 'Nenhuma prática espiritual garante amor para sempre. "Definitiva" é uma palavra de anúncio, não uma medida de eficácia.'],
      ['Qual a diferença entre amarração forte e comum?', '"Forte" expressa expectativa de resultado rápido ou certo. Não existe medida de força comprovável. Peça explicação de qualquer prática antes de aceitar.'],
      ['Amarração pode ser desfeita?', 'Dentro da fé de cada tradição existem práticas para desfazer trabalhos. Converse sobre isso na consulta e desconfie de quem cobra para "desfazer" sem explicar.'],
      ['Como agendar?', 'Pelo WhatsApp (41) 98467-9910, com hora marcada, presencial em Curitiba ou online.'],
    ],
    related: ['traga-seu-amor-de-volta', 'feiticaria-do-amor', 'magia-do-amor', 'amarracao-amorosa-com-foto'],
    blog: ['amarracao-amorosa-forte-o-que-significa-e-o-que-considerar', 'amarracao-amorosa-funciona-mesmo-o-que-considerar', 'desfazer-trabalho-espiritual-como-saber'],
  },
  {
    slug: 'magia-do-amor',
    keyword: 'magia do amor',
    navLabel: 'Magia do amor',
    title: 'Magia do amor e magia amorosa: o que é e como é a consulta em Curitiba',
    description:
      'Entenda o que se chama de magia do amor, magia amorosa e alta magia, como esses termos aparecem nas tradições espirituais e como é a consulta com Pai Laércio em Curitiba ou online.',
    h1: 'Magia do amor',
    h1Accent: 'o que é e como é a consulta em Curitiba',
    summary:
      'Magia do amor é um nome amplo para rituais, pedidos e práticas espirituais com intenção afetiva. Os termos variam entre tradições, e nenhum deles representa garantia de resultado. Com Pai Laércio, em Curitiba, o assunto é conversado em consulta, com respeito à sua fé e à liberdade da outra pessoa.',
    variations: ['magia do amor', 'magia amorosa', 'magia de amor', 'alta magia do amor', 'magia para o amor voltar', 'magia branca para o amor'],
    sections: [
      {
        id: 'o-que-e',
        heading: 'O que se chama de magia do amor',
        paragraphs: [
          'O termo reúne práticas muito diferentes: velas e orações, banhos, oferendas, rituais de proteção do casal e trabalhos de amarração. Algumas pessoas falam em "magia branca" para práticas voltadas ao bem do próprio consulente, e em "alta magia" para rituais mais elaborados.',
          'Essas classificações não são universais. Cada casa tem seus fundamentos e nomes. O mais importante é entender o que será feito, com que intenção e com quais limites.',
        ],
      },
      {
        id: 'intencao',
        heading: 'Intenção e respeito à outra pessoa',
        paragraphs: [
          'Muitas tradições ensinam que pedidos voltados ao seu próprio caminho, como clareza, autoestima, proteção e abertura para novos encontros, são diferentes de pedidos que tentam dominar a vontade de alguém.',
          'Uma consulta séria ajuda a olhar para isso com honestidade. Você pode descobrir que o melhor pedido, naquele momento, é por você mesmo.',
        ],
        list: [
          'Pedidos por você: clareza, proteção, autoestima, novos caminhos.',
          'Pedidos pelo casal: harmonia e diálogo, quando os dois querem.',
          'Limite: nenhuma prática deve servir para controlar ou prejudicar alguém.',
        ],
      },
      {
        id: 'consulta',
        heading: 'Como é a consulta',
        paragraphs: [
          'Pai Laércio atende com hora marcada no Centro Sagrado Coração de Jesus, Rua Frei Orlando, 437, Jardim Social, Curitiba, e online. A consulta começa pela escuta e pode incluir búzios e cartas, conforme a condução.',
          'Qualquer trabalho indicado é explicado antes, com valor e condições, e você decide se quer seguir.',
        ],
      },
    ],
    faqs: [
      ['Magia do amor funciona?', 'É uma questão de fé. Não há como garantir mudança nos sentimentos ou nas decisões de outra pessoa.'],
      ['O que é alta magia?', 'É um nome usado por algumas casas para rituais mais elaborados. O significado varia entre tradições, e o nome não indica garantia de resultado.'],
      ['Magia branca e magia negra existem?', 'São classificações populares, usadas de formas diferentes por cada tradição. Pergunte sempre o que será feito e com qual intenção.'],
      ['Posso conversar online?', 'Sim. A consulta pode ser online, e o presencial é no Jardim Social, em Curitiba.'],
    ],
    related: ['feiticaria-do-amor', 'macumba-para-o-amor', 'adocamento-amoroso', 'amarracao-amorosa-definitiva'],
    blog: ['alta-magia-o-que-e-e-como-funciona-o-atendimento', 'trabalho-para-o-amor-o-que-e-e-como-funciona', 'limpeza-espiritual-em-curitiba-como-funciona-o-atendimento'],
  },
  {
    slug: 'macumba-para-o-amor',
    keyword: 'macumba para o amor',
    navLabel: 'Macumba para o amor',
    title: 'Macumba para o amor: o que a expressão significa e como decidir',
    description:
      'O que as pessoas querem dizer com "macumba para o amor" ou "trabalho de terreiro para o amor"? Entenda o termo com respeito às religiões de matriz africana e veja como é a consulta com Pai Laércio em Curitiba.',
    h1: 'Macumba para o amor',
    h1Accent: 'o que a expressão significa e como decidir',
    summary:
      '"Macumba para o amor" é uma expressão popular usada para falar de trabalhos espirituais voltados à vida afetiva. A palavra macumba tem uma história ligada às religiões de matriz africana e muitas vezes é usada de forma pejorativa. No Espaço Pai Laércio, em Curitiba, o tema é tratado com respeito, em consulta, sem promessa de resultado.',
    variations: ['macumba para o amor', 'macumba para amor voltar', 'trabalho de terreiro para o amor', 'macumba de amor', 'despacho para o amor', 'oferenda para o amor'],
    sections: [
      {
        id: 'palavra',
        heading: 'De onde vem a palavra macumba',
        paragraphs: [
          'Macumba é uma palavra de origem africana que, no Brasil, passou a designar de forma genérica cultos e práticas das religiões de matriz africana. Com o tempo, ganhou um uso pejorativo, associado a "feitiço para o mal", o que reforça o preconceito contra essas religiões.',
          'Por isso, muitas casas preferem falar em trabalho espiritual, oferenda ou ebó. Quem pesquisa "macumba para o amor" quase sempre quer saber se existe um trabalho que ajude no relacionamento.',
        ],
      },
      {
        id: 'trabalho-espiritual',
        heading: 'O que é um trabalho espiritual para o amor',
        paragraphs: [
          'Nas casas que o realizam, um trabalho espiritual para o amor segue fundamentos próprios, com pedidos, oferendas e rezas. Ele depende da fé de quem procura e da condução de quem tem preparo religioso.',
          'Nenhum trabalho espiritual pode prometer que alguém volte ou passe a amar. Quem promete isso com prazo ou garantia está vendendo certeza, não fé.',
        ],
      },
      {
        id: 'cuidados',
        heading: 'Cuidados antes de contratar',
        paragraphs: [
          'Peça explicações sobre o que será feito, quanto custa e o que acontece se nada mudar. Desconfie de trabalhos que exigem que você esconda tudo de todos ou que pedem pagamentos em sequência.',
        ],
        list: [
          'Confirme o valor total e o que está incluído antes de começar.',
          'Recuse pedidos de dados privados, fotos íntimas ou senhas de outra pessoa.',
          'Você pode sair da consulta sem contratar nenhum trabalho.',
        ],
      },
      {
        id: 'consulta',
        heading: 'Consulta com Pai Laércio em Curitiba',
        paragraphs: [
          'O atendimento é com hora marcada no Centro Sagrado Coração de Jesus, Rua Frei Orlando, 437, Jardim Social, Curitiba, ou online. Fale pelo WhatsApp (41) 98467-9910 ou telefone (41) 3222-8276.',
        ],
      },
    ],
    faqs: [
      ['Macumba para o amor funciona?', 'Trabalhos espirituais pertencem ao campo da fé. Ninguém pode garantir que eles mudem os sentimentos ou as escolhas de outra pessoa.'],
      ['Macumba é coisa ruim?', 'Não. O uso pejorativo da palavra vem do preconceito contra as religiões de matriz africana. Muitas casas preferem os termos trabalho espiritual, oferenda ou ebó.'],
      ['Preciso ir até o terreiro?', 'Não necessariamente. A consulta com Pai Laércio pode ser presencial em Curitiba ou online.'],
      ['Quanto custa um trabalho para o amor?', 'O site não publica tabela. Peça o valor da consulta e, se houver indicação de trabalho, o valor e as condições antes de decidir.'],
    ],
    related: ['feiticaria-do-amor', 'magia-do-amor', 'traga-seu-amor-de-volta', 'adocamento-amoroso'],
    blog: ['trabalho-para-o-amor-o-que-e-e-como-funciona', 'pai-de-santo-em-curitiba-como-escolher', 'mae-de-santo-em-curitiba-como-escolher'],
  },
  {
    slug: 'adocamento-amoroso',
    keyword: 'adoçamento amoroso',
    navLabel: 'Adoçamento amoroso',
    title: 'Adoçamento amoroso: o que é e quando faz sentido conversar sobre ele',
    description:
      'Entenda o que é adoçamento amoroso, como ele aparece nas tradições espirituais, a diferença para a amarração e como é a consulta com Pai Laércio em Curitiba ou online.',
    h1: 'Adoçamento amoroso',
    h1Accent: 'o que é e quando faz sentido conversar sobre ele',
    summary:
      'Adoçamento amoroso é o nome dado, em algumas tradições espirituais, a pedidos e oferendas com intenção de harmonia e carinho no relacionamento. É diferente da amarração, que busca unir duas pessoas. Em nenhum dos casos há garantia de resultado. Com Pai Laércio, em Curitiba, o assunto é conversado em consulta.',
    variations: ['adoçamento amoroso', 'adoçamento de casal', 'adoçar o relacionamento', 'adoçamento para o amor', 'pote de mel para o amor', 'adoçamento para reconciliação'],
    sections: [
      {
        id: 'o-que-e',
        heading: 'O que é adoçamento amoroso',
        paragraphs: [
          'Nas tradições populares, "adoçar" significa pedir que uma relação fique mais leve, com menos brigas e mais diálogo. É comum o uso simbólico de mel, açúcar, flores e velas, sempre dentro da fé de quem faz o pedido.',
          'Muita gente procura o adoçamento quando o relacionamento continua, mas está desgastado, e não quando já terminou.',
        ],
      },
      {
        id: 'diferenca',
        heading: 'Adoçamento, amarração e união de casais',
        paragraphs: [
          'Os nomes variam, mas de forma geral o adoçamento fala de harmonia, a união de casais fala de fortalecer um vínculo que os dois querem manter, e a amarração fala de aproximar duas pessoas.',
          'Em todos os casos, a vontade das duas pessoas importa. Se o problema é falta de diálogo, uma conversa honesta ou ajuda profissional de casal pode caminhar junto com a fé.',
        ],
        list: [
          'Adoçamento: pedido de leveza e harmonia.',
          'União de casais: fortalecer o vínculo quando os dois querem.',
          'Amarração: aproximação, sem garantia de resultado.',
        ],
      },
      {
        id: 'consulta',
        heading: 'Como conversar sobre isso com Pai Laércio',
        paragraphs: [
          'Na consulta, conte como está a relação e o que você deseja. Conforme a condução, búzios e cartas podem ajudar a organizar as perguntas. Se houver indicação de algum trabalho, ele é explicado, com valor e condições, antes de qualquer decisão.',
          'Atendimento com hora marcada na Rua Frei Orlando, 437, Jardim Social, Curitiba, ou online. WhatsApp (41) 98467-9910.',
        ],
      },
    ],
    faqs: [
      ['Adoçamento amoroso funciona?', 'É uma prática de fé. Não há como garantir mudança no comportamento ou nos sentimentos de outra pessoa.'],
      ['Adoçamento é o mesmo que amarração?', 'Não. Em geral, o adoçamento fala de harmonia e a amarração fala de aproximar duas pessoas. Os nomes e fundamentos variam entre tradições.'],
      ['Posso fazer adoçamento em casa?', 'Existem simpatias populares de adoçamento. Elas também não garantem resultado. Se tiver dúvidas, converse antes com alguém de confiança.'],
      ['Atende casais?', 'Pergunte pelo WhatsApp (41) 98467-9910 sobre a modalidade de consulta mais adequada.'],
    ],
    related: ['magia-do-amor', 'feiticaria-do-amor', 'traga-seu-amor-de-volta', 'cartomante-do-amor-curitiba'],
    blog: ['uniao-de-casais-orientacao-espiritual-para-o-relacionamento', 'uniao-de-casais-online-como-funciona', 'simpatia-para-trazer-amor-de-volta-cuidados'],
  },
  {
    slug: 'amarracao-amorosa-com-foto',
    keyword: 'amarração amorosa com foto',
    navLabel: 'Amarração com foto',
    title: 'Amarração amorosa com foto e nome: o que considerar antes de enviar',
    description:
      'Pediram foto, nome completo ou data de nascimento para uma amarração amorosa? Veja o que considerar sobre privacidade, os limites de qualquer trabalho e como é a consulta com Pai Laércio em Curitiba.',
    h1: 'Amarração amorosa com foto',
    h1Accent: 'o que considerar antes de enviar dados',
    summary:
      'Muitos anúncios pedem foto, nome completo e data de nascimento da outra pessoa para fazer uma amarração amorosa. Antes de enviar, pense na privacidade de quem não autorizou o uso desses dados. Na consulta com Pai Laércio, em Curitiba ou online, você pode falar do seu momento sem enviar fotos íntimas, documentos ou conversas de terceiros.',
    variations: ['amarração amorosa com foto', 'amarração com foto e nome', 'amarração com nome', 'amarração pela foto', 'amarração com data de nascimento', 'amarração com foto funciona'],
    sections: [
      {
        id: 'por-que-pedem',
        heading: 'Por que pedem foto e nome',
        paragraphs: [
          'Em algumas tradições, o nome e a imagem da pessoa são usados de forma simbólica nos pedidos. Em outros casos, o pedido de dados serve apenas para dar sensação de "trabalho personalizado" e justificar cobranças.',
          'Pergunte sempre por que um dado é necessário, quem terá acesso a ele e o que será feito depois.',
        ],
      },
      {
        id: 'privacidade',
        heading: 'Privacidade: o que nunca enviar',
        paragraphs: [
          'Dados de outra pessoa não são seus para compartilhar sem cuidado. Fotos íntimas, documentos, senhas e conversas privadas podem ser usados de forma indevida, inclusive para chantagem.',
        ],
        list: [
          'Nunca envie fotos íntimas, suas ou de outra pessoa.',
          'Não envie documentos, senhas ou prints de conversas privadas.',
          'Desconfie de quem ameaça divulgar seus dados se você não pagar.',
          'Em caso de chantagem, guarde as provas e procure a polícia.',
        ],
      },
      {
        id: 'resultado',
        heading: 'Foto não é garantia de resultado',
        paragraphs: [
          'Enviar foto ou nome não torna nenhum trabalho mais "certo". Nenhuma prática espiritual pode garantir que alguém volte ou mude de sentimento, com ou sem foto.',
        ],
      },
      {
        id: 'consulta',
        heading: 'Como é a consulta com Pai Laércio',
        paragraphs: [
          'A conversa começa pelo seu momento. Você não precisa enviar fotos ou dados de terceiros para explicar o que está vivendo. Se algum trabalho for indicado, pergunte o que será usado, o valor e as condições antes de aceitar.',
          'Presencial com hora marcada na Rua Frei Orlando, 437, Jardim Social, Curitiba, ou online. WhatsApp (41) 98467-9910 e telefone (41) 3222-8276.',
        ],
      },
    ],
    faqs: [
      ['Amarração com foto funciona?', 'A foto não muda a natureza do trabalho: é uma prática de fé, sem garantia de resultado.'],
      ['É seguro mandar foto da pessoa?', 'Pense na privacidade de quem não autorizou. Nunca envie fotos íntimas, documentos ou conversas privadas.'],
      ['Preciso da data de nascimento?', 'Não para conversar sobre o seu momento. Pergunte por que o dado é pedido antes de enviar.'],
      ['E se me ameaçarem depois?', 'Não pague. Guarde as conversas e procure a polícia.'],
    ],
    related: ['amarracao-amorosa-definitiva', 'trazer-a-pessoa-amada-de-volta', 'traga-seu-amor-de-volta', 'feiticaria-do-amor'],
    blog: ['amarracao-amorosa-depoimentos-como-avaliar', 'quanto-custa-amarracao-amorosa-o-que-perguntar-antes', 'amarracao-amorosa-online-como-funciona-o-atendimento'],
  },
  {
    slug: 'cartomante-do-amor-curitiba',
    keyword: 'cartomante do amor em Curitiba',
    navLabel: 'Cartomante do amor',
    title: 'Cartomante do amor em Curitiba: consulta com cartas e búzios',
    description:
      'Procura cartomante do amor ou tarô do amor em Curitiba? Veja como é a consulta com cartas e búzios com Pai Laércio no Jardim Social ou online, o que perguntar e os limites de qualquer previsão.',
    h1: 'Cartomante do amor',
    h1Accent: 'em Curitiba: consulta com cartas e búzios',
    summary:
      'Quem procura uma cartomante do amor em Curitiba quer, em geral, conversar sobre um relacionamento com a ajuda das cartas. Com Pai Laércio, a consulta pode incluir cartas e búzios, conforme a condução, presencial no Jardim Social ou online. As cartas ajudam a refletir, mas não dão sentença sobre o futuro nem garantem reconciliação.',
    variations: ['cartomante do amor', 'cartomante em Curitiba', 'tarô do amor Curitiba', 'tarot do amor', 'consulta de cartas para o amor', 'jogo de cartas amor'],
    sections: [
      {
        id: 'como-funciona',
        heading: 'Como funciona a consulta com cartas',
        paragraphs: [
          'Você chega com uma pergunta ou uma situação. As cartas são usadas como apoio para organizar a conversa, olhar para o momento e pensar em caminhos possíveis. Pai Laércio também atende com búzios, conforme a condução do atendimento.',
          'A leitura não é uma sentença. Ela pode trazer perspectivas, mas as decisões continuam sendo suas e de quem está na relação com você.',
        ],
      },
      {
        id: 'perguntas',
        heading: 'Boas perguntas para levar',
        paragraphs: [
          'Perguntas abertas costumam render conversas mais úteis do que perguntas de sim ou não.',
        ],
        list: [
          'O que eu preciso entender sobre este término?',
          'O que está ao meu alcance mudar na forma como me relaciono?',
          'Faz sentido tentar uma conversa ou é hora de seguir?',
          'O que me ajuda a ter mais calma neste momento?',
        ],
      },
      {
        id: 'limites',
        heading: 'Limites de qualquer previsão',
        paragraphs: [
          'Desconfie de leituras que afirmam com certeza que alguém vai voltar em um prazo, ou que dizem que só um trabalho caro resolve. Uma consulta séria explica o que a leitura pode e não pode indicar.',
        ],
      },
      {
        id: 'onde',
        heading: 'Onde e como agendar',
        paragraphs: [
          'Presencial no Centro Sagrado Coração de Jesus, Rua Frei Orlando, 437, Jardim Social, Curitiba, com hora marcada. Online para quem está em outras cidades.',
          'WhatsApp (41) 98467-9910 e telefone (41) 3222-8276. Confirme valor e duração antes de agendar.',
        ],
      },
    ],
    faqs: [
      ['Pai Laércio faz consulta com cartas?', 'Sim. Conforme a condução do atendimento, a consulta pode incluir cartas e búzios.'],
      ['A consulta de cartas pode ser online?', 'Sim. Confirme pelo WhatsApp como a conversa será feita e escolha um lugar reservado.'],
      ['As cartas dizem se meu ex vai voltar?', 'As cartas ajudam a refletir, mas não preveem com certeza decisões de outra pessoa.'],
      ['Onde fica o atendimento?', 'No Jardim Social, Rua Frei Orlando, 437, Curitiba, com hora marcada.'],
    ],
    related: ['quero-meu-amor-de-volta', 'traga-seu-amor-de-volta', 'adocamento-amoroso', 'magia-do-amor'],
    blog: ['consulta-com-cartas-em-curitiba-como-funciona', 'tarot-online-como-funciona-a-consulta-com-cartas', 'jogo-de-buzios-em-curitiba-como-funciona'],
  },
];

export function getHub(slug: string): Hub | undefined {
  return HUBS.find(hub => hub.slug === slug);
}
