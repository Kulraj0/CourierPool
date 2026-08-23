import "./config/env.js";
import bcrypt from "bcryptjs";
import { prisma, connectDatabase } from "./config/prisma.js";

await connectDatabase();
const passwordHash = await bcrypt.hash("Courier123!", 12);
const people = [
  { firstName:"Aman",lastName:"Sharma",email:"aman@courierpool.dev",averageRating:4.9,completedDeliveries:42 },
  { firstName:"Simran",lastName:"Kaur",email:"simran@courierpool.dev",averageRating:4.8,completedDeliveries:27 },
  { firstName:"Rahul",lastName:"Verma",email:"rahul@courierpool.dev",averageRating:4.7,completedDeliveries:18 }
];
const carriers=[];
for(const p of people){
  const user=await prisma.user.upsert({where:{email:p.email},create:{...p,passwordHash,phoneVerified:true,emailVerified:true,identityVerificationStatus:"VERIFIED",carrierOnboardingCompleted:true},update:{...p,passwordHash,phoneVerified:true,emailVerified:true,identityVerificationStatus:"VERIFIED",carrierOnboardingCompleted:true}});
  await prisma.carrierProfile.upsert({where:{userId:user.id},create:{userId:user.id,transportModes:["CAR","MOTORCYCLE"],maxParcelWeightKg:10,acceptedParcelCategories:["Documents","Electronics","Clothing"],acceptsFragile:true,maxDetourKm:8,safetyAgreement:true,vehicleVerificationStatus:"VERIFIED"},update:{transportModes:["CAR","MOTORCYCLE"],maxParcelWeightKg:10,acceptedParcelCategories:["Documents","Electronics","Clothing"],acceptsFragile:true,maxDetourKm:8,safetyAgreement:true,vehicleVerificationStatus:"VERIFIED"}});
  carriers.push(user);
}
await prisma.user.upsert({where:{email:"sender@courierpool.dev"},create:{firstName:"Neha",lastName:"Singh",email:"sender@courierpool.dev",passwordHash,emailVerified:true},update:{passwordHash}});
await prisma.journey.deleteMany({where:{notes:"Seed journey"}});
await prisma.journey.createMany({data:[
  {carrierId:carriers[0]!.id,originCity:"Ambala",destinationCity:"Mohali",travelDate:new Date("2026-08-25T00:00:00.000Z"),departureTime:"07:00",expectedArrivalTime:"09:00",transportMode:"CAR",availableWeightKg:5,price:150,acceptedParcelCategories:["Documents","Electronics"],notes:"Seed journey"},
  {carrierId:carriers[1]!.id,originCity:"Ambala",destinationCity:"Mohali",travelDate:new Date("2026-08-25T00:00:00.000Z"),departureTime:"09:00",expectedArrivalTime:"11:30",transportMode:"CAR",availableWeightKg:2,price:100,acceptedParcelCategories:["Documents","Clothing"],notes:"Seed journey"},
  {carrierId:carriers[2]!.id,originCity:"Ambala",destinationCity:"Chandigarh",travelDate:new Date("2026-08-25T00:00:00.000Z"),departureTime:"06:30",expectedArrivalTime:"08:15",transportMode:"CAR",availableWeightKg:8,price:120,acceptedParcelCategories:["Documents","Electronics","Clothing"],notes:"Seed journey"},
  {carrierId:carriers[1]!.id,originCity:"Chandigarh",destinationCity:"Ludhiana",travelDate:new Date("2026-08-25T00:00:00.000Z"),departureTime:"09:30",expectedArrivalTime:"12:00",transportMode:"MOTORCYCLE",availableWeightKg:4,price:180,acceptedParcelCategories:["Documents","Clothing"],notes:"Seed journey"}
]});
console.log("Neon seed complete. Password for test users: Courier123!");
await prisma.$disconnect();
