/**
 * NOBRE BARBER - Configuração Central da Barbearia
 * 
 * Todas as informações comerciais, serviços, preços, fotos, horários
 * e dados de contato estão concentrados aqui para fácil personalização
 * por qualquer proprietário ou agência.
 */

// Importação das fotografias reais geradas para a demonstração
import heroImage from '../assets/images/hero_barber_editorial_1795821465800.jpg';
import aboutImage from '../assets/images/about_barber_craft_1791311995567.jpg';

export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  formattedPrice: string;
  durationMinutes: number;
  description: string;
  badge?: string;
  category: 'cabelo' | 'barba' | 'combo' | 'acabamento';
}

export interface ReviewItem {
  id: string;
  author: string;
  role?: string;
  quote: string;
  rating: number;
  date: string;
}

export const BARBER_CONFIG = {
  // Identidade da Marca
  brand: {
    name: 'NOBRE BARBER',
    shortName: 'NOBRE',
    slogan: 'PRECISÃO EM CADA DETALHE. PRESENÇA EM CADA ESTILO.',
    subSlogan: 'Cortes precisos, acabamento impecável e uma experiência feita para quem valoriza o próprio estilo.',
    foundedYear: 2021,
  },

  // Contato e Localização
  contact: {
    whatsapp: '5571999998888',
    whatsappDisplay: '(71) 99999-8888',
    whatsappDefaultMessage: 'Olá! Gostaria de agendar um horário na Nobre Barber.',
    instagram: 'nobrebarber.oficial',
    instagramUrl: 'https://instagram.com',
    googleMapsUrl: 'https://maps.google.com/?q=Salvador+BA',
    address: {
      street: 'Rua Exemplo, 123',
      district: 'Pituba / Caminho das Árvores',
      city: 'Salvador',
      state: 'BA',
      cep: '41800-000',
      reference: 'Estacionamento com manobrista cortesia',
    },
    hours: [
      { days: 'SEGUNDA A SÁBADO', time: '09:00 — 20:00', isOpen: true },
      { days: 'DOMINGO', time: 'FECHADO', isOpen: false },
    ],
  },

  // Estatísticas e Prova de Excelência
  stats: [
    { value: '05+', label: 'ANOS DE EXPERIÊNCIA', note: 'Tradição e aperfeiçoamento constante' },
    { value: '2.000+', label: 'ATENDIMENTOS', note: 'Clientes fidelizados e recorrentes' },
    { value: '5.0', label: 'AVALIAÇÃO MÉDIA', note: 'Avaliações máximas no Google' },
  ],

  // Lista de Serviços e Valores (Fáceis de alterar)
  services: [
    {
      id: 'corte',
      name: 'CORTE',
      price: 40,
      formattedPrice: 'R$ 40',
      durationMinutes: 40,
      category: 'cabelo',
      description: 'Corte clássico ou contemporâneo executado na tesoura e máquina, com lavagem e finalização.',
    },
    {
      id: 'barba',
      name: 'BARBA',
      price: 30,
      formattedPrice: 'R$ 30',
      durationMinutes: 30,
      category: 'barba',
      description: 'Desenho e aparo na navalha com espuma de barbear, loção calmante e óleo para os fios.',
    },
    {
      id: 'corte-barba',
      name: 'CORTE + BARBA',
      price: 65,
      formattedPrice: 'R$ 65',
      durationMinutes: 65,
      category: 'combo',
      badge: 'MAIS PEDIDO',
      description: 'Alinhamento completo de cabelo e barba na mesma sessão, com acabamento na lâmina e hidratação.',
    },
    {
      id: 'degrade',
      name: 'DEGRADÊ',
      price: 45,
      formattedPrice: 'R$ 45',
      durationMinutes: 45,
      category: 'cabelo',
      description: 'Disfarce gradual na zero ou navalha, com transição limpa e contornos definidos.',
    },
    {
      id: 'acabamento',
      name: 'ACABAMENTO',
      price: 20,
      formattedPrice: 'R$ 20',
      durationMinutes: 20,
      category: 'acabamento',
      description: 'Manutenção de pezinho, costeletas e linha da nuca na lâmina para prolongar o corte.',
    },
    {
      id: 'sobrancelha',
      name: 'SOBRANCELHA',
      price: 15,
      formattedPrice: 'R$ 15',
      durationMinutes: 15,
      category: 'acabamento',
      description: 'Limpeza discreta na navalha ou pinça, mantendo o desenho natural do rosto.',
    },
  ] as ServiceItem[],

  // Avaliações de Clientes Reais
  reviews: [
    {
      id: 'r1',
      author: 'Marcelo Vieira',
      role: 'Cliente desde 2023',
      quote: 'Atendimento excelente e um acabamento impecável. Dá para perceber o cuidado em cada detalhe.',
      rating: 5,
      date: 'Google',
    },
    {
      id: 'r2',
      author: 'Rodrigo Mendes',
      role: 'Empresário',
      quote: 'Ambiente diferenciado e corte exatamente como eu queria.',
      rating: 5,
      date: 'Google',
    },
    {
      id: 'r3',
      author: 'Thiago Castro',
      role: 'Advogado',
      quote: 'Horário respeitado à risca, café bom e corte consistente toda vez que volto.',
      rating: 5,
      date: 'Google',
    },
  ] as ReviewItem[],

  // Imagens Principais
  media: {
    hero: heroImage,
    about: aboutImage,
  },
};
