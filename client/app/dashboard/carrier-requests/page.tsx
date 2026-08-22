import { DashboardShell } from "@/components/DashboardShell";import { BookingList } from "@/components/BookingList";
export default function Requests(){return <DashboardShell title="Carrier requests" subtitle="Review parcel requests submitted against your journeys."><BookingList carrier/></DashboardShell>}
