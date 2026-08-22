"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export function Header() {
  const [user, setUser] = useState<{firstName:string}|null>(null);
  useEffect(() => { api<{firstName:string}>("/auth/me").then(setUser).catch(() => null); }, []);
  return <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur"><div className="container-page flex h-18 items-center justify-between py-4">
    <Link href="/" className="flex items-center gap-2 text-xl font-black tracking-tight"><span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white">CP</span>CourierPool</Link>
    <nav className="hidden items-center gap-7 text-sm font-semibold md:flex"><Link href="/search" className="hover:text-brand-600">Find a courier</Link><Link href="/send/new" className="hover:text-brand-600">Send a parcel</Link><Link href="/carrier" className="hover:text-brand-600">Become a carrier</Link></nav>
    <div className="flex items-center gap-3">{user ? <Link href="/dashboard" className="btn-secondary !px-4 !py-2">Hi, {user.firstName}</Link> : <><Link href="/login" className="hidden text-sm font-semibold sm:block">Log in</Link><Link href="/register" className="btn-primary !px-4 !py-2">Get started</Link></>}</div>
  </div></header>;
}
