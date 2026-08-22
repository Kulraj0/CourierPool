import type { Journey, ParcelRequest } from "@prisma/client";

const sameUtcDate = (a: Date, b: Date) => a.toISOString().slice(0, 10) === b.toISOString().slice(0, 10);

export function isJourneyCompatible(parcel: ParcelRequest, journey: Journey) {
  return parcel.originCity.localeCompare(journey.originCity, undefined, { sensitivity: "accent" }) === 0
    && parcel.destinationCity.localeCompare(journey.destinationCity, undefined, { sensitivity: "accent" }) === 0
    && sameUtcDate(parcel.pickupDate, journey.travelDate)
    && journey.availableWeightKg >= parcel.weightKg
    && journey.status === "ACTIVE";
}

export function matchScore(journey: Journey, carrierRating = 0) {
  const priceScore = Math.max(0, 50 - journey.price / 20);
  const ratingScore = carrierRating * 8;
  const departureScore = Math.max(0, 10 - Number(journey.departureTime.slice(0, 2)) / 2);
  return Math.round((priceScore + ratingScore + departureScore) * 100) / 100;
}
