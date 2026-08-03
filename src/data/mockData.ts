import {
  NewsArticle,
  EventItem,
  LegislationItem,
  BoardMember,
  ProvincialDelegation,
  ServiceItem,
  Testimonial,
  FAQItem,
  GalleryItem,
  ActiveMemberProfile,
} from '../types';

export const HERO_IMAGE = 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1600&q=80';
export const PRESIDENT_IMAGE = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80';
export const CAPACITACAO_IMAGE = 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&q=80';

// Neutral SINACO Stats (No fake figures)
export const SINACO_STATS = [
  { label: 'Delegações Provinciais', value: '11', icon: 'MapPin', description: 'Representação institucional nas 10 províncias e Cidade de Maputo' },
  { label: 'Âmbito de Actuação', value: 'Nacional', icon: 'Shield', description: 'Defesa e valorização dos profissionais de condução em Moçambique' },
  { label: 'Serviços ao Associado', value: '5 Áreas', icon: 'Building2', description: 'Apoio jurídico, sindical, formação, educação rodoviária e assistência' },
  { label: 'Canais Oficiais', value: '24/7', icon: 'Users', description: 'Atendimento e recepção de adesões online e presenciais' },
];

// Clean Board Members placeholder list
export const BOARD_MEMBERS: BoardMember[] = [
  {
    id: '1',
    name: 'Presidente do Conselho Executivo',
    role: 'Presidência Nacional',
    category: 'Direcção Executiva',
    bio: 'Informação a ser atualizada pelo SINACO.',
    photo: '',
    email: 'A definir',
    phone: 'A definir',
    location: 'Sede Nacional, Maputo',
    order: 1,
  },
  {
    id: '2',
    name: 'Vice-Presidente do SINACO',
    role: 'Vice-Presidência',
    category: 'Direcção Executiva',
    bio: 'Informação a ser atualizada pelo SINACO.',
    photo: '',
    email: 'A definir',
    phone: 'A definir',
    location: 'Sede Nacional, Maputo',
    order: 2,
  },
  {
    id: '3',
    name: 'Secretaria-Geral',
    role: 'Secretaria-Geral',
    category: 'Direcção Executiva',
    bio: 'Informação a ser atualizada pelo SINACO.',
    photo: '',
    email: 'A definir',
    phone: 'A definir',
    location: 'Sede Nacional, Maputo',
    order: 3,
  },
  {
    id: '4',
    name: 'Tesouraria Nacional',
    role: 'Tesoureiro Nacional',
    category: 'Direcção Executiva',
    bio: 'Informação a ser atualizada pelo SINACO.',
    photo: '',
    email: 'A definir',
    phone: 'A definir',
    location: 'Sede Nacional, Maputo',
    order: 4,
  },
];

