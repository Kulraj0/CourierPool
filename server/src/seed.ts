import "./config/env.js";
import bcrypt from "bcryptjs";
import { connectDatabase } from "./config/database.js";
import { User } from "./models/User.js";
import { CarrierProfile } from "./models/CarrierProfile.js";
import { Journey } from "./models/Journey.js";

await connectDatabase();
const passwordHash = await bcrypt.hash("Courier123!", 12);
const people = [
  { firstName: "Aman", lastName: "Sharma", email: "aman@courierpool.dev", rating: 4.9, deliveries: 42 },
  { firstName: "Simran", lastName: "Kaur", email: "simran@courierpool.dev", rating: 4.8, deliveries: 27 },
  { firstName: "Rahul", lastName: "Verma", email: "rahul@courierpool.dev", rating: 4.7, deliveries: 18 }
];
const carriers = [];
for (const p of people) {
  const user = await User.findOneAndUpdate({ email: p.email }, { firstName: p.firstName, lastName: p.lastName, email: p.email, passwordHash, phoneVerified: true, emailVerified: true, identityVerificationStatus: "VERIFIED", carrierOnboardingCompleted: true, averageRating: p.rating, completedDeliveries: p.deliveries }, { upsert: true, new: true, setDefaultsOnInsert: true });
  await CarrierProfile.findOneAndUpdate({ userId: user.id }, { transportModes: ["CAR","BUS","TRAIN"], maxParcelWeightKg: 10, maxPackageSize: "MEDIUM", acceptedParcelCategories: ["Documents","Electronics","Clothing"], acceptsFragile: true, maxDetourKm: 8, safetyAgreement: true, onboardingCompleted: true, vehicleVerificationStatus: "VERIFIED" }, { upsert: true });
  carriers.push(user);
}
await User.findOneAndUpdate({ email: "sender@courierpool.dev" }, { firstName: "Neha", lastName: "Singh", email: "sender@courierpool.dev", passwordHash, emailVerified: true }, { upsert: true, setDefaultsOnInsert: true });
await Journey.deleteMany({ notes: "Seed journey" });
await Journey.insertMany([
  { carrierId: carriers[0]!._id, originCity: "Ambala", destinationCity: "Mohali", travelDate: new Date("2026-08-25T00:00:00.000Z"), departureTime: "07:00", expectedArrivalTime: "09:00", transportMode: "CAR", availableWeightKg: 5, price: 150, acceptedParcelCategories: ["Documents","Electronics"], notes: "Seed journey" },
  { carrierId: carriers[1]!._id, originCity: "Ambala", destinationCity: "Mohali", travelDate: new Date("2026-08-25T00:00:00.000Z"), departureTime: "09:00", expectedArrivalTime: "11:30", transportMode: "BUS", availableWeightKg: 2, price: 100, acceptedParcelCategories: ["Documents","Clothing"], notes: "Seed journey" },
  { carrierId: carriers[2]!._id, originCity: "Ambala", destinationCity: "Chandigarh", travelDate: new Date("2026-08-25T00:00:00.000Z"), departureTime: "06:30", expectedArrivalTime: "08:15", transportMode: "CAR", availableWeightKg: 8, price: 120, acceptedParcelCategories: ["Documents","Electronics","Clothing"], notes: "Seed journey" },
  { carrierId: carriers[1]!._id, originCity: "Chandigarh", destinationCity: "Ludhiana", travelDate: new Date("2026-08-25T00:00:00.000Z"), departureTime: "09:30", expectedArrivalTime: "12:00", transportMode: "TRAIN", availableWeightKg: 4, price: 180, acceptedParcelCategories: ["Documents","Clothing"], notes: "Seed journey" }
]);
console.log("Seed complete. Password for all test users: Courier123!");
process.exit(0);
