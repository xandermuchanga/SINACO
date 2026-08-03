export type NavigationPage =
  | 'inicio'
  | 'home'
  | 'quem-somos'
  | 'direcao'
  | 'servicos'
  | 'noticias'
  | 'eventos'
  | 'galeria'
  | 'legislacao'
  | 'contactos'
  | 'tornar-se-associado'
  | 'portal-associado'
  | 'portal-do-associado';

export interface NewsComment {
  id: string;
  author: string;
  avatar?: string;
  date: string;
  content: string;
  likes: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: 'Segurança Rodoviária' | 'Legislação' | 'Acordos Colectivos' | 'Comunicados' | 'Eventos' | 'Benefícios';
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
  views: number;
  comments: NewsComment[];
  isFeatured?: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  detailedDescription?: string;
  date: string;
  time: string;
  location: string;
  province: string;
  category: 'Capacitação' | 'Congresso' | 'Assembleia' | 'Ação de Sensibilização' | 'Reunião Sindical';
  image: string;
  maxCapacity: number;
  registeredCount: number;
  status: 'upcoming' | 'ongoing' | 'past';
  organizer: string;
  requirements?: string[];
}

export interface LegislationItem {
  id: string;
  title: string;
  type: 'Código da Estrada' | 'Lei do Trabalho' | 'Regulamento' | 'Decreto-Lei' | 'Diploma Ministerial';
  documentNumber: string;
  year: number;
  summary: string;
  category: 'Condução & Trânsito' | 'Direitos Laborais' | 'Transporte de Cargas' | 'Transporte de Passageiros' | 'Seguros e Acidentes';
  fileSize: string;
  downloadUrl: string;
  articlesCount: number;
  keyHighlights: string[];
}

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  category: 'Direcção Executiva' | 'Conselho Fiscal' | 'Conselho Consultivo';
  bio: string;
  photo: string;
  email: string;
  phone: string;
  location: string;
  order: number;
}

export interface ProvincialDelegation {
  id: string;
  province: string;
  city: string;
  address: string;
  phone: string;
  phoneSecondary?: string;
  email: string;
  delegateName: string;
  delegateTitle: string;
  hours: string;
  coverageArea: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  description: string;
  keyFeatures: string[];
  targetAudience: string;
  requirements: string[];
  emergencyContact?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  category: 'Motorista de Pesados' | 'Taxista' | 'Motorista de Chapa' | 'Motorista Particular' | 'Operador Interprovincial';
  province: string;
  quote: string;
  yearsAsMember: number;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Geral' | 'Filiação & Quotas' | 'Apoio Jurídico' | 'Benefícios & Seguros' | 'Portal do Associado';
}

export interface GalleryItem {
  id: string;
  title: string;
  type: 'photo' | 'video';
  url: string;
  thumbnail?: string;
  category: 'Eventos' | 'Congressos' | 'Formações' | 'Ações Sociais';
  date: string;
  location: string;
  description: string;
}

export interface MembershipFormData {
  // Step 1: Categoria
  driverCategory: string;
  // Step 2: Dados Pessoais
  fullName: string;
  biNumber: string;
  nuitNumber: string;
  birthDate: string;
  gender: string;
  province: string;
  district: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  // Step 3: Condução
  licenseNumber: string;
  licenseCategories: string[];
  licenseExpiry: string;
  currentCompany: string;
  drivingExperienceYears: number;
  // Step 4: Documentos
  biFile: File | null;
  licenseFile: File | null;
  photoFile: File | null;
  biFilePreview?: string;
  licenseFilePreview?: string;
  photoFilePreview?: string;
  // Step 5: Pagamento
  paymentMethod: 'mpesa' | 'emola' | 'bim' | 'izi' | 'bank_transfer';
  paymentPhone: string;
  quotaPeriod: 'mensal' | 'trimestral' | 'anual';
  agreeTerms: boolean;
}

export interface MemberQuotaPayment {
  id: string;
  period: string;
  amount: number;
  date: string;
  status: 'Pago' | 'Pendente' | 'Processamento';
  method: string;
  receiptNumber: string;
}

export interface MemberSupportTicket {
  id: string;
  subject: string;
  category: 'Assistência Jurídica' | 'Dúvida de Quotas' | 'Seguro' | 'Atualização de Cadastro' | 'Outro';
  date: string;
  status: 'Em Análise' | 'Respondido' | 'Resolvido';
  priority: 'Alta' | 'Média' | 'Normal';
  lastResponse?: string;
}

export interface ActiveMemberProfile {
  memberId: string;
  fullName: string;
  biNumber: string;
  driverCategory: string;
  province: string;
  phone: string;
  email: string;
  photoUrl: string;
  licenseNumber: string;
  licenseCategories: string[];
  joinDate: string;
  validUntil: string;
  status: 'Ativo' | 'Pendente' | 'Suspenso';
  qrCodeData: string;
  payments: MemberQuotaPayment[];
  tickets: MemberSupportTicket[];
}
