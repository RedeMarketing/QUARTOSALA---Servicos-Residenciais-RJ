export const SITE_URL = 'https://www.quartosalaservicos.com.br';
export const WHATSAPP_NUMBER = '5522920127037';
export const WHATSAPP_DISPLAY = '(22) 92012-7037';
export const WHATSAPP_SCHEMA_TEL = '+55-22-92012-7037';
export const CONTACT_EMAIL = 'redemarketingblog@gmail.com';

export const CATEGORIES = [
  {
    id: 'limpeza',
    name: 'Limpeza e Conservação',
    icon: '🧹',
    description:
      'Todos os prestadores cadastrados no Rio de Janeiro passam por verificação de idoneidade, referências profissionais e histórico de avaliações antes de atender solicitações da Quarto Sala.',
  },
  {
    id: 'cuidadores',
    name: 'Cuidadores e Saúde',
    icon: '👵',
    description:
      'Cuidado humanizado e suporte integral para seus entes queridos com profissionais capacitados, histórico referenciado e dedicação exclusiva em todo o RJ.',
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
      'Soluções integradas para condomínios horizontais e verticais no Estado do Rio de Janeiro: portaria, conservação predial preventiva e segurança.',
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
      'Contrate diaristas e faxineiras residenciais verificadas no Estado do Rio de Janeiro para limpeza pesada, manutenção semanal ou faxina completa em casas e apartamentos. Negociação direta pelo WhatsApp, sem intermediários nem taxas escondidas.',
    priceRange: 'R$ 150 a R$ 280 por dia',
    highlights: [
      'Limpeza detalhada de cozinha, banheiros, quartos e salas',
      'Profissionais com referências verificadas no seu município do RJ',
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
      'Equipes e profissionais especializados em conservação condominial no Rio de Janeiro para manter portarias, halls, escadarias, salões de festas e garagens sempre limpos e higienizados.',
    priceRange: 'Sob consulta mensal',
    highlights: [
      'Cronograma diário ou semanal adaptado ao porte do condomínio',
      'Higienização de áreas comuns, elevadores e garagens',
      'Atendimento direto a síndicos e administradoras no RJ',
      'Orçamentos rápidos sem taxa de intermediação',
    ],
    faqs: [
      {
        q: 'Atendem condomínios pequenos sem portaria 24h?',
        a: 'Sim, atendemos desde edifícios residenciais compactos com visita semanal até grandes condomínios com escala diária em todo o RJ.',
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
      'Serviço técnico de limpeza pós-obra para imóveis recém-reformados ou recém-entregues pela construtora no Estado do RJ. Remoção segura de respingos de tinta, cimento, poeira fina em esquadrias, vidros e porcelanatos sem riscar superfícies.',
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
      'Higienização e impermeabilização profissional a domicílio no RJ com extratora de alta potência para eliminação de ácaros, fungos, odores e manchas em sofás, colchões, cadeiras estofadas e tapetes.',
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
      'Limpeza e sanitização de reservatórios e caixas d’água residenciais e condominiais no Rio de Janeiro seguindo boas práticas de higiene, com escovação, enxágue e desinfecção segura.',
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
      'Passadeiras e profissionais de lavanderia residencial no RJ para organização do guarda-roupa, lavagem delicada e passadoria impecável no seu domicílio ou com retirada.',
    priceRange: 'R$ 100 a R$ 200 por diária',
    highlights: [
      'Passadoria cuidadosa de camisas sociais, linho e tecidos delicados',
      'Organização e dobra padronizada de armários',
      'Atendimento avulso ou semanal direto via WhatsApp',
    ],
    faqs: [
      {
        q: 'A profissional passa roupas na minha residência?',
        a: 'Sim, você pode agendar a diária em sua residência ou combinar retirada e entrega conforme disponibilidade na sua cidade do RJ.',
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
      'Cuidadores de idosos experientes e referenciados em todo o Estado do Rio de Janeiro para acompanhamento domiciliar em turnos diurnos, noturnos ou plantões. Atenção integral à higiene, alimentação, horários de medicação e bem-estar.',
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
      'Acompanhantes hospitalares preparados para oferecer apoio contínuo a pacientes internados em hospitais do Rio de Janeiro ou em recuperação pós-cirúrgica domiciliar.',
    priceRange: 'R$ 180 a R$ 320 por turno',
    highlights: [
      'Turnos diurnos e noturnos em hospitais e clínicas do RJ',
      'Apoio em pós-operatório e alta hospitalar',
      'Relato constante da evolução para os familiares',
    ],
    faqs: [
      {
        q: 'Atendem solicitações de urgência para o mesmo dia?',
        a: 'Sim, conectamos você rapidamente com profissionais disponíveis no seu município do RJ para cobertura imediata.',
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
      'Babás de confiança no RJ para cuidados diários, folguistas de fim de semana ou apoio noturno. Profissionais atentas à segurança, rotina de sono, preparo de refeições e atividades educativas.',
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
      'Técnicos de enfermagem e enfermeiros graduados para atendimento home care no Estado do Rio de Janeiro: curativos complexos, retirada de pontos, aplicação de injetáveis, sondas e monitoramento de sinais vitais.',
    priceRange: 'R$ 180 a R$ 350 por visita',
    highlights: [
      'Registro ativo no conselho profissional (COREN-RJ)',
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
    slug: 'terapeuta-ocupacional',
    title: 'Terapeuta Ocupacional',
    categoryId: 'cuidadores',
    categoryName: 'Cuidadores e Saúde',
    icon: '🧠',
    shortDesc: 'Reabilitação cognitiva e motora para autonomia e qualidade de vida no lar.',
    fullDesc:
      'Sessões domiciliares de terapia ocupacional no RJ voltadas para reabilitação motora, estimulação cognitiva em idosos e adaptação de ambientes residenciais para maior autonomia e prevenção de quedas.',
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
      'Jardineiros profissionais no Estado do Rio de Janeiro para manutenção de jardins residenciais, vasos, hortas e áreas verdes condominiais. Cuidado técnico com adubação, controle orgânico de pragas e renovação de canteiros.',
    priceRange: 'R$ 150 a R$ 300 por visita',
    highlights: [
      'Limpeza de canteiros, adubação e troca de substrato',
      'Poda ornamental de arbustos e flores',
      'Identificação e tratamento de pragas em plantas',
    ],
    faqs: [
      {
        q: 'O jardineiro leva as próprias ferramentas?',
        a: 'Sim, a maioria dos jardineiros parceiros no RJ possui equipamentos próprios de poda e corte.',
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
      'Transforme varandas, quintais, sítios e áreas de lazer condominiais no RJ com projetos paisagísticos adequados ao clima fluminense, seleção de espécies de baixa manutenção e composição estética duradoura.',
    priceRange: 'Sob projeto técnico',
    highlights: [
      'Escolha estratégica de plantas para áreas litorâneas, serranas e urbanas do RJ',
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
      'Corte de gramado residencial, chácaras, sítios e áreas verdes de condomínios no RJ com roçadeiras e cortadores profissionais, acabamento em bordas e ensacamento das aparas.',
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
      'Serviço especializado no RJ de poda de formação, limpeza de galhos secos e alinhamento estético de cercas vivas com segurança e respeito às normas ambientais.',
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
      'Sistemas automatizados de irrigação por gotejamento ou aspersão com temporizadores para manter gramados e jardins no RJ sempre verdes com economia de água.',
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
      'Contrate eletricistas residenciais e prediais no Estado do Rio de Janeiro para reparos urgentes, troca de disjuntores, instalação de chuveiros, luminárias, ventiladores de teto e revisão completa do quadro elétrico.',
    priceRange: 'R$ 120 a R$ 280 por ponto/visita',
    highlights: [
      'Atendimento ágil para quedas de energia e curtos-circuitos no RJ',
      'Instalação de tomadas 220V, chuveiros e cooktop',
      'Balanceamento de fases e troca de quadro de distribuição',
      'Orçamento direto com o profissional sem intermediários',
    ],
    faqs: [
      {
        q: 'O eletricista atende emergências no mesmo dia?',
        a: 'Sim, em todas as regiões do Rio de Janeiro há profissionais disponíveis para atendimento emergencial rápido via WhatsApp.',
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
      'Encanadores especializados no RJ para reparo de vazamentos ocultos, troca de registros, válvulas Hydra, caixas acopladas, desentupimento de pias e ralos, e manutenção hidráulica residencial ou condominial.',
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
      'Pintores caprichosos no Rio de Janeiro para pintura interna e externa de apartamentos, casas e fachadas condominiais. Proteção completa de móveis e pisos, preparação com massa corrida/acrílica e acabamento fino.',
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
      'Pedreiros, azulejistas e gesseiros qualificados no RJ para reformas de banheiros, cozinhas, salas e imóveis completos. Execução limpa, cumprimento de prazos e acompanhamento transparente.',
    priceRange: 'Sob vistoria técnica',
    highlights: [
      'Assentamento de porcelanatos e revestimentos de grande formato',
      'Paredes e forros em drywall e gesso acartonado',
      'Alvenaria, contrapiso, impermeabilização e acabamentos',
    ],
    faqs: [
      {
        q: 'É possível contratar apenas para reformar um banheiro ou cozinha?',
        a: 'Sim, atendemos tanto pequenas reformas pontuais quanto obras residenciais completas em todo o RJ.',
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
      'Profissional faz-tudo no Rio de Janeiro para resolver em uma única visita todas as pendências da casa: instalação de suporte de TV, varão de cortina, prateleiras, ajuste de portas de armário, fechaduras e vedações.',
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
      'Técnicos especializados em climatização no Estado do Rio de Janeiro para instalação dentro dos padrões dos fabricantes (preservando a garantia), higienização preventiva contra fungos e recarga de fluido refrigerante.',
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
      'Montadores experientes no RJ em móveis convencionais, modulados e planejados de todas as marcas. Nivelamento preciso de portas, regulagem de dobradiças, corrediças telescópicas e fixação segura em parede.',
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
      'Modernize a segurança do seu condomínio no Rio de Janeiro reduzindo custos fixos com soluções de portaria remota, monitoramento 24h, controle de acesso por reconhecimento facial e tag veicular.',
    priceRange: 'Sob plano condominial',
    highlights: [
      'Redução de até 50% nos custos operacionais de portaria',
      'Registro em nuvem de entradas de moradores, visitantes e entregas',
      'Atendimento consultivo para síndicos e conselhos no RJ',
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
      'Serviço dedicado de limpeza e conservação para áreas comuns de condomínios residenciais e comerciais no Estado do RJ, garantindo ambientes higienizados e ótima apresentação aos moradores.',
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
      'Empresas e técnicos especializados no RJ em manutenção preventiva e corretiva de elevadores, portões automáticos, bombas hidráulicas e geradores condominiais.',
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
      'Projetos de segurança patrimonial no Estado do Rio de Janeiro, instalação de câmeras HD com acesso remoto, alarmes perimetrais e controle rigoroso de portarias para condomínios horizontais e verticais.',
    priceRange: 'Sob escala de postos',
    highlights: [
      'Projeto personalizado para os pontos vulneráveis do condomínio',
      'Integração de câmeras CFTV e sensores de perímetro',
      'Suporte direto ao síndico no RJ',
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
      'Síndicos profissionais e consultoria de gestão condominial no RJ com foco em transparência financeira, redução de inadimplência, organização de manutenções obrigatórias e mediação eficiente.',
    priceRange: 'Sob dimensionamento de unidades',
    highlights: [
      'Prestação de contas mensal clara para todos os condôminos',
      'Negociação inteligente com fornecedores e prestadores do RJ',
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

// All 92 official municipalities of the State of Rio de Janeiro organized across 9 regions
export const REGIONS = [
  {
    slug: 'regiao-metropolitana',
    name: 'Região Metropolitana',
    badge: 'Capital • Niterói • Leste Fluminense',
    states: ['RJ'],
    stateNames: ['Rio de Janeiro'],
    shortDesc:
      'Atendimento completo na Capital (Rio de Janeiro), Niterói, São Gonçalo, Maricá, Itaboraí e municípios da Região Metropolitana Leste.',
    fullDesc:
      'A Região Metropolitana reúne a maior demanda por serviços residenciais e condominiais do Estado do Rio de Janeiro, com equipes prontas no Rio de Janeiro, Niterói, São Gonçalo, Maricá, Itaboraí, Magé, Guapimirim e região.',
    highlights: [
      'Resposta média via WhatsApp em menos de 15 minutos',
      'Forte presença em Zona Sul, Barra, Tijuca, Niterói, Maricá e São Gonçalo',
      'Profissionais para diárias residenciais, reformas e gestão condominial',
    ],
    featuredCities: [
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Rio de Janeiro', citySlug: 'rio-de-janeiro', price: 'R$ 150 a R$ 280/dia', isCapital: true },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Niterói', citySlug: 'niteroi', price: 'R$ 160 a R$ 280/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Maricá', citySlug: 'marica', price: 'R$ 140 a R$ 250/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'São Gonçalo', citySlug: 'sao-goncalo', price: 'R$ 140 a R$ 240/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Itaboraí', citySlug: 'itaborai', price: 'R$ 135 a R$ 230/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Magé', citySlug: 'mage', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Guapimirim', citySlug: 'guapimirim', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Cachoeiras de Macacu', citySlug: 'cachoeiras-de-macacu', price: 'R$ 130 a R$ 220/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Rio Bonito', citySlug: 'rio-bonito', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Tanguá', citySlug: 'tangua', price: 'R$ 130 a R$ 220/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Silva Jardim', citySlug: 'silva-jardim', price: 'R$ 130 a R$ 220/dia' },
    ],
  },
  {
    slug: 'baixada-fluminense',
    name: 'Baixada Fluminense',
    badge: '11 Municípios da Baixada',
    states: ['RJ'],
    stateNames: ['Rio de Janeiro'],
    shortDesc:
      'Cobertura ágil em Duque de Caxias, Nova Iguaçu, Belford Roxo, São João de Meriti, Nilópolis, Mesquita, Queimados, Itaguaí e região.',
    fullDesc:
      'Na Baixada Fluminense conectamos moradores, condomínios e comércios dos 11 municípios diretamente com eletricistas, encanadores, faxineiras, pintores e montadores de móveis da região.',
    highlights: [
      'Cobertura completa nos 11 municípios da Baixada Fluminense',
      'Atendimento ágil em residências, vilas e condomínios',
      'Orçamento direto pelo WhatsApp sem taxa de intermediação',
    ],
    featuredCities: [
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Duque de Caxias', citySlug: 'duque-de-caxias', price: 'R$ 140 a R$ 250/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Nova Iguaçu', citySlug: 'nova-iguacu', price: 'R$ 140 a R$ 250/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Belford Roxo', citySlug: 'belford-roxo', price: 'R$ 130 a R$ 230/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'São João de Meriti', citySlug: 'sao-joao-de-meriti', price: 'R$ 135 a R$ 235/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Nilópolis', citySlug: 'nilopolis', price: 'R$ 140 a R$ 240/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Mesquita', citySlug: 'mesquita', price: 'R$ 135 a R$ 235/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Queimados', citySlug: 'queimados', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Itaguaí', citySlug: 'itaguai', price: 'R$ 135 a R$ 240/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Seropédica', citySlug: 'seropedica', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Japeri', citySlug: 'japeri', price: 'R$ 125 a R$ 220/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Paracambi', citySlug: 'paracambi', price: 'R$ 125 a R$ 220/dia' },
    ],
  },
  {
    slug: 'regiao-dos-lagos',
    name: 'Região dos Lagos',
    badge: '9 Municípios Litorâneos',
    states: ['RJ'],
    stateNames: ['Rio de Janeiro'],
    shortDesc:
      'Profissionais verificados em Cabo Frio, Búzios, Arraial do Cabo, Araruama, Saquarema, São Pedro da Aldeia, Rio das Ostras e Iguaba Grande.',
    fullDesc:
      'Na Região dos Lagos atendemos casas de veraneio, pousadas, condomínios fechados e residências fixas com limpeza pós-obra, ar-condicionado, jardinagem, pintura e manutenção predial.',
    highlights: [
      'Especialistas em manutenção de casas de veraneio e condomínios litorâneos',
      'Forte demanda em ar-condicionado, jardinagem e pintura resistente à maresia',
      'Atendimento direto via WhatsApp em todos os 9 municípios',
    ],
    featuredCities: [
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Cabo Frio', citySlug: 'cabo-frio', price: 'R$ 150 a R$ 270/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Armação dos Búzios', citySlug: 'armacao-dos-buzios', price: 'R$ 160 a R$ 290/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Arraial do Cabo', citySlug: 'arraial-do-cabo', price: 'R$ 150 a R$ 265/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'São Pedro da Aldeia', citySlug: 'sao-pedro-da-aldeia', price: 'R$ 140 a R$ 245/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Araruama', citySlug: 'araruama', price: 'R$ 135 a R$ 240/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Saquarema', citySlug: 'saquarema', price: 'R$ 140 a R$ 250/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Iguaba Grande', citySlug: 'iguaba-grande', price: 'R$ 135 a R$ 240/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Rio das Ostras', citySlug: 'rio-das-ostras', price: 'R$ 150 a R$ 270/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Casimiro de Abreu', citySlug: 'casimiro-de-abreu', price: 'R$ 135 a R$ 230/dia' },
    ],
  },
  {
    slug: 'regiao-serrana',
    name: 'Região Serrana',
    badge: '14 Municípios da Serra',
    states: ['RJ'],
    stateNames: ['Rio de Janeiro'],
    shortDesc:
      'Cobertura completa em Petrópolis, Teresópolis, Nova Friburgo, Bom Jardim, Cordeiro, Cantagalo e municípios serranos.',
    fullDesc:
      'Na Região Serrana do Rio de Janeiro conectamos residências, sítios e condomínios em Petrópolis, Teresópolis, Nova Friburgo e cidades vizinhas com jardineiros, cuidadores, eletricistas e equipes de reforma.',
    highlights: [
      'Cobertura integral nos 14 municípios da Serra Fluminense',
      'Equipes preparadas para manutenção contra umidade e paisagismo serrano',
      'Orçamento transparente direto pelo WhatsApp',
    ],
    featuredCities: [
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Petrópolis', citySlug: 'petropolis', price: 'R$ 150 a R$ 265/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Teresópolis', citySlug: 'teresopolis', price: 'R$ 145 a R$ 260/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Nova Friburgo', citySlug: 'nova-friburgo', price: 'R$ 140 a R$ 250/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'São José do Vale do Rio Preto', citySlug: 'sao-jose-do-vale-do-rio-preto', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Bom Jardim', citySlug: 'bom-jardim', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Sumidouro', citySlug: 'sumidouro', price: 'R$ 125 a R$ 220/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Duas Barras', citySlug: 'duas-barras', price: 'R$ 125 a R$ 220/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Carmo', citySlug: 'carmo', price: 'R$ 125 a R$ 220/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Cantagalo', citySlug: 'cantagalo', price: 'R$ 125 a R$ 220/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Cordeiro', citySlug: 'cordeiro', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Macuco', citySlug: 'macuco', price: 'R$ 125 a R$ 220/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Santa Maria Madalena', citySlug: 'santa-maria-madalena', price: 'R$ 125 a R$ 220/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'São Sebastião do Alto', citySlug: 'sao-sebastiao-do-alto', price: 'R$ 125 a R$ 215/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Trajano de Moraes', citySlug: 'trajano-de-moraes', price: 'R$ 125 a R$ 215/dia' },
    ],
  },
  {
    slug: 'norte-fluminense',
    name: 'Norte Fluminense',
    badge: '9 Municípios do Norte RJ',
    states: ['RJ'],
    stateNames: ['Rio de Janeiro'],
    shortDesc:
      'Atendimento em Campos dos Goytacazes, Macaé, São João da Barra, Quissamã, São Fidélis e toda a região Norte Fluminense.',
    fullDesc:
      'Com destaque para Campos dos Goytacazes e Macaé, o Norte Fluminense conta com profissionais qualificados em climatização, limpeza residencial, reformas e conservação de condomínios.',
    highlights: [
      'Cobertura nos 9 municípios do Norte Fluminense',
      'Forte demanda atendida em ar-condicionado, elétrica e serviços condominiais',
      'Contato rápido sem taxas intermediárias via WhatsApp',
    ],
    featuredCities: [
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Campos dos Goytacazes', citySlug: 'campos-dos-goytacazes', price: 'R$ 140 a R$ 250/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Macaé', citySlug: 'macae', price: 'R$ 155 a R$ 275/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'São João da Barra', citySlug: 'sao-joao-da-barra', price: 'R$ 135 a R$ 235/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'São Francisco de Itabapoana', citySlug: 'sao-francisco-de-itabapoana', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'São Fidélis', citySlug: 'sao-fidelis', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Quissamã', citySlug: 'quissama', price: 'R$ 130 a R$ 230/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Carapebus', citySlug: 'carapebus', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Conceição de Macabu', citySlug: 'conceicao-de-macabu', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Cardoso Moreira', citySlug: 'cardoso-moreira', price: 'R$ 125 a R$ 215/dia' },
    ],
  },
  {
    slug: 'noroeste-fluminense',
    name: 'Noroeste Fluminense',
    badge: '13 Municípios do Noroeste',
    states: ['RJ'],
    stateNames: ['Rio de Janeiro'],
    shortDesc:
      'Todos os 13 municípios do Noroeste Fluminense: Itaperuna, Bom Jesus do Itabapoana, Santo Antônio de Pádua, Miracema e região.',
    fullDesc:
      'Atendimento residencial e comercial completo no Noroeste do Estado do Rio de Janeiro, abrangendo Itaperuna, Pádua, Bom Jesus, Miracema, Itaocara, Porciúncula e cidades vizinhas.',
    highlights: [
      'Cobertura nos 13 municípios do Noroeste Fluminense',
      'Profissionais locais verificados com atendimento rápido',
      'Negociação direta de diárias e empreitadas via WhatsApp',
    ],
    featuredCities: [
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Itaperuna', citySlug: 'itaperuna', price: 'R$ 135 a R$ 235/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Santo Antônio de Pádua', citySlug: 'santo-antonio-de-padua', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Bom Jesus do Itabapoana', citySlug: 'bom-jesus-do-itabapoana', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Miracema', citySlug: 'miracema', price: 'R$ 125 a R$ 220/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Itaocara', citySlug: 'itaocara', price: 'R$ 125 a R$ 220/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Cambuci', citySlug: 'cambuci', price: 'R$ 125 a R$ 215/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Aperibé', citySlug: 'aperibe', price: 'R$ 125 a R$ 215/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Italva', citySlug: 'italva', price: 'R$ 125 a R$ 215/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Natividade', citySlug: 'natividade', price: 'R$ 125 a R$ 215/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Porciúncula', citySlug: 'porciuncula', price: 'R$ 125 a R$ 215/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Laje do Muriaé', citySlug: 'laje-do-muriae', price: 'R$ 120 a R$ 210/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'São José de Ubá', citySlug: 'sao-jose-de-uba', price: 'R$ 120 a R$ 210/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Varre-Sai', citySlug: 'varre-sai', price: 'R$ 120 a R$ 210/dia' },
    ],
  },
  {
    slug: 'medio-paraiba',
    name: 'Médio Paraíba',
    badge: '12 Municípios do Sul Fluminense',
    states: ['RJ'],
    stateNames: ['Rio de Janeiro'],
    shortDesc:
      'Atendimento em Volta Redonda, Barra Mansa, Resende, Barra do Piraí, Valença, Itatiaia, Porto Real e municípios do Médio Paraíba.',
    fullDesc:
      'No Sul Fluminense e Vale do Paraíba, conectamos moradores e síndicos de Volta Redonda, Barra Mansa, Resende, Valença e todos os 12 municípios do Médio Paraíba diretamente a profissionais qualificados.',
    highlights: [
      'Cobertura nos 12 municípios do Médio Paraíba',
      'Forte atuação em reformas, elétrica, hidráulica e conservação condominial',
      'Orçamento rápido direto pelo WhatsApp',
    ],
    featuredCities: [
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Volta Redonda', citySlug: 'volta-redonda', price: 'R$ 145 a R$ 260/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Barra Mansa', citySlug: 'barra-mansa', price: 'R$ 140 a R$ 245/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Resende', citySlug: 'resende', price: 'R$ 145 a R$ 255/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Barra do Piraí', citySlug: 'barra-do-pirai', price: 'R$ 135 a R$ 235/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Valença', citySlug: 'valenca', price: 'R$ 135 a R$ 235/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Piraí', citySlug: 'pirai', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Pinheiral', citySlug: 'pinheiral', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Porto Real', citySlug: 'porto-real', price: 'R$ 135 a R$ 235/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Itatiaia', citySlug: 'itatiaia', price: 'R$ 140 a R$ 245/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Quatis', citySlug: 'quatis', price: 'R$ 130 a R$ 220/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Rio Claro', citySlug: 'rio-claro', price: 'R$ 130 a R$ 220/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Rio das Flores', citySlug: 'rio-das-flores', price: 'R$ 125 a R$ 215/dia' },
    ],
  },
  {
    slug: 'centro-sul-fluminense',
    name: 'Centro-Sul Fluminense',
    badge: '10 Municípios do Centro-Sul',
    states: ['RJ'],
    stateNames: ['Rio de Janeiro'],
    shortDesc:
      'Cobertura em Três Rios, Vassouras, Paraíba do Sul, Miguel Pereira, Paty do Alferes, Mendes e municípios vizinhos.',
    fullDesc:
      'Para casas urbanas, fazendas, sítios e condomínios no Centro-Sul Fluminense, conte com eletricistas, encanadores, jardineiros, cuidadores e diaristas de confiança com contato direto.',
    highlights: [
      'Todos os 10 municípios do Centro-Sul Fluminense atendidos',
      'Excelente cobertura para sítios, pousadas e residências em Miguel Pereira e Vassouras',
      'Atendimento direto sem intermediários',
    ],
    featuredCities: [
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Três Rios', citySlug: 'tres-rios', price: 'R$ 135 a R$ 240/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Vassouras', citySlug: 'vassouras', price: 'R$ 135 a R$ 235/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Paraíba do Sul', citySlug: 'paraiba-do-sul', price: 'R$ 130 a R$ 230/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Miguel Pereira', citySlug: 'miguel-pereira', price: 'R$ 135 a R$ 240/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Paty do Alferes', citySlug: 'paty-do-alferes', price: 'R$ 130 a R$ 230/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Mendes', citySlug: 'mendes', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Engenheiro Paulo de Frontin', citySlug: 'engenheiro-paulo-de-frontin', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Sapucaia', citySlug: 'sapucaia', price: 'R$ 125 a R$ 220/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Areal', citySlug: 'areal', price: 'R$ 130 a R$ 225/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Comendador Levy Gasparian', citySlug: 'comendador-levy-gasparian', price: 'R$ 125 a R$ 215/dia' },
    ],
  },
  {
    slug: 'costa-verde',
    name: 'Costa Verde',
    badge: 'Angra • Paraty • Mangaratiba',
    states: ['RJ'],
    stateNames: ['Rio de Janeiro'],
    shortDesc:
      'Atendimento especializado em Angra dos Reis, Paraty e Mangaratiba para condomínios costeiros, casas e pousadas.',
    fullDesc:
      'A Costa Verde fluminense conta com profissionais para limpeza pós-obra, manutenção de ar-condicionado, pintura impermeabilizante, jardinagem e zeladoria em condomínios e residências de Angra dos Reis, Paraty e Mangaratiba.',
    highlights: [
      'Cobertura completa em Angra dos Reis, Paraty e Mangaratiba',
      'Atendimento para condomínios náuticos, casas de temporada e residências',
      'Orçamento imediato pelo WhatsApp',
    ],
    featuredCities: [
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Angra dos Reis', citySlug: 'angra-dos-reis', price: 'R$ 155 a R$ 280/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Mangaratiba', citySlug: 'mangaratiba', price: 'R$ 150 a R$ 270/dia' },
      { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Paraty', citySlug: 'paraty', price: 'R$ 150 a R$ 270/dia' },
    ],
  },
];

// Featured local city + service links per RJ region
export const LOCAL_SERVICE_LINKS = {
  'regiao-metropolitana': [
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Rio de Janeiro', citySlug: 'rio-de-janeiro', service: 'Faxineira Residencial', serviceSlug: 'faxineira', isCapital: true },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Rio de Janeiro', citySlug: 'rio-de-janeiro', service: 'Eletricista Residencial', serviceSlug: 'eletricista', isCapital: true },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Rio de Janeiro', citySlug: 'rio-de-janeiro', service: 'Limpeza de Condomínio', serviceSlug: 'limpeza-condominio', isCapital: true },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Maricá', citySlug: 'marica', service: 'Eletricista Residencial', serviceSlug: 'eletricista' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Maricá', citySlug: 'marica', service: 'Faxineira Residencial', serviceSlug: 'faxineira' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Maricá', citySlug: 'marica', service: 'Pintor Profissional', serviceSlug: 'pintor' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Niterói', citySlug: 'niteroi', service: 'Faxineira Residencial', serviceSlug: 'faxineira' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Niterói', citySlug: 'niteroi', service: 'Reforma Residencial', serviceSlug: 'reforma-residencial' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'São Gonçalo', citySlug: 'sao-goncalo', service: 'Encanador e Caça-Vazamentos', serviceSlug: 'encanador' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Itaboraí', citySlug: 'itaborai', service: 'Pedreiro e Reforma Residencial', serviceSlug: 'reforma-residencial' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Magé', citySlug: 'mage', service: 'Eletricista Residencial', serviceSlug: 'eletricista' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Rio Bonito', citySlug: 'rio-bonito', service: 'Jardinagem Residencial', serviceSlug: 'jardinagem' },
  ],
  'baixada-fluminense': [
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Duque de Caxias', citySlug: 'duque-de-caxias', service: 'Faxineira Residencial', serviceSlug: 'faxineira' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Duque de Caxias', citySlug: 'duque-de-caxias', service: 'Eletricista Residencial', serviceSlug: 'eletricista' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Nova Iguaçu', citySlug: 'nova-iguacu', service: 'Instalação e Manutenção de Ar Condicionado', serviceSlug: 'ar-condicionado' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Nova Iguaçu', citySlug: 'nova-iguacu', service: 'Pintor Profissional', serviceSlug: 'pintor' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Belford Roxo', citySlug: 'belford-roxo', service: 'Encanador e Caça-Vazamentos', serviceSlug: 'encanador' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'São João de Meriti', citySlug: 'sao-joao-de-meriti', service: 'Montador de Móveis', serviceSlug: 'montador-moveis' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Nilópolis', citySlug: 'nilopolis', service: 'Limpeza de Condomínio', serviceSlug: 'limpeza-condominio' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Itaguaí', citySlug: 'itaguai', service: 'Reforma Residencial', serviceSlug: 'reforma-residencial' },
  ],
  'regiao-dos-lagos': [
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Cabo Frio', citySlug: 'cabo-frio', service: 'Instalação e Manutenção de Ar Condicionado', serviceSlug: 'ar-condicionado' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Cabo Frio', citySlug: 'cabo-frio', service: 'Faxineira Residencial', serviceSlug: 'faxineira' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Armação dos Búzios', citySlug: 'armacao-dos-buzios', service: 'Jardinagem Residencial', serviceSlug: 'jardinagem' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Arraial do Cabo', citySlug: 'arraial-do-cabo', service: 'Pintor Profissional', serviceSlug: 'pintor' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Saquarema', citySlug: 'saquarema', service: 'Eletricista Residencial', serviceSlug: 'eletricista' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Araruama', citySlug: 'araruama', service: 'Limpeza de Caixa d\'Água', serviceSlug: 'limpeza-caixa-dagua' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Rio das Ostras', citySlug: 'rio-das-ostras', service: 'Higienização de Estofados', serviceSlug: 'higienizacao-estofados' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'São Pedro da Aldeia', citySlug: 'sao-pedro-da-aldeia', service: 'Encanador e Caça-Vazamentos', serviceSlug: 'encanador' },
  ],
  'regiao-serrana': [
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Petrópolis', citySlug: 'petropolis', service: 'Faxineira Residencial', serviceSlug: 'faxineira' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Petrópolis', citySlug: 'petropolis', service: 'Cuidador de Idosos', serviceSlug: 'cuidador-idosos' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Teresópolis', citySlug: 'teresopolis', service: 'Jardinagem Residencial', serviceSlug: 'jardinagem' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Nova Friburgo', citySlug: 'nova-friburgo', service: 'Eletricista Residencial', serviceSlug: 'eletricista' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Nova Friburgo', citySlug: 'nova-friburgo', service: 'Reforma Residencial', serviceSlug: 'reforma-residencial' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Bom Jardim', citySlug: 'bom-jardim', service: 'Pintor Profissional', serviceSlug: 'pintor' },
  ],
  'norte-fluminense': [
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Campos dos Goytacazes', citySlug: 'campos-dos-goytacazes', service: 'Faxineira Residencial', serviceSlug: 'faxineira' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Campos dos Goytacazes', citySlug: 'campos-dos-goytacazes', service: 'Eletricista Residencial', serviceSlug: 'eletricista' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Macaé', citySlug: 'macae', service: 'Instalação e Manutenção de Ar Condicionado', serviceSlug: 'ar-condicionado' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Macaé', citySlug: 'macae', service: 'Limpeza de Condomínio', serviceSlug: 'limpeza-condominio' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'São João da Barra', citySlug: 'sao-joao-da-barra', service: 'Pintor Profissional', serviceSlug: 'pintor' },
  ],
  'noroeste-fluminense': [
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Itaperuna', citySlug: 'itaperuna', service: 'Faxineira Residencial', serviceSlug: 'faxineira' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Itaperuna', citySlug: 'itaperuna', service: 'Eletricista Residencial', serviceSlug: 'eletricista' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Santo Antônio de Pádua', citySlug: 'santo-antonio-de-padua', service: 'Encanador e Caça-Vazamentos', serviceSlug: 'encanador' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Bom Jesus do Itabapoana', citySlug: 'bom-jesus-do-itabapoana', service: 'Pintor Profissional', serviceSlug: 'pintor' },
  ],
  'medio-paraiba': [
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Volta Redonda', citySlug: 'volta-redonda', service: 'Faxineira Residencial', serviceSlug: 'faxineira' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Volta Redonda', citySlug: 'volta-redonda', service: 'Eletricista Residencial', serviceSlug: 'eletricista' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Barra Mansa', citySlug: 'barra-mansa', service: 'Encanador e Caça-Vazamentos', serviceSlug: 'encanador' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Resende', citySlug: 'resende', service: 'Instalação e Manutenção de Ar Condicionado', serviceSlug: 'ar-condicionado' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Valença', citySlug: 'valenca', service: 'Reforma Residencial', serviceSlug: 'reforma-residencial' },
  ],
  'centro-sul-fluminense': [
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Três Rios', citySlug: 'tres-rios', service: 'Faxineira Residencial', serviceSlug: 'faxineira' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Vassouras', citySlug: 'vassouras', service: 'Jardinagem Residencial', serviceSlug: 'jardinagem' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Miguel Pereira', citySlug: 'miguel-pereira', service: 'Eletricista Residencial', serviceSlug: 'eletricista' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Paraíba do Sul', citySlug: 'paraiba-do-sul', service: 'Pintor Profissional', serviceSlug: 'pintor' },
  ],
  'costa-verde': [
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Angra dos Reis', citySlug: 'angra-dos-reis', service: 'Faxineira Residencial', serviceSlug: 'faxineira' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Angra dos Reis', citySlug: 'angra-dos-reis', service: 'Instalação e Manutenção de Ar Condicionado', serviceSlug: 'ar-condicionado' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Paraty', citySlug: 'paraty', service: 'Pintor Profissional', serviceSlug: 'pintor' },
    { state: 'RJ', stateName: 'Rio de Janeiro', city: 'Mangaratiba', citySlug: 'mangaratiba', service: 'Limpeza de Condomínio', serviceSlug: 'limpeza-condominio' },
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
      const key = city.citySlug;
      if (!map.has(key)) {
        map.set(key, { ...city, regionSlug: region.slug, regionName: region.name });
      }
    });
  });
  return Array.from(map.values());
}

export function getMunicipalityBySlug(citySlug) {
  const normCity = (citySlug || '').toLowerCase();
  return getAllCitiesFlat().find((c) => c.citySlug === normCity) || null;
}

export function getCityInfo(uf, citySlug) {
  const normCity = (citySlug || '').toLowerCase();
  const found = getMunicipalityBySlug(normCity);
  if (found) return found;

  const formattedName = normCity
    .split('-')
    .map((w) => (w.length > 2 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(' ');
  return {
    state: 'RJ',
    stateName: 'Rio de Janeiro',
    city: formattedName || 'Rio de Janeiro',
    citySlug: normCity || 'rio-de-janeiro',
    price: 'R$ 150 a R$ 280/dia',
    regionSlug: 'regiao-metropolitana',
    regionName: 'Região Metropolitana',
  };
}

export function getLocalServiceLink(citySlug, serviceSlug) {
  const normCity = (citySlug || '').toLowerCase();
  const normService = (serviceSlug || '').toLowerCase();
  for (const list of Object.values(LOCAL_SERVICE_LINKS)) {
    const match = list.find(
      (item) => item.citySlug === normCity && item.serviceSlug === normService
    );
    if (match) return match;
  }
  return null;
}

export function isValidCombinedRoute(citySlug, serviceSlug) {
  return Boolean(getLocalServiceLink(citySlug, serviceSlug));
}

export function getAllStaticRoutes() {
  const routes = new Set(['/', '/rj/', '/servicos/', '/regioes/']);

  // Dedicated page for each service (28)
  SERVICES.forEach((s) => {
    routes.add(`/servicos/${s.slug}/`);
  });

  // Dedicated page for each of the 9 RJ regions
  REGIONS.forEach((r) => {
    routes.add(`/regioes/${r.slug}/`);
  });

  // Dedicated indexable page for EVERY ONE of the 92 RJ municipalities (/rj/:citySlug/)
  getAllCitiesFlat().forEach((city) => {
    routes.add(`/rj/${city.citySlug}/`);
  });

  // Featured local city + service pages (/rj/:citySlug/:serviceSlug/)
  Object.values(LOCAL_SERVICE_LINKS).forEach((list) => {
    list.forEach((item) => {
      routes.add(`/rj/${item.citySlug}/${item.serviceSlug}/`);
    });
  });

  return Array.from(routes);
}
