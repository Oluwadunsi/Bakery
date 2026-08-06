import type { BreadBikeSchedule } from './types';

export const breadBikeSchedule: BreadBikeSchedule = {
  label: 'Brödcyklarnas turlista',
  operatingDays: 'Onsdag–lördag',
  operatingWeeks: 'Vecka 28–33',
  year: 2026,
  activeWeeks: {
    start: 28,
    end: 33,
  },
  closureWeeks: {
    start: 26,
    end: 27,
  },
  closureNotice: 'Semesterstängt vecka 26–27. Turerna startar igen vecka 28.',
  routes: [
    {
      id: 'salto',
      name: 'Saltö-turen',
      startTime: '07:15',
      endTime: '09:15',
      stops: [
        {
          id: 'salto-bjorkholmen',
          area: 'Björkholmen',
          location: 'Korvettgatan/Wachtmeistergatan',
          startTime: '07:15',
          endTime: '07:30',
        },
        {
          id: 'salto-ekholmen',
          area: 'Ekholmen',
          location: 'Viktoriagatan/Fiskargatan',
          startTime: '07:35',
          endTime: '07:50',
        },
        {
          id: 'salto-uto',
          area: 'Saltö',
          location: 'Utövägen, CWC',
          startTime: '07:55',
          endTime: '08:10',
        },
        {
          id: 'salto-rondellen',
          area: 'Saltö',
          location: 'Rondellen',
          startTime: '08:15',
          endTime: '08:30',
        },
        {
          id: 'salto-bollogatan',
          area: 'Saltö',
          location: 'Bollögatan/Tromtögatan',
          startTime: '08:35',
          endTime: '08:50',
        },
        {
          id: 'salto-brandaholm',
          area: 'Brändaholm',
          location: 'Parkeringen',
          startTime: '09:00',
          endTime: '09:15',
        },
      ],
    },
    {
      id: 'bergasa',
      name: 'Bergåsa-turen',
      startTime: '07:00',
      endTime: '09:05',
      stops: [
        {
          id: 'bergasa-pantarholmen',
          area: 'Lilla Pantarholmen',
          location: 'Högaholmsvägen/Ljungskärsvägen',
          startTime: '07:00',
          endTime: '07:15',
        },
        {
          id: 'bergasa-lango',
          area: 'Långö',
          location: 'Muraregatan/Ingenjörsgatan',
          startTime: '07:20',
          endTime: '07:35',
        },
        {
          id: 'bergasa-blaport',
          area: 'Blåport',
          location: 'Blåportshöjden',
          startTime: '07:45',
          endTime: '08:00',
        },
        {
          id: 'bergasa-kaptensgatan',
          area: 'Bergåsa',
          location: 'Kronobergsgatan/Kaptensgatan',
          startTime: '08:10',
          endTime: '08:25',
        },
        {
          id: 'bergasa-odengatan',
          area: 'Bergåsa',
          location: 'Kronobergsgatan/Odengatan',
          startTime: '08:30',
          endTime: '08:45',
        },
        {
          id: 'bergasa-studentgatan',
          area: 'Bergåsa',
          location: 'Studentgatan/Erik Dahlbergsgatan',
          startTime: '08:50',
          endTime: '09:05',
        },
      ],
    },
  ],
};
