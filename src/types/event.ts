export interface EventDate {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
}

export interface Venue {
  name: string;
  address: string;
  city: string;
  mapsUrl: string;
  time: string;
}

export interface BankAccount {
  bank: string;
  holder: string;
  cardNumber: string;
  clabe: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface CountdownState {
  expired: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface EventData {
  couple: {
    person1: string;
    person2: string;
  };
  date: EventDate;
  venue: Venue;
  dressCode: {
    style: string;
    avoidColor: string;
  };
  bankAccount: BankAccount;
  gallery: GalleryImage[];
  welcomeMessage: string;
  meta: {
    title: string;
    description: string;
  };
}
