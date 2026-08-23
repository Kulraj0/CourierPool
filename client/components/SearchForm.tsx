"use client";
import { useRouter } from "next/navigation";
import { FormEvent } from "react";
import { IndiaPlaceAutocomplete } from "@/components/IndiaPlaceAutocomplete";
export function SearchForm({ compact=false }: {compact?:boolean}) { const router = useRouter(); return <form onSubmit={(e:FormEvent<HTMLFormElement>) => { e.preventDefault(); const d = new FormData(e.currentTarget); router.push(`/search?origin=${encodeURIComponent(String(d.get("origin")))}&destination=${encodeURIComponent(String(d.get("destination")))}&date=${d.get("date")}`); }} className={`grid gap-3 ${compact ? "md:grid-cols-[1fr_1fr_1fr_auto]" : "rounded-2xl bg-white p-3 shadow-soft md:grid-cols-[1fr_1fr_1fr_auto]"}`}>
  <div className="rounded-xl px-3 py-2 text-xs font-semibold text-slate-500">FROM<div className="mt-1"><IndiaPlaceAutocomplete name="origin" placeholder="Start typing a place" /></div></div>
  <div className="rounded-xl border-l px-3 py-2 text-xs font-semibold text-slate-500">TO<div className="mt-1"><IndiaPlaceAutocomplete name="destination" placeholder="Start typing a place" /></div></div>
  <label className="rounded-xl border-l px-3 py-2 text-xs font-semibold text-slate-500">TRAVEL DATE<input name="date" required type="date" defaultValue="2026-08-25" className="mt-1 block w-full text-base font-semibold text-ink" /></label>
  <button className="btn-primary px-7">Search journeys</button>
</form>; }
