import { City, Country, State } from "country-state-city";

export type LocationOption = {
  label: string;
  city: string;
  state: string;
  country: string;
};

const country = Country.getCountryByCode("IN");
const nearbyStateCodes = ["PB", "CH", "HR", "DL", "HP", "JK"];

const nearbyCities = nearbyStateCodes.flatMap((stateCode) => {
  const state = State.getStateByCodeAndCountry(stateCode, "IN");
  if (!state || !country) return [];

  return City.getCitiesOfState("IN", stateCode).map((city) => ({
    city: city.name,
    state: state.name,
    country: country.name,
  }));
});

const featuredLocations = [
  { city: "Ludhiana", state: "Punjab", country: "India" },
  { city: "Chandigarh Airport", state: "Chandigarh", country: "India" },
  { city: "Amritsar Airport", state: "Punjab", country: "India" },
  { city: "Delhi IGI Airport", state: "Delhi", country: "India" },
  { city: "Dharamshala", state: "Himachal Pradesh", country: "India" },
  { city: "Zirakpur", state: "Punjab", country: "India" },
];

const uniqueLocations = new Map<string, LocationOption>();

for (const location of [...featuredLocations, ...nearbyCities]) {
  const key = `${location.city}|${location.state}|${location.country}`.toLowerCase();
  uniqueLocations.set(key, {
    ...location,
    label: `${location.city}, ${location.state}, ${location.country}`,
  });
}

export const locationOptions = [...uniqueLocations.values()].sort((a, b) => {
  const featuredIndex = featuredLocations.findIndex((place) => place.city === a.city);
  const otherFeaturedIndex = featuredLocations.findIndex((place) => place.city === b.city);
  if (featuredIndex !== -1 || otherFeaturedIndex !== -1) {
    if (featuredIndex === -1) return 1;
    if (otherFeaturedIndex === -1) return -1;
    return featuredIndex - otherFeaturedIndex;
  }
  return a.city.localeCompare(b.city);
});
