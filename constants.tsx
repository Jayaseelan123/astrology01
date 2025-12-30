
import React from 'react';
import { ZodiacSign, Service, Testimonial } from './types';

export const ZODIAC_SIGNS: ZodiacSign[] = [
  { name: 'Aries', date: 'Mar 21 - Apr 19', element: 'Fire', rulingPlanet: 'Mars', symbol: '♈' },
  { name: 'Taurus', date: 'Apr 20 - May 20', element: 'Earth', rulingPlanet: 'Venus', symbol: '♉' },
  { name: 'Gemini', date: 'May 21 - Jun 20', element: 'Air', rulingPlanet: 'Mercury', symbol: '♊' },
  { name: 'Cancer', date: 'Jun 21 - Jul 22', element: 'Water', rulingPlanet: 'Moon', symbol: '♋' },
  { name: 'Leo', date: 'Jul 23 - Aug 22', element: 'Fire', rulingPlanet: 'Sun', symbol: '♌' },
  { name: 'Virgo', date: 'Aug 23 - Sep 22', element: 'Earth', rulingPlanet: 'Mercury', symbol: '♍' },
  { name: 'Libra', date: 'Sep 23 - Oct 22', element: 'Air', rulingPlanet: 'Venus', symbol: '♎' },
  { name: 'Scorpio', date: 'Oct 23 - Nov 21', element: 'Water', rulingPlanet: 'Pluto', symbol: '♏' },
  { name: 'Sagittarius', date: 'Nov 22 - Dec 21', element: 'Fire', rulingPlanet: 'Jupiter', symbol: '♐' },
  { name: 'Capricorn', date: 'Dec 22 - Jan 19', element: 'Earth', rulingPlanet: 'Saturn', symbol: '♑' },
  { name: 'Aquarius', date: 'Jan 20 - Feb 18', element: 'Air', rulingPlanet: 'Uranus', symbol: '♒' },
  { name: 'Pisces', date: 'Feb 19 - Mar 20', element: 'Water', rulingPlanet: 'Neptune', symbol: '♓' },
];

export const SERVICES: Service[] = [
  {
    id: 'birth-chart',
    title: 'Birth Chart Analysis',
    description: 'Understand your unique cosmic blueprint and soul mission.',
    icon: '✨',
    details: 'A deep dive into your planetary positions at the time of birth, revealing strengths, challenges, and destiny.'
  },
  {
    id: 'marriage',
    title: 'Marriage Matching',
    description: 'Determine compatibility and long-term success with your partner.',
    icon: '💍',
    details: 'Using Synastry and Composite charts to ensure spiritual and practical alignment for a happy life together.'
  },
  {
    id: 'career',
    title: 'Career Astrology',
    description: 'Identify the best professional paths based on your 10th house.',
    icon: '💼',
    details: 'Discover the ideal timing for job changes, promotions, and new ventures.'
  },
  {
    id: 'numerology',
    title: 'Numerology',
    description: 'Unlock the power of your name and date of birth.',
    icon: '🔢',
    details: 'Analyze the vibrational frequencies of numbers influencing your life path and personality.'
  },
  {
    id: 'vastu',
    title: 'Vastu Consultation',
    description: 'Harmonize your living space for prosperity and peace.',
    icon: '🏠',
    details: 'Apply ancient Indian principles to optimize the energy flow in your home or office.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Elena Rodriguez",
    location: "London, UK",
    content: "The birth chart reading was uncannily accurate. It gave me the clarity I needed to switch careers.",
    stars: 5
  },
  {
    name: "Arjun Mehta",
    location: "Mumbai, India",
    content: "The marriage matching provided deep insights into our relationship dynamics. Highly recommended!",
    stars: 5
  },
  {
    name: "Sarah Jenkins",
    location: "New York, USA",
    content: "Professional, empathetic, and truly gifted. The guidance on my financial timing saved me a fortune.",
    stars: 5
  }
];
