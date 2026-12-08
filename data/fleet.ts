export type FleetVehicle = {
  slug: string;
  name: string;
  category: string;
  seats: number;
  luggage: string;
  bestFor: string;
  description: string;
  perKmFrom: number;
  image: string;
};

// PLACEHOLDER: Replace names, seating, descriptions and photos with confirmed fleet details.
export const fleet: FleetVehicle[] = [
  { slug: "hatchback", name: "Hatchback", category: "Compact", seats: 4, luggage: "2 bags", bestFor: "City rides", description: "Easy to park and comfortable for quick Ludhiana trips.", perKmFrom: 9, image: "/images/fleet-hatchback.svg" },
  { slug: "sedan", name: "Sedan", category: "Comfort", seats: 4, luggage: "3 bags", bestFor: "Airport and business", description: "A smooth, clean option for solo and family travel.", perKmFrom: 11, image: "/images/fleet-sedan.svg" },
  { slug: "ertiga", name: "Ertiga", category: "MUV", seats: 6, luggage: "4 bags", bestFor: "Family outstation", description: "Flexible seating for family trips and luggage.", perKmFrom: 14, image: "/images/fleet-ertiga.svg" },
  { slug: "kia-carens", name: "Kia Carens", category: "Premium MUV", seats: 6, luggage: "5 bags", bestFor: "Airport and family", description: "Modern comfort for longer Punjab and airport journeys.", perKmFrom: 16, image: "/images/fleet-carens.svg" },
  { slug: "innova-crysta", name: "Innova Crysta", category: "Premium SUV", seats: 7, luggage: "5 bags", bestFor: "Long outstation trips", description: "Spacious and reassuring for highway travel.", perKmFrom: 18, image: "/images/fleet-innova.svg" },
  { slug: "tempo-traveller-12", name: "Tempo Traveller", category: "12 seater", seats: 12, luggage: "12 bags", bestFor: "Small groups", description: "Pushback seating and room for a group outing.", perKmFrom: 28, image: "/images/fleet-tempo.svg" },
  { slug: "tempo-traveller-17", name: "Tempo Traveller", category: "17 seater", seats: 17, luggage: "14 bags", bestFor: "Events and tours", description: "Group travel for weddings, tours and family functions.", perKmFrom: 30, image: "/images/fleet-tempo.svg" },
  { slug: "tempo-traveller-25", name: "Tempo Traveller", category: "25 seater", seats: 25, luggage: "20 bags", bestFor: "Large groups", description: "High-capacity travel for teams and bigger celebrations.", perKmFrom: 40, image: "/images/fleet-tempo.svg" },
  { slug: "urbania-12", name: "Urbania", category: "12 seater", seats: 12, luggage: "12 bags", bestFor: "Premium group travel", description: "Comfortable premium cabin for modern group journeys.", perKmFrom: 36, image: "/images/fleet-urbania.svg" },
  { slug: "urbania-17", name: "Urbania", category: "17 seater", seats: 17, luggage: "15 bags", bestFor: "Corporate and tours", description: "A refined option for larger groups and longer routes.", perKmFrom: 38, image: "/images/fleet-urbania.svg" },
];
