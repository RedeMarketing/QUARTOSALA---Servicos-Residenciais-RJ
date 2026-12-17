export const SITE_URL = 'https://www.quartosalaservicos.com.br';
export const WHATSAPP_NUMBER = '5522998463958';
export const CONTACT_EMAIL = 'redemarketingblog@gmail.com';

export const CATEGORIES = [
  {
    id: 'limpeza',
    name: 'Limpeza e Conservação',
    icon: '🧹',
    description:
      'Todos os prestadores cadastrados passam por verificação de idoneidade, referências profissionais e histórico de avaliações antes de atender solicitações da Quarto Sala.',
  },
  {
    id: 'cuidadores',
    name: 'Cuidadores e Saúde',
    icon: '👵',
    description:
      'Cuidado humanizado e suporte integral para seus entes queridos com profissionais capacitados, histórico referenciado e dedicação exclusiva.',
  },
  {
    id: 'jardinagem',
    name: 'Jardinagem e Paisagismo',
    icon: '🌿',
    description:
      'Tratamento especializado para jardins residenciais, áreas verdes condominiais, corte de grama com maquinário próprio e controle de pragas.',
  },
  {
    id: 'manutencao',
    name: 'Manutenção e Reformas',
    icon: '🔧',
    description:
      'Mão de obra especializada em alvenaria, instalações elétricas seguras, reparos hidráulicos, pintura fina e pequenas reformas residenciais e prediais.',
  },
  {
    id: 'condominios',
    name: 'Serviços para Condomínios',
    icon: '🏢',
    description:
      'Soluções integradas para condomínios horizontais e verticais: portaria, conservação predial preventiva e segurança para tranquilidade de síndicos e moradores.',
  },
];

