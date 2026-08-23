import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Header } from "@/components/Header";
export const metadata: Metadata = { title: "CourierPool — Parcels going your way", description: "A journey-first peer-to-peer parcel delivery marketplace." };
export default function Layout({children}:{children:React.ReactNode}) { return <html lang="en"><body><Header/><main>{children}</main><footer className="border-t bg-white py-10"><div className="container-page flex flex-col justify-between gap-3 text-sm text-slate-500 sm:flex-row"><b className="text-ink">CourierPool</b><span>People already going your way.</span><span><Link className="mr-4 underline" href="/terms">Terms</Link>© 2026 CourierPool</span></div></footer></body></html>; }
