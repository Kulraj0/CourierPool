import Link from "next/link";

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return <div className="container-page grid min-h-[72vh] place-items-center py-14"><div className="card w-full max-w-md p-8"><div className="mb-7 text-center"><p className="eyebrow">CourierPool</p><h1 className="mt-2 text-3xl font-black">{title}</h1><p className="mt-2 text-slate-500">{subtitle}</p></div>{children}</div></div>;
}

export function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return <label className="block"><span className="label">{label}</span><input className="field" name={name} type={type} required minLength={type === "password" ? 8 : undefined}/></label>;
}

export function AuthFooter({ register = false }: { register?: boolean }) {
  return <p className="text-center text-sm text-slate-500">{register ? "Already registered?" : "New here?"} <Link href={register ? "/login" : "/register"} className="font-bold text-brand-700">{register ? "Log in" : "Create an account"}</Link></p>;
}