export const SERVICES = [
  // Limpeza e Conservação
  {
    slug: 'faxineira',
    title: 'Faxineira Residencial',
    categoryId: 'limpeza',
    categoryName: 'Limpeza e Conservação',
    icon: '🧹',
    shortDesc: 'Profissionais experientes para manter sua casa impecável e higienizada.',
    fullDesc:
      'Contrate diaristas e faxineiras residenciais verificadas para limpeza pesada, manutenção semanal ou faxina completa em casas e apartamentos. Negociação direta pelo WhatsApp, sem intermediários nem taxas escondidas.',
    priceRange: 'R$ 160 a R$ 280 por dia',
    highlights: [
      'Limpeza detalhada de cozinha, banheiros, quartos e salas',
      'Profissionais com referências verificadas na sua região',
      'Agendamento flexível para diárias avulsas ou recorrentes',
      'Orçamento e contratação direta via WhatsApp',
    ],
    faqs: [
      {
        q: 'Os produtos de limpeza estão inclusos?',
        a: 'Por padrão o contratante disponibiliza os produtos de sua preferência, mas você pode combinar diretamente com a profissional pelo WhatsApp caso prefira que ela leve o kit.',
      },
      {
        q: 'Como funciona o pagamento da diária?',
        a: 'O valor é combinado diretamente com a profissional antes do serviço e pago via Pix, dinheiro ou transferência ao final da diária.',
      },
    ],
  },
  {
    slug: 'limpeza-condominio',
    title: 'Limpeza de Condomínio',
    categoryId: 'limpeza',
    categoryName: 'Limpeza e Conservação',
    icon: '🏢',
    shortDesc: 'Zeladoria estruturada para hall de entrada, garagens, elevadores e áreas de lazer.',
    fullDesc:
      'Equipes e profissionais especializados em conservação condominial para manter portarias, halls, escadarias, salões de festas e garagens sempre limpos e higienizados.',
    priceRange: 'Sob consulta mensal',
    highlights: [
      'Cronograma diário ou semanal adaptado ao porte do condomínio',
      'Higienização de áreas comuns, elevadores e garagens',
      'Atendimento direto a síndicos e administradoras',
      'Orçamentos rápidos sem taxa de intermediação',
    ],
    faqs: [
      {
        q: 'Atendem condomínios pequenos sem portaria 24h?',
        a: 'Sim, atendemos desde edifícios residenciais compactos com visita semanal até grandes condomínios com escala diária.',
      },
    ],
  },
  {
    slug: 'limpeza-pos-obra',
    title: 'Limpeza Pós-Obra',
    categoryId: 'limpeza',
    categoryName: 'Limpeza e Conservação',
    icon: '🏗️',
    shortDesc: 'Limpeza fina pesada para remover resíduos de massa, tintas, rejuntes e poeira de obra.',
    fullDesc:
      'Serviço técnico de limpeza pós-obra para imóveis recém-reformados ou recém-entregues pela construtora. Remoção segura de respingos de tinta, cimento, poeira fina em esquadrias, vidros e porcelanatos sem riscar superfícies.',
    priceRange: 'R$ 350 a R$ 800 por serviço',
    highlights: [
      'Remoção segura de respingos de tinta, gesso e rejunte',
      'Limpeza de trilhos de janelas, vidros, portas e rodapés',
      'Proteção específica para pisos laminados, vinílicos e porcelanatos',
      'Entrega do imóvel pronto para mudança imediata',
    ],
    faqs: [
      {
        q: 'Quanto tempo leva uma limpeza pós-obra?',
        a: 'Em média de 1 a 2 dias dependendo da metragem do imóvel e do nível de resíduos deixados pela reforma.',
      },
    ],
  },
  {
    slug: 'higienizacao-estofados',
    title: 'Higienização de Estofados',
    categoryId: 'limpeza',
    categoryName: 'Limpeza e Conservação',
    icon: '🛋️',
    shortDesc: 'Limpeza profunda de sofás, poltronas, colchões e tapetes com extratora.',
    fullDesc:
      'Higienização e impermeabilização profissional a domicílio com extratora de alta potência para eliminação de ácaros, fungos, odores e manchas em sofás, colchões, cadeiras estofadas e tapetes.',
    priceRange: 'R$ 150 a R$ 350 por item',
    highlights: [
      'Atendimento no conforto da sua casa sem precisar transportar o móvel',
      'Produtos biodegradáveis seguros para crianças e pets',
      'Remoção de manchas, ácaros e odores impregnados',
      'Secagem rápida com alta sucção',
    ],
    faqs: [
      {
        q: 'Em quanto tempo o sofá pode ser usado após a higienização?',
        a: 'Geralmente entre 4 e 8 horas em ambiente ventilado.',
      },
    ],
  },
  {
    slug: 'limpeza-caixa-dagua',
    title: "Limpeza de Caixa d'Água",
    categoryId: 'limpeza',
    categoryName: 'Limpeza e Conservação',
    icon: '💧',
    shortDesc: 'Desinfecção completa e vedação para garantia de água potável no imóvel.',
    fullDesc:
      'Limpeza e sanitização de reservatórios e caixas d’água residenciais e condominiais seguindo boas práticas de higiene, com escovação, enxágue e desinfecção segura.',
    priceRange: 'R$ 180 a R$ 400 por unidade',
    highlights: [
      'Remoção completa de lodo e sedimentos acumulados',
      'Higienização das paredes internas e tampa do reservatório',
      'Verificação de boia e vedação contra insetos',
      'Recomendada a cada 6 meses para segurança da família',
    ],
    faqs: [
      {
        q: 'Preciso esvaziar a caixa antes da chegada do profissional?',
        a: 'Sim, fechar o registro com antecedência agiliza o processo e evita desperdício de água.',
      },
    ],
  },
  {
    slug: 'lavanderia',
    title: 'Lavanderia e Passadoria',
    categoryId: 'limpeza',
    categoryName: 'Limpeza e Conservação',
    icon: '👕',
    shortDesc: 'Cuidado com suas roupas, de camisas sociais a enxovais pesados.',
    fullDesc:
      'Passadeiras e profissionais de lavanderia residencial para organização do guarda-roupa, lavagem delicada e passadoria impecável no seu domicílio ou com retirada.',
    priceRange: 'R$ 100 a R$ 200 por diária',
    highlights: [
      'Passadoria cuidadosa de camisas sociais, linho e tecidos delicados',
      'Organização e dobra padronizada de armários',
      'Atendimento avulso ou semanal direto via WhatsApp',
    ],
    faqs: [
      {
        q: 'A profissional passa roupas na minha residência?',
        a: 'Sim, você pode agendar a diária em sua residência ou combinar retirada e entrega conforme disponibilidade na cidade.',
      },
    ],
  },

  // Cuidadores e Saúde
  {
    slug: 'cuidador-idosos',
    title: 'Cuidador de Idosos',
    categoryId: 'cuidadores',
    categoryName: 'Cuidadores e Saúde',
    icon: '👴',
    shortDesc: 'Acompanhamento diário com carinho, administração de rotinas e auxílio na locomoção.',
    fullDesc:
      'Cuidadores de idosos experientes e referenciados para acompanhamento domiciliar em turnos diurnos, noturnos ou plantões. Atenção integral à higiene, alimentação, horários de medicação e bem-estar.',
    priceRange: 'R$ 140 a R$ 260 por plantão',
    highlights: [
      'Profissionais com formação e experiência prática comprovada',
      'Auxílio na mobilidade, banho, refeições e companhia',
      'Escalas flexíveis: 8h, 12h ou plantões 24h',
      'Entrevista e alinhamento direto com a família pelo WhatsApp',
    ],
    faqs: [
      {
        q: 'Posso conversar com o cuidador antes de fechar o plantão?',
        a: 'Sim! Você recebe o contato direto via WhatsApp para alinhar a rotina do idoso e combinar todos os detalhes.',
      },
    ],
  },
  {
    slug: 'acompanhante-hospitalar',
    title: 'Acompanhante Hospitalar',
    categoryId: 'cuidadores',
    categoryName: 'Cuidadores e Saúde',
    icon: '🏥',
    shortDesc: 'Assistência durante internações e pós-operatórios com prontidão.',
    fullDesc:
      'Acompanhantes hospitalares preparados para oferecer apoio contínuo a pacientes internados ou em recuperação pós-cirúrgica, garantindo conforto, comunicação com a equipe de enfermagem e tranquilidade para a família.',
    priceRange: 'R$ 180 a R$ 320 por turno',
    highlights: [
      'Turnos diurnos e noturnos em hospitais e clínicas',
      'Apoio em pós-operatório e alta hospitalar',
      'Relato constante da evolução para os familiares',
    ],
    faqs: [
      {
        q: 'Atendem solicitações de urgência para o mesmo dia?',
        a: 'Sim, conectamos você rapidamente com profissionais disponíveis na sua cidade para cobertura imediata.',
      },
    ],
  },
  {
    slug: 'baba',
    title: 'Babá e Recreação',
    categoryId: 'cuidadores',
    categoryName: 'Cuidadores e Saúde',
    icon: '👶',
    shortDesc: 'Cuidado afetuoso, alimentação saudável e estímulo ao desenvolvimento infantil.',
    fullDesc:
      'Babás de confiança para cuidados diários, folguistas de fim de semana ou apoio noturno. Profissionais atentas à segurança, rotina de sono, preparo de refeições e atividades educativas.',
    priceRange: 'R$ 130 a R$ 240 por dia',
    highlights: [
      'Atendimento a bebês e crianças em idade escolar',
      'Modalidades mensalista, diarista ou eventual',
      'Referências verificadas e entrevista direta com os pais',
    ],
    faqs: [
      {
        q: 'Há opções de babá para eventos ou finais de semana?',
        a: 'Sim, basta informar a data e o período desejado ao solicitar o contato.',
      },
    ],
  },
  {
    slug: 'enfermeiro-domiciliar',
    title: 'Enfermeiro Domiciliar',
    categoryId: 'cuidadores',
    categoryName: 'Cuidadores e Saúde',
    icon: '💉',
    shortDesc: 'Procedimentos técnicos, curativos especiais, administração de medicação e soro.',
    fullDesc:
      'Técnicos de enfermagem e enfermeiros graduados para atendimento home care: curativos complexos, retirada de pontos, aplicação de injetáveis, sondas e monitoramento de sinais vitais no conforto do lar.',
    priceRange: 'R$ 180 a R$ 350 por visita',
    highlights: [
      'Registro ativo no conselho profissional (COREN)',
      'Visitas pontuais ou acompanhamento contínuo home care',
      'Atendimento humanizado e rigor técnico em domicílio',
    ],
    faqs: [
      {
        q: 'Preciso de prescrição médica para aplicações?',
        a: 'Sim, para administração de medicamentos e procedimentos invasivos é necessária a receita ou pedido médico.',
      },
    ],
  },
  {
    slug: 'terapeuta-occupacional',
    title: 'Terapeuta Ocupacional',
    categoryId: 'cuidadores',
    categoryName: 'Cuidadores e Saúde',
    icon: '🧠',
    shortDesc: 'Reabilitação cognitiva e motora para autonomia e qualidade de vida no lar.',
    fullDesc:
      'Sessões domiciliares de terapia ocupacional voltadas para reabilitação motora, estimulação cognitiva em idosos e adaptação de ambientes residenciais para maior autonomia e prevenção de quedas.',
    priceRange: 'R$ 150 a R$ 300 por sessão',
    highlights: [
      'Avaliação personalizada no ambiente doméstico',
      'Estimulação cognitiva e coordenação motora',
      'Orientação prática para familiares e cuidadores',
    ],
    faqs: [
      {
        q: 'As sessões acontecem na casa do paciente?',
        a: 'Sim, o atendimento é realizado diretamente na residência para maior conforto e adaptação real ao ambiente.',
      },
    ],
  },

  // Jardinagem e Paisagismo
  {
    slug: 'jardinagem',
    title: 'Jardinagem Residencial',
    categoryId: 'jardinagem',
    categoryName: 'Jardinagem e Paisagismo',
    icon: '🌸',
    shortDesc: 'Adubação, poda decorativa, plantio de mudas e manutenção contínua.',
    fullDesc:
      'Jardineiros profissionais para manutenção de jardins residenciais, vasos, hortas e áreas verdes condominiais. Cuidado técnico com adubação, controle orgânico de pragas e renovação de canteiros.',
    priceRange: 'R$ 150 a R$ 300 por visita',
    highlights: [
      'Limpeza de canteiros, adubação e troca de substrato',
      'Poda ornamental de arbustos e flores',
      'Identificação e tratamento de pragas em plantas',
    ],
    faqs: [
      {
        q: 'O jardineiro leva as próprias ferramentas?',
        a: 'Sim, a maioria dos jardineiros parceiros possui equipamentos próprios de poda e corte.',
      },
    ],
  },
  {
    slug: 'paisagismo',
    title: 'Paisagismo e Projetos',
    categoryId: 'jardinagem',
    categoryName: 'Jardinagem e Paisagismo',
    icon: '🌳',
    shortDesc: 'Criação de novos canteiros, jardins de inverno e revitalização de áreas externas.',
    fullDesc:
      'Transforme varandas, quintais e áreas de lazer condominiais com projetos paisagísticos adequados à iluminação local, seleção de espécies de baixa manutenção e composição estética duradoura.',
    priceRange: 'Sob projeto técnico',
    highlights: [
      'Escolha estratégica de plantas para sol pleno ou meia-sombra',
      'Implantação de jardins verticais e de inverno',
      'Revitalização completa de áreas externas',
    ],
    faqs: [
      {
        q: 'É possível fazer uma visita técnica antes do orçamento?',
        a: 'Sim, você agenda a avaliação do espaço diretamente pelo WhatsApp.',
      },
    ],
  },
  {
    slug: 'corte-grama',
    title: 'Corte e Nivelamento de Grama',
    categoryId: 'jardinagem',
    categoryName: 'Jardinagem e Paisagismo',
    icon: '✂️',
    shortDesc: 'Corte preciso, refilamento de bordas e recolhimento completo de resíduos.',
    fullDesc:
      'Corte de gramado residencial, chácaras e áreas verdes de condomínios com roçadeiras e cortadores profissionais, acabamento em bordas e ensacamento das aparas.',
    priceRange: 'R$ 120 a R$ 260 por lote',
    highlights: [
      'Equipamento motorizado próprio de alta performance',
      'Acabamento limpo junto a muros e calçadas',
      'Remoção e limpeza da área após o corte',
    ],
    faqs: [
      {
        q: 'O preço varia conforme a metragem do terreno?',
        a: 'Sim, informe a área aproximada em m² pelo WhatsApp para receber o valor exato.',
      },
    ],
  },
  {
    slug: 'podacao-arvores',
    title: 'Podação de Árvores e Cercas',
    categoryId: 'jardinagem',
    categoryName: 'Jardinagem e Paisagismo',
    icon: '🌳',
    shortDesc: 'Desbaste de galhos, limpeza de copas e alinhamento de cerca viva.',
    fullDesc:
      'Serviço especializado de poda de formação, limpeza de galhos secos e alinhamento estético de cercas vivas com segurança e respeito às normas ambientais.',
    priceRange: 'R$ 200 a R$ 450 por serviço',
    highlights: [
      'Equipamentos de segurança e corte limpo sem danificar a árvore',
      'Alinhamento reto e saudável de cercas vivas',
      'Limpeza e organização dos galhos cortados',
    ],
    faqs: [
      {
        q: 'Vocês realizam poda de árvores altas?',
        a: 'Sim, para árvores de grande porte conectamos equipes especializadas com equipamento de altura.',
      },
    ],
  },
  {
    slug: 'irrigacao',
    title: 'Irrigação Automática',
    categoryId: 'jardinagem',
    categoryName: 'Jardinagem e Paisagismo',
    icon: '💦',
    shortDesc: 'Instalação e manutenção de aspersores e gotejadores inteligentes.',
    fullDesc:
      'Sistemas automatizados de irrigação por gotejamento ou aspersão com temporizadores para manter gramados e jardins sempre verdes com economia de água.',
    priceRange: 'Sob orçamento prévio',
    highlights: [
      'Programação automática de horários de rega',
      'Redução de até 40% no consumo de água',
      'Manutenção de válvulas, bicos e controladores',
    ],
    faqs: [
      {
        q: 'Funciona em jardins verticais e varandas?',
        a: 'Sim, o microgotejamento é ideal para jardineiras, varandas e muros verdes.',
      },
    ],
  },

  // Manutenção e Reformas
  {
    slug: 'eletricista',
    title: 'Eletricista Residencial',
    categoryId: 'manutencao',
    categoryName: 'Manutenção e Reformas',
    icon: '⚡',
    shortDesc: 'Instalação de quadros, tomadas, disjuntores, chuveiros e iluminação LED.',
    fullDesc:
      'Contrate eletricistas residenciais e prediais para reparos urgentes, troca de disjuntores, instalação de chuveiros, luminárias, ventiladores de teto e revisão completa do quadro elétrico conforme normas de segurança.',
    priceRange: 'R$ 120 a R$ 280 por ponto/visita',
    highlights: [
      'Atendimento ágil para quedas de energia e curtos-circuitos',
      'Instalação de tomadas 220V, chuveiros e cooktop',
      'Balanceamento de fases e troca de quadro de distribuição',
      'Orçamento direto com o profissional sem intermediários',
    ],
    faqs: [
      {
        q: 'O eletricista atende emergências no mesmo dia?',
        a: 'Sim, em grande parte das cidades há profissionais disponíveis para atendimento emergencial rápido via WhatsApp.',
      },
    ],
  },
  {
    slug: 'encanador',
    title: 'Encanador e Caça-Vazamentos',
    categoryId: 'manutencao',
    categoryName: 'Manutenção e Reformas',
    icon: '🔧',
    shortDesc: 'Desentupimentos, conserto de descargas, torneiras e troca de tubulações.',
    fullDesc:
      'Encanadores especializados para reparo de vazamentos ocultos, troca de registros, válvulas Hydra, caixas acopladas, desentupimento de pias e ralos, e manutenção hidráulica residencial ou condominial.',
    priceRange: 'R$ 140 a R$ 300 por atendimento',
    highlights: [
      'Reparo rápido de vazamentos sem quebra-quebra desnecessário',
      'Troca de torneiras, sifões, misturadores e chuveiros',
      'Manutenção de válvulas de descarga e caixas acopladas',
    ],
    faqs: [
      {
        q: 'Vocês resolvem vazamento em apartamento?',
        a: 'Sim, identificamos a origem hidráulica (coluna, ramal ou rejunte) e realizamos o reparo completo.',
      },
    ],
  },
  {
    slug: 'pintor',
    title: 'Pintor Profissional',
    categoryId: 'manutencao',
    categoryName: 'Manutenção e Reformas',
    icon: '🎨',
    shortDesc: 'Massa corrida, textura, pintura interna, fachadas e aplicação de verniz.',
    fullDesc:
      'Pintores caprichosos para pintura interna e externa de apartamentos, casas e fachadas condominiais. Proteção completa de móveis e pisos, preparação com massa corrida/acrílica e acabamento fino.',
    priceRange: 'R$ 25 a R$ 48 por m²',
    highlights: [
      'Proteção rigorosa de pisos, rodapés e mobília com lonas e fitas',
      'Correção de trincas, umidade e lixamento uniforme',
      'Pintura de portas, janelas, grades e texturas decorativas',
    ],
    faqs: [
      {
        q: 'Como calcular o orçamento da pintura?',
        a: 'Basta informar a metragem do imóvel ou quantidade de cômodos pelo WhatsApp para receber uma estimativa precisa.',
      },
    ],
  },
  {
    slug: 'reforma-residencial',
    title: 'Reforma Residencial',
    categoryId: 'manutencao',
    categoryName: 'Manutenção e Reformas',
    icon: '🏠',
    shortDesc: 'Assentamento de pisos, porcelanato, gesso, drywall e ampliações completas.',
    fullDesc:
      'Pedreiros, azulejistas e gesseiros qualificados para reformas de banheiros, cozinhas, salas e imóveis completos. Execução limpa, cumprimento de prazos e acompanhamento transparente.',
    priceRange: 'Sob vistoria técnica',
    highlights: [
      'Assentamento de porcelanatos e revestimentos de grande formato',
      'Paredes e forros em drywall e gesso acartonado',
      'Alvenaria, contrapiso, impermeabilização e acabamentos',
    ],
    faqs: [
      {
        q: 'É possível contratar apenas para reformar um banheiro ou cozinha?',
        a: 'Sim, atendemos tanto pequenas reformas pontuais quanto obras residenciais completas.',
      },
    ],
  },
  {
    slug: 'pequenos-reparos',
    title: 'Pequenos Reparos (Marido de Aluguel)',
    categoryId: 'manutencao',
    categoryName: 'Manutenção e Reformas',
    icon: '🛠️',
    shortDesc: 'Fixação de quadros, cortinas, prateleiras, troca de fechaduras e suportes.',
    fullDesc:
      'Profissional faz-tudo para resolver em uma única visita todas as pendências da casa: instalação de suporte de TV, varão de cortina, prateleiras, ajuste de portas de armário, fechaduras e vedações.',
    priceRange: 'R$ 100 a R$ 220 por serviço',
    highlights: [
      'Economia ao resolver várias tarefas em um único atendimento',
      'Uso de nível a laser e buchas adequadas para alvenaria ou drywall',
      'Limpeza imediata da poeira após furações',
    ],
    faqs: [
      {
        q: 'Posso enviar uma lista de itens para o mesmo dia?',
        a: 'Sim! Monte sua lista de reparos e envie pelo WhatsApp para fechar um pacote único.',
      },
    ],
  },
  {
    slug: 'ar-condicionado',
    title: 'Instalação e Manutenção de Ar Condicionado',
    categoryId: 'manutencao',
    categoryName: 'Manutenção e Reformas',
    icon: '❄️',
    shortDesc: 'Instalação de split/inverter, higienização química, recarga de gás e manutenção.',
    fullDesc:
      'Técnicos especializados em climatização residencial e comercial para instalação dentro dos padrões dos fabricantes (preservando a garantia), higienização preventiva contra fungos e recarga de fluido refrigerante.',
    priceRange: 'R$ 250 a R$ 550 por aparelho',
    highlights: [
      'Uso de bomba de vácuo e tubulação de cobre na instalação',
      'Limpeza completa da evaporadora e condensadora',
      'Atendimento a aparelhos Split, Inverter, Cassete e Multi-Split',
    ],
    faqs: [
      {
        q: 'A instalação inclui tubulação e suporte?',
        a: 'Você pode combinar a metragem de tubulação necessária diretamente com o técnico no orçamento.',
      },
    ],
  },
  {
    slug: 'montador-moveis',
    title: 'Montador de Móveis',
    categoryId: 'manutencao',
    categoryName: 'Manutenção e Reformas',
    icon: '🪑',
    shortDesc: 'Montagem e desmontagem de guarda-roupas, cozinhas, painéis e móveis planejados.',
    fullDesc:
      'Montadores experientes em móveis convencionais, modulados e planejados de todas as marcas. Nivelamento preciso de portas, regulagem de dobradiças, corrediças telescópicas e fixação segura em parede.',
    priceRange: 'R$ 120 a R$ 350 por móvel',
    highlights: [
      'Ferramentas elétricas de precisão para montagem sem danos',
      'Desmontagem cuidadosa para mudanças residenciais',
      'Ajuste de gavetas, portas de correr e painéis de TV',
    ],
    faqs: [
      {
        q: 'Montam móveis comprados pela internet?',
        a: 'Sim, montamos móveis de qualquer loja online ou marcenaria.',
      },
    ],
  },

  // Serviços para Condomínios
  {
    slug: 'portaria-remota',
    title: 'Portaria Remota e Controle de Acesso',
    categoryId: 'condominios',
    categoryName: 'Serviços para Condomínios',
    icon: '📹',
    shortDesc: 'Tecnologia de ponta para portaria virtual, biometria facial e interfonia IP.',
    fullDesc:
      'Modernize a segurança do seu condomínio reduzindo custos fixos com soluções de portaria remota, monitoramento 24h, controle de acesso por reconhecimento facial e tag veicular.',
    priceRange: 'Sob plano condominial',
    highlights: [
      'Redução de até 50% nos custos operacionais de portaria',
      'Registro em nuvem de entradas de moradores, visitantes e entregas',
      'Atendimento consultivo para síndicos e conselhos',
    ],
    faqs: [
      {
        q: 'Como funciona caso falte energia ou internet no prédio?',
        a: 'Os sistemas contam com nobreak e redundância de links para manter o acesso operacional.',
      },
    ],
  },
  {
    slug: 'limpeza-areas-comuns',
    title: 'Limpeza de Áreas Comuns',
    categoryId: 'condominios',
    categoryName: 'Serviços para Condomínios',
    icon: '🧹',
    shortDesc: 'Equipes uniformizadas para manutenção de halls, garagens, piscinas e salão de festas.',
    fullDesc:
      'Serviço dedicado de limpeza e conservação para áreas comuns de condomínios residenciais e comerciais, garantindo ambientes higienizados e ótima apresentação aos moradores e visitantes.',
    priceRange: 'Contrato mensal sob medida',
    highlights: [
      'Cobertura de halls, elevadores, escadas, academia e salões',
      'Flexibilidade de contratação por diária ou pacote semanal',
      'Supervisão direta com o síndico ou zelador',
    ],
    faqs: [
      {
        q: 'É possível contratar apenas para pós-evento no salão de festas?',
        a: 'Sim, atendemos tanto contratos recorrentes quanto demandas pontuais.',
      },
    ],
  },
  {
    slug: 'manutencao-elevadores',
    title: 'Manutenção de Elevadores e Equipamentos',
    categoryId: 'condominios',
    categoryName: 'Serviços para Condomínios',
    icon: '🔼',
    shortDesc: 'Inspeção preventiva mecânica, elétrica e laudos técnicos de conformidade.',
    fullDesc:
      'Empresas e técnicos especializados em manutenção preventiva e corretiva de elevadores, portões automáticos, bombas hidráulicas e geradores condominiais.',
    priceRange: 'Sob vistoria predial',
    highlights: [
      'Manutenção preventiva mensal programada',
      'Atendimento emergencial rápido para paradas técnicas',
      'Inspeções e laudos de segurança atualizados',
    ],
    faqs: [
      {
        q: 'Atendem diferentes marcas de elevadores?',
        a: 'Sim, contamos com técnicos multimarcas capacitados para os principais modelos do mercado.',
      },
    ],
  },
  {
    slug: 'seguranca-condominio',
    title: 'Segurança Patrimonial para Condomínios',
    categoryId: 'condominios',
    categoryName: 'Serviços para Condomínios',
    icon: '🔒',
    shortDesc: 'Vigilância patrimonial, rondas, CFTV e monitoramento 24h para condomínios.',
    fullDesc:
      'Projetos de segurança patrimonial, instalação de câmeras HD com acesso remoto, alarmes perimetrais e controle rigoroso de portarias para condomínios horizontais e verticais.',
    priceRange: 'Sob escala de postos',
    highlights: [
      'Projeto personalizado para os pontos vulneráveis do condomínio',
      'Integração de câmeras CFTV e sensores de perímetro',
      'Suporte direto ao síndico',
    ],
    faqs: [
      {
        q: 'Fazem vistoria no local antes de orçar?',
        a: 'Sim, o levantamento técnico presencial é agendado sem compromisso.',
      },
    ],
  },
  {
    slug: 'gestao-condominios',
    title: 'Gestão e Síndico Profissional',
    categoryId: 'condominios',
    categoryName: 'Serviços para Condomínios',
    icon: '📊',
    shortDesc: 'Gestão orçamentária, assembleias, manutenção predial e assessoria condominial.',
    fullDesc:
      'Síndicos profissionais e consultoria de gestão condominial com foco em transparência financeira, redução de inadimplência, organização de manutenções obrigatórias e mediação eficiente.',
    priceRange: 'Sob dimensionamento de unidades',
    highlights: [
      'Prestação de contas mensal clara para todos os condôminos',
      'Negociação inteligente com fornecedores e prestadores',
      'Acompanhamento de assembleias e atas',
    ],
    faqs: [
      {
        q: 'Atendem condomínios novos recém-implantados?',
        a: 'Sim, atuamos desde a assembleia de instalação até a gestão contínua.',
      },
    ],
  },
];

