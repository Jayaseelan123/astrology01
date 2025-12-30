
export interface ZodiacSign {
  name: string;
  date: string;
  element: string;
  rulingPlanet: string;
  symbol: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string;
}

export interface Testimonial {
  name: string;
  location: string;
  content: string;
  stars: number;
}
