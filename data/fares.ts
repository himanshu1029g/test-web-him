// PLACEHOLDER, replace with real rates

export type TripType = "Local" | "Outstation" | "Airport";

export const fareMatrix: Record<string, Record<TripType, { base: number; perKm: number; waiting: number }>> = {
  "Hatchback": { Local: { base: 100, perKm: 10, waiting: 1 }, Outstation: { base: 150, perKm: 11, waiting: 1 }, Airport: { base: 180, perKm: 12, waiting: 2 } },
  "Sedan": { Local: { base: 120, perKm: 11, waiting: 1 }, Outstation: { base: 200, perKm: 13, waiting: 2 }, Airport: { base: 200, perKm: 15, waiting: 2 } },
  "Ertiga": { Local: { base: 180, perKm: 13, waiting: 1 }, Outstation: { base: 300, perKm: 20, waiting: 3 }, Airport: { base: 280, perKm: 17, waiting: 2 } },
  "Kia Carens": { Local: { base: 220, perKm: 14, waiting: 2 }, Outstation: { base: 320, perKm: 21, waiting: 3 }, Airport: { base: 350, perKm: 22, waiting: 3 } },
  "Innova Crysta": { Local: { base: 250, perKm: 18, waiting: 3 }, Outstation: { base: 380, perKm: 23, waiting: 3 }, Airport: { base: 400, perKm: 24, waiting: 3 } },
  "Tempo Traveller": { Local: { base: 250, perKm: 20, waiting: 2 }, Outstation: { base: 500, perKm: 28, waiting: 3 }, Airport: { base: 450, perKm: 26, waiting: 3 } },
  "Urbania": { Local: { base: 300, perKm: 22, waiting: 3 }, Outstation: { base: 650, perKm: 36, waiting: 4 }, Airport: { base: 550, perKm: 32, waiting: 3 } },
};

export const rentalPlans = [
  { vehicle: "Sedan or similar", seating: "4+1", extraPerKm: 11 },
  { vehicle: "Ertiga or similar", seating: "6+1", extraPerKm: 14 },
  { vehicle: "Innova Crysta or similar", seating: "7+1", extraPerKm: 18 },
  { vehicle: "Tempo Traveller", seating: "12+1", extraPerKm: 28 },
  { vehicle: "Tempo Traveller", seating: "17+1", extraPerKm: 30 },
  { vehicle: "Tempo Traveller", seating: "25+1", extraPerKm: 40 },
  { vehicle: "Urbania", seating: "12+1", extraPerKm: 36 },
  { vehicle: "Urbania", seating: "17+1", extraPerKm: 38 },
];

export const routeDistances: Record<string, number> = {
  "Chandigarh": 100,
  "Zirakpur": 95,
  "Jalandhar": 60,
  "Amritsar": 140,
  "Jammu": 290,
  "Dharamshala": 230,
  "Delhi": 310,
  "Patiala": 110,
  "Chandigarh Airport": 105,
  "Amritsar Airport": 150,
  "Delhi Airport (IGI)": 335,
};