export const REGIONS = [
  {
    slug: 'sudeste',
    name: 'Sudeste',
    badge: 'SP • RJ • MG • ES',
    states: ['SP', 'RJ', 'MG', 'ES'],
    stateNames: ['São Paulo', 'Rio de Janeiro', 'Minas Gerais', 'Espírito Santo'],
    shortDesc:
      'Atendimento completo nas capitais, regiões metropolitanas, litoral e interior de São Paulo, Rio de Janeiro, Minas Gerais e Espírito Santo.',
    fullDesc:
      'A Região Sudeste concentra a maior rede de especialistas da Quarto Sala, com cobertura rápida em São Paulo, Rio de Janeiro, Maricá, Niterói, Campinas, Santos, Belo Horizonte, Vitória e dezenas de municípios próximos.',
    highlights: [
      'Resposta média via WhatsApp em menos de 15 minutos',
      'Cobertura intensa em capitais, Região dos Lagos, Grande SP, Grande BH e Grande Vitória',
      'Profissionais para diárias residenciais, reformas e gestão condominial',
    ],
    featuredCities: [
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Maricá', citySlug: 'marica', price: 'R$ 140 a R$ 250/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Niterói', citySlug: 'niteroi', price: 'R$ 160 a R$ 280/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Rio de Janeiro', citySlug: 'rio-de-janeiro', price: 'R$ 150 a R$ 270/dia', isCapital: true },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'São Gonçalo', citySlug: 'sao-goncalo', price: 'R$ 140 a R$ 240/dia' },
      { state: 'SP', stateName: 'São Paulo', city: 'São Paulo', citySlug: 'sao-paulo', price: 'R$ 160 a R$ 280/dia', isCapital: true },
      { state: 'SP', stateName: 'São Paulo', city: 'Campinas', citySlug: 'campinas', price: 'R$ 150 a R$ 260/dia' },
      { state: 'SP', stateName: 'São Paulo', city: 'Santos', citySlug: 'santos', price: 'R$ 150 a R$ 270/dia' },
      { state: 'SP', stateName: 'São Paulo', city: 'Ribeirão Preto', citySlug: 'ribeirao-preto', price: 'R$ 140 a R$ 250/dia' },
      { state: 'MG', stateName: 'Minas Gerais', city: 'Belo Horizonte', citySlug: 'belo-horizonte', price: 'R$ 140 a R$ 240/dia', isCapital: true },
      { state: 'ES', stateName: 'Espírito Santo', city: 'Vitória', citySlug: 'vitoria', price: 'R$ 140 a R$ 250/dia', isCapital: true },
      { state: 'ES', stateName: 'Espírito Santo', city: 'Vila Velha', citySlug: 'vila-velha', price: 'R$ 140 a R$ 240/dia' },
    ],
  },
  {
    slug: 'sul',
    name: 'Sul',
    badge: 'PR • RS • SC',
    states: ['PR', 'RS', 'SC'],
    stateNames: ['Paraná', 'Rio Grande do Sul', 'Santa Catarina'],
    shortDesc:
      'Profissionais verificados no Paraná, Santa Catarina e Rio Grande do Sul para manutenção, limpeza, reformas e serviços condominiais.',
    fullDesc:
      'Na Região Sul, conectamos moradores e síndicos de Curitiba, Porto Alegre, Florianópolis, Joinville, Londrina, Caxias do Sul, Blumenau e Balneário Camboriú diretamente a especialistas qualificados.',
    highlights: [
      'Equipes especializadas em climatização, aquecimento, reformas e limpeza',
      'Atendimento direto nas capitais e principais polos do interior e litoral',
      'Orçamento transparente direto pelo WhatsApp sem intermediação',
    ],
    featuredCities: [
      { state: 'PR', stateName: 'Paraná', city: 'Curitiba', citySlug: 'curitiba', price: 'R$ 150 a R$ 260/dia', isCapital: true },
      { state: 'PR', stateName: 'Paraná', city: 'Londrina', citySlug: 'londrina', price: 'R$ 140 a R$ 240/dia' },
      { state: 'PR', stateName: 'Paraná', city: 'Maringá', citySlug: 'maringa', price: 'R$ 140 a R$ 240/dia' },
      { state: 'RS', stateName: 'Rio Grande do Sul', city: 'Porto Alegre', citySlug: 'porto-alegre', price: 'R$ 150 a R$ 270/dia', isCapital: true },
      { state: 'RS', stateName: 'Rio Grande do Sul', city: 'Caxias do Sul', citySlug: 'caxias-do-sul', price: 'R$ 145 a R$ 255/dia' },
      { state: 'RS', stateName: 'Rio Grande do Sul', city: 'Pelotas', citySlug: 'pelotas', price: 'R$ 135 a R$ 235/dia' },
      { state: 'SC', stateName: 'Santa Catarina', city: 'Florianópolis', citySlug: 'florianopolis', price: 'R$ 160 a R$ 290/dia', isCapital: true },
      { state: 'SC', stateName: 'Santa Catarina', city: 'Joinville', citySlug: 'joinville', price: 'R$ 150 a R$ 260/dia' },
      { state: 'SC', stateName: 'Santa Catarina', city: 'Blumenau', citySlug: 'blumenau', price: 'R$ 150 a R$ 260/dia' },
      { state: 'SC', stateName: 'Santa Catarina', city: 'Balneário Camboriú', citySlug: 'balneario-camboriu', price: 'R$ 160 a R$ 290/dia' },
    ],
  },
  {
    slug: 'centro-oeste',
    name: 'Centro-Oeste',
    badge: 'DF • GO • MT • MS',
    states: ['DF', 'GO', 'MT', 'MS'],
    stateNames: ['Distrito Federal', 'Goiás', 'Mato Grosso', 'Mato Grosso do Sul'],
    shortDesc:
      'Cobertura ágil em Brasília, Goiânia, Cuiabá, Campo Grande e cidades estratégicas do Centro-Oeste brasileiro.',
    fullDesc:
      'Para apartamentos, casas em condomínios fechados e edifícios comerciais no Centro-Oeste, a Quarto Sala oferece contato imediato com faxineiras, eletricistas, instaladores de ar-condicionado e jardineiros.',
    highlights: [
      'Cobertura em todas as regiões administrativas do DF e capitais do Centro-Oeste',
      'Especialistas em instalação e limpeza de ar-condicionado e jardinagem',
      'Contratação direta com o profissional via WhatsApp',
    ],
    featuredCities: [
      { state: 'DF', stateName: 'Distrito Federal', city: 'Brasília', citySlug: 'brasilia', price: 'R$ 170 a R$ 300/dia', isCapital: true },
      { state: 'GO', stateName: 'Goiás', city: 'Goiânia', citySlug: 'goiania', price: 'R$ 140 a R$ 250/dia', isCapital: true },
      { state: 'GO', stateName: 'Goiás', city: 'Anápolis', citySlug: 'anapolis', price: 'R$ 135 a R$ 235/dia' },
      { state: 'GO', stateName: 'Goiás', city: 'Aparecida de Goiânia', citySlug: 'aparecida-de-goiania', price: 'R$ 135 a R$ 240/dia' },
      { state: 'MT', stateName: 'Mato Grosso', city: 'Cuiabá', citySlug: 'cuiaba', price: 'R$ 140 a R$ 250/dia', isCapital: true },
      { state: 'MS', stateName: 'Mato Grosso do Sul', city: 'Campo Grande', citySlug: 'campo-grande', price: 'R$ 140 a R$ 250/dia', isCapital: true },
      { state: 'MS', stateName: 'Mato Grosso do Sul', city: 'Dourados', citySlug: 'dourados', price: 'R$ 135 a R$ 230/dia' },
    ],
  },
  {
    slug: 'nordeste',
    name: 'Nordeste',
    badge: 'BA • CE • PE • RN • +5',
    states: ['BA', 'CE', 'PE', 'RN', 'MA', 'PB', 'AL', 'PI', 'SE'],
    stateNames: [
      'Bahia',
      'Ceará',
      'Pernambuco',
      'Rio Grande do Norte',
      'Maranhão',
      'Paraíba',
      'Alagoas',
      'Piauí',
      'Sergipe',
    ],
    shortDesc:
      'Todos os 9 estados do Nordeste atendidos com profissionais para limpeza, ar-condicionado, elétrica, pintura e condomínios.',
    fullDesc:
      'Do litoral às regiões metropolitanas do Nordeste, conectamos residências e condomínios em Salvador, Fortaleza, Recife, Natal, João Pessoa, Maceió, São Luís, Teresina, Aracaju e cidades polo.',
    highlights: [
      'Presença nas 9 capitais nordestinas e principais municípios do interior',
      'Alta disponibilidade em climatização, limpeza residencial e manutenção predial',
      'Orçamento rápido direto no WhatsApp sem comissão',
    ],
    featuredCities: [
      { state: 'BA', stateName: 'Bahia', city: 'Salvador', citySlug: 'salvador', price: 'R$ 130 a R$ 230/dia', isCapital: true },
      { state: 'BA', stateName: 'Bahia', city: 'Feira de Santana', citySlug: 'feira-de-santana', price: 'R$ 125 a R$ 220/dia' },
      { state: 'CE', stateName: 'Ceará', city: 'Fortaleza', citySlug: 'fortaleza', price: 'R$ 130 a R$ 230/dia', isCapital: true },
      { state: 'CE', stateName: 'Ceará', city: 'Juazeiro do Norte', citySlug: 'juazeiro-do-norte', price: 'R$ 120 a R$ 210/dia' },
      { state: 'PE', stateName: 'Pernambuco', city: 'Recife', citySlug: 'recife', price: 'R$ 130 a R$ 240/dia', isCapital: true },
      { state: 'PE', stateName: 'Pernambuco', city: 'Olinda', citySlug: 'olinda', price: 'R$ 130 a R$ 230/dia' },
      { state: 'RN', stateName: 'Rio Grande do Norte', city: 'Natal', citySlug: 'natal', price: 'R$ 130 a R$ 230/dia', isCapital: true },
      { state: 'MA', stateName: 'Maranhão', city: 'São Luís', citySlug: 'sao-luis', price: 'R$ 130 a R$ 230/dia', isCapital: true },
      { state: 'PB', stateName: 'Paraíba', city: 'João Pessoa', citySlug: 'joao-pessoa', price: 'R$ 130 a R$ 230/dia', isCapital: true },
      { state: 'AL', stateName: 'Alagoas', city: 'Maceió', citySlug: 'maceio', price: 'R$ 130 a R$ 230/dia', isCapital: true },
      { state: 'PI', stateName: 'Piauí', city: 'Teresina', citySlug: 'teresina', price: 'R$ 125 a R$ 220/dia', isCapital: true },
      { state: 'SE', stateName: 'Sergipe', city: 'Aracaju', citySlug: 'aracaju', price: 'R$ 130 a R$ 230/dia', isCapital: true },
    ],
  },
  {
    slug: 'norte',
    name: 'Norte',
    badge: 'AM • PA • TO • RO • +3',
    states: ['AM', 'PA', 'TO', 'RO', 'AP', 'RR', 'AC'],
    stateNames: ['Amazonas', 'Pará', 'Tocantins', 'Rondônia', 'Amapá', 'Roraima', 'Acre'],
    shortDesc:
      'Atendimento nas capitais e principais municípios da Região Norte com foco em climatização, limpeza, elétrica e reformas.',
    fullDesc:
      'Cobertura completa nos 7 estados da Região Norte: Manaus, Belém, Santarém, Parauapebas, Palmas, Porto Velho, Macapá, Boa Vista e Rio Branco com contato direto com prestadores locais.',
    highlights: [
      'Cobertura em todas as 7 capitais do Norte e polos econômicos do Pará',
      'Forte demanda em ar-condicionado, instalações elétricas e conservação residencial',
      'Atendimento direto e sem burocracia pelo WhatsApp',
    ],
    featuredCities: [
      { state: 'AM', stateName: 'Amazonas', city: 'Manaus', citySlug: 'manaus', price: 'R$ 140 a R$ 250/dia', isCapital: true },
      { state: 'PA', stateName: 'Pará', city: 'Belém', citySlug: 'belem', price: 'R$ 130 a R$ 240/dia', isCapital: true },
      { state: 'PA', stateName: 'Pará', city: 'Santarém', citySlug: 'santarem', price: 'R$ 130 a R$ 230/dia' },
      { state: 'PA', stateName: 'Pará', city: 'Parauapebas', citySlug: 'parauapebas', price: 'R$ 140 a R$ 250/dia' },
      { state: 'TO', stateName: 'Tocantins', city: 'Palmas', citySlug: 'palmas', price: 'R$ 135 a R$ 240/dia', isCapital: true },
      { state: 'RO', stateName: 'Rondônia', city: 'Porto Velho', citySlug: 'porto-velho', price: 'R$ 135 a R$ 240/dia', isCapital: true },
      { state: 'AP', stateName: 'Amapá', city: 'Macapá', citySlug: 'macapa', price: 'R$ 135 a R$ 240/dia', isCapital: true },
      { state: 'RR', stateName: 'Roraima', city: 'Boa Vista', citySlug: 'boa-vista', price: 'R$ 135 a R$ 240/dia', isCapital: true },
      { state: 'AC', stateName: 'Acre', city: 'Rio Branco', citySlug: 'rio-branco', price: 'R$ 130 a R$ 230/dia', isCapital: true },
    ],
  },
];