// Provincial Delegations with neutral contact placeholders
export const PROVINCIAL_DELEGATIONS: ProvincialDelegation[] = [
  {
    id: 'del-maputo-cidade',
    province: 'Cidade de Maputo',
    city: 'Maputo',
    address: 'Informação a ser atualizada pelo SINACO',
    phone: 'A definir',
    email: 'A definir',
    delegateName: 'Delegado Provincial',
    delegateTitle: 'Representante Provincial',
    hours: 'Segunda a Sexta: 07:30 - 16:30',
    coverageArea: 'Cidade de Maputo',
  },
  {
    id: 'del-maputo-provincia',
    province: 'Maputo (Província)',
    city: 'Matola',
    address: 'Informação a ser atualizada pelo SINACO',
    phone: 'A definir',
    email: 'A definir',
    delegateName: 'Delegado Provincial',
    delegateTitle: 'Representante Provincial',
    hours: 'Segunda a Sexta: 07:30 - 16:30',
    coverageArea: 'Matola e Distritos de Maputo',
  },
  {
    id: 'del-gaza',
    province: 'Gaza',
    city: 'Xai-Xai',
    address: 'Informação a ser atualizada pelo SINACO',
    phone: 'A definir',
    email: 'A definir',
    delegateName: 'Delegado Provincial',
    delegateTitle: 'Representante Provincial',
    hours: 'Segunda a Sexta: 08:00 - 16:30',
    coverageArea: 'Província de Gaza',
  },
  {
    id: 'del-inhambane',
    province: 'Inhambane',
    city: 'Inhambane',
    address: 'Informação a ser atualizada pelo SINACO',
    phone: 'A definir',
    email: 'A definir',
    delegateName: 'Delegado Provincial',
    delegateTitle: 'Representante Provincial',
    hours: 'Segunda a Sexta: 08:00 - 16:30',
    coverageArea: 'Província de Inhambane',
  },
  {
    id: 'del-sofala',
    province: 'Sofala',
    city: 'Beira',
    address: 'Informação a ser atualizada pelo SINACO',
    phone: 'A definir',
    email: 'A definir',
    delegateName: 'Delegado Provincial',
    delegateTitle: 'Representante Provincial',
    hours: 'Segunda a Sexta: 07:30 - 16:30',
    coverageArea: 'Província de Sofala',
  },
  {
    id: 'del-manica',
    province: 'Manica',
    city: 'Chimoio',
    address: 'Informação a ser atualizada pelo SINACO',
    phone: 'A definir',
    email: 'A definir',
    delegateName: 'Delegado Provincial',
    delegateTitle: 'Representante Provincial',
    hours: 'Segunda a Sexta: 08:00 - 16:30',
    coverageArea: 'Província de Manica',
  },
  {
    id: 'del-tete',
    province: 'Tete',
    city: 'Tete',
    address: 'Informação a ser atualizada pelo SINACO',
    phone: 'A definir',
    email: 'A definir',
    delegateName: 'Delegado Provincial',
    delegateTitle: 'Representante Provincial',
    hours: 'Segunda a Sexta: 07:30 - 16:30',
    coverageArea: 'Província de Tete',
  },
  {
    id: 'del-zambezia',
    province: 'Zambézia',
    city: 'Quelimane',
    address: 'Informação a ser atualizada pelo SINACO',
    phone: 'A definir',
    email: 'A definir',
    delegateName: 'Delegado Provincial',
    delegateTitle: 'Representante Provincial',
    hours: 'Segunda a Sexta: 08:00 - 16:30',
    coverageArea: 'Província da Zambézia',
  },
  {
    id: 'del-nampula',
    province: 'Nampula',
    city: 'Nampula',
    address: 'Informação a ser atualizada pelo SINACO',
    phone: 'A definir',
    email: 'A definir',
    delegateName: 'Delegado Provincial',
    delegateTitle: 'Representante Provincial',
    hours: 'Segunda a Sexta: 07:30 - 16:30',
    coverageArea: 'Província de Nampula',
  },
  {
    id: 'del-cabo-delgado',
    province: 'Cabo Delgado',
    city: 'Pemba',
    address: 'Informação a ser atualizada pelo SINACO',
    phone: 'A definir',
    email: 'A definir',
    delegateName: 'Delegado Provincial',
    delegateTitle: 'Representante Provincial',
    hours: 'Segunda a Sexta: 08:00 - 16:00',
    coverageArea: 'Província de Cabo Delgado',
  },
  {
    id: 'del-niassa',
    province: 'Niassa',
    city: 'Lichinga',
    address: 'Informação a ser atualizada pelo SINACO',
    phone: 'A definir',
    email: 'A definir',
    delegateName: 'Delegado Provincial',
    delegateTitle: 'Representante Provincial',
    hours: 'Segunda a Sexta: 08:00 - 16:00',
    coverageArea: 'Província do Niassa',
  },
];

// The 5 Core Essential Services as requested by the prompt:
// 1. Apoio aos associados
// 2. Representação sindical
// 3. Formação profissional
// 4. Educação rodoviária
// 5. Apoio jurídico
export const SERVICES: ServiceItem[] = [
  {
    id: 'serv-apoio-associados',
    title: 'Apoio aos Associados',
    subtitle: 'Atendimento contínuo, integração social e acompanhamento ao condutor',
    icon: 'HeartHandshake',
    description: 'Orientação direta e apoio institucional para condutores profissionais de todas as categorias, incluindo apoio a emergências e encaminhamento social.',
    keyFeatures: [
      'Atendimento e esclarecimento de dúvidas para membros',
      'Encaminhamento de questões administrativas e profissionais',
      'Acompanhamento e suporte social ao associado e família',
    ],
    targetAudience: 'Todos os condutores associados do SINACO',
    requirements: ['Inscrição e registo junto do SINACO'],
  },
  {
    id: 'serv-representacao-sindical',
    title: 'Representação Sindical',
    subtitle: 'Defesa coletiva dos direitos dos profissionais de condução',
    icon: 'Users',
    description: 'Representação institucional da classe perante o Governo, entidades empregadoras e organismos do setor de transportes em Moçambique.',
    keyFeatures: [
      'Participação em fóruns de concertação social e negociação coletiva',
      'Defesa das condições dignas de trabalho e segurança laboral',
      'Mediação sindical em litígios coletivos do setor de transportes',
    ],
    targetAudience: 'Motoristas profissionais e trabalhadores do setor de transportes',
    requirements: ['Filiação ativa no SINACO'],
  },
  {
    id: 'serv-formacao-profissional',
    title: 'Formação Profissional',
    subtitle: 'Valorização contínua e programas de capacitação técnica',
    icon: 'GraduationCap',
    description: 'Organização e coordenação de ações de formação, atualização de conhecimentos e reciclagem técnica para motoristas profissionais.',
    keyFeatures: [
      'Módulos de reciclagem em condução defensiva',
      'Formação em primeiros socorros e segurança rodoviária',
      'Certificação técnica e valorização profissional',
    ],
    targetAudience: 'Condutores que procuram aperfeiçoamento contínuo',
    requirements: ['Inscrição prévia nas sessões de formação'],
  },
  {
    id: 'serv-educacao-rodoviaria',
    title: 'Educação Rodoviária',
    subtitle: 'Sensibilização nacional para a prevenção da sinistralidade',
    icon: 'TrafficLight',
    description: 'Ações e campanhas de sensibilização pública para a promoção da condução responsável e diminuição dos acidentes nas estradas moçambicanas.',
    keyFeatures: [
      'Campanhas de conscientização sobre segurança rodoviária',
      'Divulgação de boas práticas de condução e prevenção',
      'Distribuição de manuais e guias educativos',
    ],
    targetAudience: 'Condutores profissionais e comunidade rodoviária em geral',
    requirements: ['Acesso livre a todos os condutores'],
  },
  {
    id: 'serv-apoio-juridico',
    title: 'Apoio Jurídico',
    subtitle: 'Orientação legal e defesa de direitos laborais e de trânsito',
    icon: 'ShieldCheck',
    description: 'Apoio e orientação jurídica aos associados em matérias relacionadas com a atividade profissional, direito do trabalho e trânsito.',
    keyFeatures: [
      'Orientação sobre legislação laboral e Código da Estrada',
      'Apoio em processos e autos de notícia no exercício da profissão',
      'Mediação de conflitos laborais individuais',
    ],
    targetAudience: 'Associados devidamente inscritos',
    requirements: ['Qualidade de associado com situação regularizada'],
  },
];

