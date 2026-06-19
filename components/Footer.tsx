import { profile } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-ink px-5 py-10 text-white md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-black tracking-[0.2em] text-white/60">
            TAKURO EHARA
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-white/75">
            {profile.tagline}
          </p>
        </div>
        <p className="text-xs font-bold tracking-[0.18em] text-white/50">
          BUILT FOR VERCEL
        </p>
      </div>
    </footer>
  );
}