// Explicit local city + service featured links across all 5 regions
export const LOCAL_SERVICE_LINKS = {
  sudeste: [
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Maricá', citySlug: 'marica', service: 'Eletricista Residencial', serviceSlug: 'eletricista' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Maricá', citySlug: 'marica', service: 'Faxineira Residencial', serviceSlug: 'faxineira' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Maricá', citySlug: 'marica', service: 'Pintor Profissional', serviceSlug: 'pintor' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Maricá', citySlug: 'marica', service: 'Encanador e Caça-Vazamentos', serviceSlug: 'encanador' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Niterói', citySlug: 'niteroi', service: 'Faxineira Residencial', serviceSlug: 'faxineira' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Niterói', citySlug: 'niteroi', service: 'Eletricista Residencial', serviceSlug: 'eletricista' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Niterói', citySlug: 'niteroi', service: 'Reforma Residencial', serviceSlug: 'reforma-residencial' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Rio de Janeiro', citySlug: 'rio-de-janeiro', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Rio de Janeiro', citySlug: 'rio-de-janeiro', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Rio de Janeiro', citySlug: 'rio-de-janeiro', service: 'Limpeza de Condomínio', serviceSlug: 'limpeza-condominio', isCapital: true },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'São Gonçalo', citySlug: 'sao-goncalo', service: 'Pintor Profissional', serviceSlug: 'pintor' },
    { state: 'SP', stateName: 'São Paulo', city: 'São Paulo', citySlug: 'sao-paulo', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'SP', stateName: 'São Paulo', city: 'São Paulo', citySlug: 'sao-paulo', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'SP', stateName: 'São Paulo', city: 'São Paulo', citySlug: 'sao-paulo', service: 'Instalação e Manutenção de Ar Condicionado', serviceSlug: 'ar-condicionado', isCapital: true },
    { state: 'SP', stateName: 'São Paulo', city: 'Campinas', citySlug: 'campinas', service: 'Faxineira Residencial', serviceSlug: 'faxineira' },
    { state: 'SP', stateName: 'São Paulo', city: 'Campinas', citySlug: 'campinas', service: 'Encanador e Caça-Vazamentos', serviceSlug: 'encanador' },
    { state: 'SP', stateName: 'São Paulo', city: 'Santos', citySlug: 'santos', service: 'Higienização de Estofados', serviceSlug: 'higienizacao-estofados' },
    { state: 'SP', stateName: 'São Paulo', city: 'Ribeirão Preto', citySlug: 'ribeirao-preto', service: 'Pintor Profissional', serviceSlug: 'pintor' },
    { state: 'MG', stateName: 'Minas Gerais', city: 'Belo Horizonte', citySlug: 'belo-horizonte', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'MG', stateName: 'Minas Gerais', city: 'Belo Horizonte', citySlug: 'belo-horizonte', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'MG', stateName: 'Minas Gerais', city: 'Belo Horizonte', citySlug: 'belo-horizonte', service: 'Cuidador de Idosos', serviceSlug: 'cuidador-idosos', isCapital: true },
    { state: 'ES', stateName: 'Espírito Santo', city: 'Vitória', citySlug: 'vitoria', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'ES', stateName: 'Espírito Santo', city: 'Vitória', citySlug: 'vitoria', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'ES', stateName: 'Espírito Santo', city: 'Vila Velha', citySlug: 'vila-velha', service: 'Pintor Profissional', serviceSlug: 'pintor' },
  ],
  sul: [
    { state: 'PR', stateName: 'Paraná', city: 'Curitiba', citySlug: 'curitiba', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'PR', stateName: 'Paraná', city: 'Curitiba', citySlug: 'curitiba', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'PR', stateName: 'Paraná', city: 'Curitiba', citySlug: 'curitiba', service: 'Cuidador de Idosos', serviceSlug: 'cuidador-idosos', isCapital: true },
    { state: 'PR', stateName: 'Paraná', city: 'Londrina', citySlug: 'londrina', service: 'Pintor Profissional', serviceSlug: 'pintor' },
    { state: 'PR', stateName: 'Paraná', city: 'Maringá', citySlug: 'maringa', service: 'Encanador e Caça-Vazamentos', serviceSlug: 'encanador' },
    { state: 'RS', stateName: 'Rio Grande do Sul', city: 'Porto Alegre', citySlug: 'porto-alegre', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'RS', stateName: 'Rio Grande do Sul', city: 'Porto Alegre', citySlug: 'porto-alegre', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'RS', stateName: 'Rio Grande do Sul', city: 'Caxias do Sul', citySlug: 'caxias-do-sul', service: 'Higienização de Estofados', serviceSlug: 'higienizacao-estofados' },
    { state: 'RS', stateName: 'Rio Grande do Sul', city: 'Pelotas', citySlug: 'pelotas', service: 'Reforma Residencial', serviceSlug: 'reforma-residencial' },
    { state: 'SC', stateName: 'Santa Catarina', city: 'Florianópolis', citySlug: 'florianopolis', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'SC', stateName: 'Santa Catarina', city: 'Florianópolis', citySlug: 'florianopolis', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'SC', stateName: 'Santa Catarina', city: 'Joinville', citySlug: 'joinville', service: 'Pintor Profissional', serviceSlug: 'pintor' },
    { state: 'SC', stateName: 'Santa Catarina', city: 'Blumenau', citySlug: 'blumenau', service: 'Instalação e Manutenção de Ar Condicionado', serviceSlug: 'ar-condicionado' },
    { state: 'SC', stateName: 'Santa Catarina', city: 'Balneário Camboriú', citySlug: 'balneario-camboriu', service: 'Limpeza de Condomínio', serviceSlug: 'limpeza-condominio' },
  ],
  'centro-oeste': [
    { state: 'DF', stateName: 'Distrito Federal', city: 'Brasília', citySlug: 'brasilia', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'DF', stateName: 'Distrito Federal', city: 'Brasília', citySlug: 'brasilia', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'DF', stateName: 'Distrito Federal', city: 'Brasília', citySlug: 'brasilia', service: 'Limpeza de Condomínio', serviceSlug: 'limpeza-condominio', isCapital: true },
    { state: 'GO', stateName: 'Goiás', city: 'Goiânia', citySlug: 'goiania', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'GO', stateName: 'Goiás', city: 'Goiânia', citySlug: 'goiania', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'GO', stateName: 'Goiás', city: 'Anápolis', citySlug: 'anapolis', service: 'Pintor Profissional', serviceSlug: 'pintor' },
    { state: 'GO', stateName: 'Goiás', city: 'Aparecida de Goiânia', citySlug: 'aparecida-de-goiania', service: 'Encanador e Caça-Vazamentos', serviceSlug: 'encanador' },
    { state: 'MT', stateName: 'Mato Grosso', city: 'Cuiabá', citySlug: 'cuiaba', service: 'Instalação e Manutenção de Ar Condicionado', serviceSlug: 'ar-condicionado', isCapital: true },
    { state: 'MT', stateName: 'Mato Grosso', city: 'Cuiabá', citySlug: 'cuiaba', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'MS', stateName: 'Mato Grosso do Sul', city: 'Campo Grande', citySlug: 'campo-grande', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'MS', stateName: 'Mato Grosso do Sul', city: 'Campo Grande', citySlug: 'campo-grande', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'MS', stateName: 'Mato Grosso do Sul', city: 'Dourados', citySlug: 'dourados', service: 'Reforma Residencial', serviceSlug: 'reforma-residencial' },
  ],
  nordeste: [
    { state: 'BA', stateName: 'Bahia', city: 'Salvador', citySlug: 'salvador', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'BA', stateName: 'Bahia', city: 'Salvador', citySlug: 'salvador', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'BA', stateName: 'Bahia', city: 'Feira de Santana', citySlug: 'feira-de-santana', service: 'Pintor Profissional', serviceSlug: 'pintor' },
    { state: 'CE', stateName: 'Ceará', city: 'Fortaleza', citySlug: 'fortaleza', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'CE', stateName: 'Ceará', city: 'Fortaleza', citySlug: 'fortaleza', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'CE', stateName: 'Ceará', city: 'Juazeiro do Norte', citySlug: 'juazeiro-do-norte', service: 'Encanador e Caça-Vazamentos', serviceSlug: 'encanador' },
    { state: 'PE', stateName: 'Pernambuco', city: 'Recife', citySlug: 'recife', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'PE', stateName: 'Pernambuco', city: 'Recife', citySlug: 'recife', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'RN', stateName: 'Rio Grande do Norte', city: 'Natal', citySlug: 'natal', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'MA', stateName: 'Maranhão', city: 'São Luís', citySlug: 'sao-luis', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'PB', stateName: 'Paraíba', city: 'João Pessoa', citySlug: 'joao-pessoa', service: 'Pintor Profissional', serviceSlug: 'pintor', isCapital: true },
    { state: 'AL', stateName: 'Alagoas', city: 'Maceió', citySlug: 'maceio', service: 'Instalação e Manutenção de Ar Condicionado', serviceSlug: 'ar-condicionado', isCapital: true },
    { state: 'PI', stateName: 'Piauí', city: 'Teresina', citySlug: 'teresina', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'SE', stateName: 'Sergipe', city: 'Aracaju', citySlug: 'aracaju', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'PE', stateName: 'Pernambuco', city: 'Olinda', citySlug: 'olinda', service: 'Reforma Residencial', serviceSlug: 'reforma-residencial' },
  ],
  norte: [
    { state: 'AM', stateName: 'Amazonas', city: 'Manaus', citySlug: 'manaus', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'AM', stateName: 'Amazonas', city: 'Manaus', citySlug: 'manaus', service: 'Instalação e Manutenção de Ar Condicionado', serviceSlug: 'ar-condicionado', isCapital: true },
    { state: 'PA', stateName: 'Pará', city: 'Belém', citySlug: 'belem', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'PA', stateName: 'Pará', city: 'Belém', citySlug: 'belem', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'PA', stateName: 'Pará', city: 'Santarém', citySlug: 'santarem', service: 'Pintor Profissional', serviceSlug: 'pintor' },
    { state: 'PA', stateName: 'Pará', city: 'Parauapebas', citySlug: 'parauapebas', service: 'Pequenos Reparos (Marido de Aluguel)', serviceSlug: 'pequenos-reparos' },
    { state: 'TO', stateName: 'Tocantins', city: 'Palmas', citySlug: 'palmas', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'RO', stateName: 'Rondônia', city: 'Porto Velho', citySlug: 'porto-velho', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'AP', stateName: 'Amapá', city: 'Macapá', citySlug: 'macapa', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'RR', stateName: 'Roraima', city: 'Boa Vista', citySlug: 'boa-vista', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
  ],
};