// Empty arrays initially for News, Events, and Testimonials (no fake content)
export const NEWS_ARTICLES: NewsArticle[] = [];
export const EVENTS: EventItem[] = [];
export const TESTIMONIALS: Testimonial[] = [];

// Framework categories of Official Legislation
export const LEGISLATION: LegislationItem[] = [
  {
    id: 'leg-1',
    title: 'Código da Estrada de Moçambique',
    type: 'Código da Estrada',
    documentNumber: 'Decreto-Lei Regulamentar',
    year: 2011,
    summary: 'Quadro legal de regulação do trânsito nas vias públicas em todo o território nacional.',
    category: 'Condução & Trânsito',
    fileSize: 'PDF Oficial',
    downloadUrl: '#',
    articlesCount: 185,
    keyHighlights: [
      'Regras gerais de circulação e limites de velocidade',
      'Uso obrigatório do cinto de segurança e equipamentos de proteção',
      'Proibição do manuseamento de telemóvel ao volante',
    ],
  },
  {
    id: 'leg-2',
    title: 'Lei do Trabalho de Moçambique',
    type: 'Lei do Trabalho',
    documentNumber: 'Lei Geral do Trabalho',
    year: 2023,
    summary: 'Princípios reguladores dos direitos e deveres dos trabalhadores e entidades empregadoras.',
    category: 'Direitos Laborais',
    fileSize: 'PDF Oficial',
    downloadUrl: '#',
    articlesCount: 270,
    keyHighlights: [
      'Duração normal do trabalho e horas de descanso',
      'Garantia da liberdade de organização sindical',
      'Higiene, segurança e saúde no trabalho',
    ],
  },
];

// FAQs - Informational FAQ for drivers
export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Quem pode filiar-se ao Sindicato Nacional de Condutores (SINACO)?',
    answer: 'Qualquer condutor profissional devidamente encartado em Moçambique pode filiar-se, incluindo motoristas de transporte público, táxis, pesados, veículos ligeiros e de serviços.',
    category: 'Filiação & Quotas',
  },
  {
    id: 'faq-2',
    question: 'Como posso solicitar a minha adesão ao SINACO?',
    answer: 'A adesão pode ser efetuada através do formulário de adesão online no website oficial ou presencialmente junto das delegações provinciais.',
    category: 'Filiação & Quotas',
  },
  {
    id: 'faq-3',
    question: 'Quais os contactos oficiais de atendimento do SINACO?',
    answer: 'Os contactos oficiais (telefone, email e endereço) serão oportunamente atualizados e disponibilizados nos canais oficiais do SINACO.',
    category: 'Geral',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [];

export const MOCK_ACTIVE_MEMBER: ActiveMemberProfile = {
  memberId: 'SINACO-Membro',
  fullName: 'Nome do Associado',
  biNumber: 'A definir',
  driverCategory: 'Condutor Profissional',
  province: 'Moçambique',
  phone: 'A definir',
  email: 'A definir',
  photoUrl: '',
  licenseNumber: 'A definir',
  licenseCategories: ['B', 'C', 'E'],
  joinDate: 'A definir',
  validUntil: 'A definir',
  status: 'Ativo',
  qrCodeData: 'SINACO-OFICIAL',
  payments: [],
  tickets: [],
};
