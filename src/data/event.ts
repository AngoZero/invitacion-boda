import type { EventData } from '../types/event';

export const event: EventData = {
  couple: {
    person1: 'Isabel',
    person2: 'Djillali',
  },
  date: {
    year: 2029,
    month: 12,
    day: 14,
    hour: 19,
    minute: 0,
  },
  venue: {
    name: 'Hacienda Los Olivos',
    address: 'Camino Real #245, Col. San Miguel',
    city: 'Guadalajara, Jalisco',
    mapsUrl: 'https://maps.google.com/?q=Hacienda+Los+Olivos+Guadalajara',
    time: '07:00 PM',
  },
  dressCode: {
    style: 'Formal',
    avoidColor: 'blanco',
  },
  bankAccount: {
    bank: 'BBVA',
    holder: 'Juan López Pérez',
    cardNumber: '4152 3131 0000 0000',
    clabe: '012320001234567890',
  },
  gallery: [
    {
      src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=600&h=600&fit=crop',
      alt: 'Paseo tomados de la mano',
    },
    {
      src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&h=600&fit=crop',
      alt: 'Momento juntos al atardecer',
    },
    {
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=600&fit=crop',
      alt: 'Abrazo entre flores',
    },
    {
      src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600&h=600&fit=crop',
      alt: 'Brindis romántico',
    },
    {
      src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&h=600&fit=crop',
      alt: 'Anillos de compromiso',
    },
    {
      src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=600&h=600&fit=crop',
      alt: 'Caminata en el campo',
    },
    {
      src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&h=600&fit=crop',
      alt: 'Miradas cómplices',
    },
    {
      src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=600&h=600&fit=crop',
      alt: 'Beso bajo la luz dorada',
    },
    {
      src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=600&fit=crop',
      alt: 'Sesión en la playa',
    },
    {
      src: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=600&h=600&fit=crop',
      alt: 'Ramo de novia',
    },
    {
      src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=600&h=600&fit=crop',
      alt: 'Preparativos del gran día',
    },
    {
      src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=600&h=600&fit=crop',
      alt: 'Juntos para siempre',
    },
  ],
  welcomeMessage:
    'Con la bendición de Dios y de nuestros padres, tenemos el honor de invitarte a celebrar el día más importante de nuestras vidas. Tu presencia será el mejor regalo que podamos recibir.',
  meta: {
    title: 'Isabel & Djillali - Nuestra Boda',
    description:
      'Te invitamos a celebrar nuestra boda. 14 de diciembre de 2029 - Hacienda Los Olivos, Guadalajara.',
  },
};