// Lookup helpers
export function getServiceBySlug(slug) {
  return SERVICES.find((s) => s.slug === slug) || null;
}

export function getRegionBySlug(slug) {
  return REGIONS.find((r) => r.slug === slug) || null;
}

export function getAllCitiesFlat() {
  const map = new Map();
  REGIONS.forEach((region) => {
    region.featuredCities.forEach((city) => {
      const key = `${city.state.toLowerCase()}/${city.citySlug}`;
      if (!map.has(key)) {
        map.set(key, { ...city, regionSlug: region.slug, regionName: region.name });
      }
    });
  });
  return Array.from(map.values());
}

export function getCityInfo(uf, citySlug) {
  const normUf = (uf || '').toLowerCase();
  const normCity = (citySlug || '').toLowerCase();
  const all = getAllCitiesFlat();
  const found = all.find(
    (c) => c.state.toLowerCase() === normUf && c.citySlug.toLowerCase() === normCity
  );
  if (found) return found;

  // Fallback readable formatting for any valid slug
  const formattedName = normCity
    .split('-')
    .map((w) => (w.length > 2 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(' ');
  return {
    state: normUf.toUpperCase(),
    stateName: normUf.toUpperCase(),
    city: formattedName,
    citySlug: normCity,
    price: 'R$ 150 a R$ 280/dia',
    regionSlug: 'sudeste',
    regionName: 'Brasil',
  };
}

export function getAllStaticRoutes() {
  const routes = new Set(['/', '/servicos', '/regioes']);

  SERVICES.forEach((s) => {
    routes.add(`/servicos/${s.slug}`);
  });

  REGIONS.forEach((r) => {
    routes.add(`/regioes/${r.slug}`);
  });

  Object.values(LOCAL_SERVICE_LINKS).forEach((list) => {
    list.forEach((item) => {
      routes.add(`/${item.state.toLowerCase()}/${item.citySlug}/${item.serviceSlug}`);
    });
  });

  return Array.from(routes);
}
