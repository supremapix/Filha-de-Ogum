export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  cover: string;
  coverAlt: string;
  sections: BlogSection[];
  faqs: [string, string][];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'amarracao-amorosa-o-que-e-como-funciona-o-atendimento',
    title: 'Amarração amorosa: o que é, como funciona o atendimento e o que perguntar antes de decidir',
    description:
      'Entenda o que significa amarração amorosa no contexto espiritual, como funciona a consulta com Pai Laércio em Curitiba e quais perguntas fazer antes de decidir — sem promessa de resultado garantido.',
    datePublished: '2026-12-07',
    cover: '/assets/blog/capa-amarracao-o-que-e.svg',
    coverAlt: 'Vela acesa em ambiente sereno — Espaço Pai Laércio, amarração amorosa em Curitiba',
    sections: [
      {
        id: 'o-que-significa',
        heading: 'O que significa amarração amorosa',
        paragraphs: [
          'Amarração amorosa é um termo usado em contextos espirituais para práticas simbólicas ligadas à vida afetiva. As práticas variam entre tradições e cada casa conduz o trabalho de acordo com os seus fundamentos.',
          'No Espaço Pai Laércio, a conversa começa pela escuta: entender o que você está vivendo, quais são as suas dúvidas e o que você espera da orientação. Nenhuma prática espiritual garante que alguém volte, mude de ideia ou passe a sentir algo — e é importante saber disso antes de qualquer decisão.',
          'Quem procura esse tipo de orientação geralmente está passando por um término, por uma crise no relacionamento ou por uma saudade difícil de lidar. A orientação espiritual pode ser um espaço para refletir sobre o momento, sem a obrigação de decidir tudo no mesmo dia.',
        ],
      },
      {
        id: 'primeira-conversa',
        heading: 'Como funciona a primeira conversa',
        paragraphs: [
          'Os atendimentos são com hora marcada. No primeiro contato, diga qual assunto deseja conversar e se procura atendimento presencial em Curitiba ou online. Você pode explicar a situação sem enviar documentos, fotos íntimas ou informações de outra pessoa.',
          'A consulta pode incluir búzios e cartas, conforme a condução do atendimento. Use somente os canais oficiais do Espaço Pai Laércio: WhatsApp (41) 98467-9910 ou telefone (41) 3222-8276.',
          'Antes de agendar, confirme a disponibilidade, o local, a modalidade disponível, o valor e as condições. Pergunte como a consulta acontece, o que ela inclui e o que fica combinado antes de decidir.',
        ],
      },
      {
        id: 'presencial-ou-online',
        heading: 'Presencial ou online: como escolher',
        paragraphs: [
          'O atendimento presencial acontece no Jardim Social, em Curitiba, na Rua Frei Orlando, 437. Confirme o horário e o endereço pelo canal oficial antes de sair de casa. Se você depende de transporte público ou precisa de acesso sem degraus, pergunte sobre a chegada antes de marcar.',
          'O atendimento online atende o Paraná, Santa Catarina, Rio Grande do Sul, Goiás, Distrito Federal e todo o Brasil. Confirme como a conversa será feita e escolha um lugar reservado, onde consiga conversar com tranquilidade. Pergunte também como remarcar se a conexão cair.',
          'Moradores de Curitiba e da região metropolitana podem usar os mesmos canais para confirmar as opções disponíveis. A escolha entre presencial e online depende da sua rotina e do que for combinado no agendamento.',
        ],
      },
      {
        id: 'o-que-perguntar',
        heading: 'O que perguntar antes de decidir',
        paragraphs: [
          'Antes de pagar qualquer valor, peça o valor da consulta e confirme o que ele inclui. Se sugerirem outro atendimento, pergunte se ele é opcional, quanto custa e como funciona o cancelamento.',
          'Desconfie de quem usa palavras como “forte”, “imediato” ou “garantido” para prometer a volta de alguém ou cobrar sem explicar as condições. “Forte” costuma expressar a expectativa de um resultado rápido ou certo — não é uma medida de eficácia.',
          'A orientação espiritual não substitui ajuda psicológica, médica ou especializada quando necessária. Se você está em sofrimento intenso, considere também buscar apoio profissional de saúde.',
        ],
        list: [
          'Qual é o valor da consulta e o que ele inclui?',
          'O atendimento sugerido é opcional? Quanto custa e como funciona o cancelamento?',
          'Como é feita a consulta — presencial ou online — e quanto tempo dura?',
          'O que preciso confirmar antes de agendar (local, horário, canal)?',
        ],
      },
      {
        id: 'o-que-nao-promete',
        heading: 'O que a orientação espiritual não promete',
        paragraphs: [
          'Práticas espirituais pertencem ao campo da fé. Elas não permitem garantir o retorno de alguém, controlar sentimentos ou determinar um prazo para reconciliação. Reaproximação depende de escolhas, mudanças e vontade das duas pessoas.',
          'Se a outra pessoa pediu distância ou bloqueou o contato, respeite o limite. Não use outros perfis, números ou amigos para contornar o pedido. Se houver uma pendência prática, use apenas um canal apropriado, sem insistência.',
          'Quando houve violência, ameaças ou medo, a prioridade é a sua segurança, não reatar. Nesse caso, procure ajuda especializada e os canais de proteção disponíveis na sua cidade.',
        ],
      },
    ],
    faqs: [
      [
        'O que é amarração amorosa?',
        'É uma expressão usada em contextos espirituais para práticas simbólicas ligadas à vida afetiva. As práticas variam entre tradições. Nenhuma delas garante que alguém volte, mude de ideia ou passe a sentir algo.',
      ],
      [
        'A amarração amorosa garante que a pessoa volte?',
        'Não. Práticas espirituais pertencem ao campo da fé e não permitem garantir o retorno de alguém, controlar sentimentos ou determinar um prazo para reconciliação. Desconfie de quem promete volta garantida.',
      ],
      [
        'Como funciona a primeira conversa com Pai Laércio?',
        'Os atendimentos são com hora marcada. Você explica a situação e tira as suas dúvidas pelos canais oficiais — WhatsApp (41) 98467-9910 ou telefone (41) 3222-8276 — e confirma disponibilidade, valor e condições antes de decidir.',
      ],
      [
        'O atendimento é presencial ou online?',
        'Os dois. O atendimento presencial é no Jardim Social, em Curitiba, na Rua Frei Orlando, 437, com hora marcada. O atendimento online é para o Paraná, Santa Catarina, Rio Grande do Sul, Goiás, Distrito Federal e todo o Brasil.',
      ],
      [
        'O que perguntar antes de contratar um trabalho espiritual?',
        'Pergunte o valor da consulta e o que ele inclui, se outro atendimento sugerido é opcional, quanto custa e como funciona o cancelamento. Confirme local, horário e canal antes de agendar ou pagar.',
      ],
    ],
  },
  {
    slug: 'amarracao-amorosa-em-curitiba-atendimento-presencial-e-online',
    title: 'Amarração amorosa em Curitiba: atendimento presencial no Jardim Social e online para todo o Brasil',
    description:
      'Atendimento presencial com Pai Laércio no Jardim Social, em Curitiba, e online para o Paraná, Santa Catarina, Rio Grande do Sul, Goiás, Distrito Federal e todo o Brasil. Veja como agendar e o que confirmar antes da visita.',
    datePublished: '2026-12-07',
    cover: '/assets/blog/capa-amarracao-curitiba.svg',
    coverAlt: 'Atendimento espiritual em Curitiba — Espaço Pai Laércio, Rua Frei Orlando, 437, Jardim Social',
    sections: [
      {
        id: 'presencial-jardim-social',
        heading: 'Atendimento presencial no Jardim Social',
        paragraphs: [
          'O atendimento presencial do Espaço Pai Laércio acontece na Rua Frei Orlando, 437, no Jardim Social, em Curitiba — PR. Os atendimentos são com hora marcada, então confirme o horário e o endereço pelo canal oficial antes de sair de casa.',
          'Para agendar, fale pelo WhatsApp (41) 98467-9910 ou ligue para (41) 3222-8276. No primeiro contato, diga qual assunto deseja conversar e se procura atendimento presencial ou online.',
          'Se você depende de transporte público ou precisa de acesso sem degraus, pergunte sobre a chegada antes de marcar. Se precisar de ajuda para chegar ou de alguma condição de acessibilidade, pergunte sobre isso antes da visita.',
        ],
      },
      {
        id: 'online-todo-brasil',
        heading: 'Atendimento online para todo o Brasil',
        paragraphs: [
          'Quem mora fora de Curitiba pode ser atendido online. O atendimento online é para pessoas no Paraná, em Santa Catarina, no Rio Grande do Sul, em Goiás, no Distrito Federal e em todo o Brasil.',
          'Para o atendimento online, confirme o canal utilizado, o horário combinado e o que é necessário para participar. Escolha um lugar onde consiga conversar com tranquilidade e pergunte como remarcar se a conexão cair.',
          'A consulta online segue a mesma condução do atendimento presencial: conversa, escuta e orientação sobre o assunto que você trouxe, sem promessa de resultado garantido.',
        ],
      },
      {
        id: 'bairros-e-cidades',
        heading: 'Bairros de Curitiba e cidades atendidas',
        paragraphs: [
          'Em Curitiba, o atendimento presencial recebe moradores do Jardim Social e de bairros como o Batel, o Centro, o Pinheirinho, o Água Verde, o Boqueirão, o Santa Felicidade, o Cajuru, o Portão, o Novo Mundo, o Santa Cândida e o Xaxim, entre outros.',
          'Na região metropolitana, o atendimento online alcança São José dos Pinhais, Colombo, Pinhais, Araucária, Campo Largo, Fazenda Rio Grande, Piraquara, Quatro Barras e as demais cidades da região.',
          'Fora do Paraná, o atendimento online inclui Florianópolis e as cidades de Santa Catarina, Porto Alegre e o Rio Grande do Sul, Goiânia e as cidades de Goiás, Brasília e o Distrito Federal. Para confirmar a disponibilidade na sua cidade, fale pelo WhatsApp.',
        ],
      },
      {
        id: 'como-agendar',
        heading: 'Como agendar um horário',
        paragraphs: [
          'O agendamento é feito pelos canais oficiais: WhatsApp (41) 98467-9910 ou telefone (41) 3222-8276. Você também pode escrever para laercioadriano@yahoo.com.br.',
          'No primeiro contato, diga qual assunto deseja conversar e se procura atendimento presencial em Curitiba ou online. Pergunte como a consulta acontece, qual é o valor e quais são as condições antes de contratar.',
          'Você pode explicar a situação sem enviar documentos, fotos íntimas ou informações de outra pessoa. Use somente os canais oficiais do Espaço Pai Laércio.',
        ],
      },
      {
        id: 'antes-da-visita',
        heading: 'O que levar e o que confirmar antes de ir',
        paragraphs: [
          'Não é preciso levar nada além das suas dúvidas: o importante é saber o assunto que você quer conversar. Leve as perguntas que você quer fazer e anote o que for combinado no agendamento.',
          'Antes de sair de casa, confirme o endereço — Rua Frei Orlando, 437, Jardim Social, Curitiba — e o horário marcado. Se precisar de ajuda para chegar, pergunte antes da visita.',
          'Chegue no horário combinado. Se precisar remarcar, avise pelo mesmo canal do agendamento com antecedência, para que o horário possa ser oferecido a outra pessoa.',
        ],
        list: [
          'Endereço confirmado: Rua Frei Orlando, 437 — Jardim Social, Curitiba/PR',
          'Horário marcado e canal de contato anotados',
          'Assunto da conversa e perguntas prontos',
          'Condições de acesso ou transporte resolvidas antes de sair',
        ],
      },
    ],
    faqs: [
      [
        'Onde fica o atendimento presencial em Curitiba?',
        'Na Rua Frei Orlando, 437, no Jardim Social, em Curitiba — PR. O atendimento é com hora marcada: confirme o endereço e o horário pelo canal oficial antes de sair de casa.',
      ],
      [
        'Quem mora fora de Curitiba pode ser atendido?',
        'Sim. O atendimento online é para todo o Brasil — Paraná, Santa Catarina, Rio Grande do Sul, Goiás, Distrito Federal e demais estados. Confirme o canal e o horário pelo WhatsApp (41) 98467-9910.',
      ],
      [
        'Quais cidades e estados são atendidos online?',
        'O atendimento online alcança o Paraná, Santa Catarina, Rio Grande do Sul, Goiás e Distrito Federal, além de todo o Brasil. Para confirmar a disponibilidade na sua cidade, fale pelo WhatsApp.',
      ],
      [
        'Preciso levar alguma coisa para a consulta?',
        'Não. Leve apenas o assunto que você quer conversar e as suas perguntas. Não envie documentos, fotos íntimas ou informações de outra pessoa.',
      ],
      [
        'Como agendo um horário?',
        'Pelo WhatsApp (41) 98467-9910 ou pelo telefone (41) 3222-8276. Diga o assunto que deseja conversar e se procura atendimento presencial em Curitiba ou online, e confirme valor e condições antes de contratar.',
      ],
    ],
  },
];

export const BLOG_BASE_URL = 'https://www.amarracaoamorosacuritiba.shop/blog';

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
