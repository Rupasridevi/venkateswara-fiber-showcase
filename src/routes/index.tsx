import { createFileRoute } from "@tanstack/react-router";
import { LANGS, LanguageProvider, useI18n, type Lang } from "@/lib/i18n";
import hero from "@/assets/hero-sheets.jpg";
import turbo from "@/assets/turbo-ventilator.jpg";
import colored from "@/assets/colored-sheets.jpg";
import raw from "@/assets/raw-materials.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sri Venkateswara Fiber Sheet Industries | Vijayawada" },
      { name: "description", content: "Manufacturers of fiber roofing sheets, turbo ventilators, fiber products and raw materials in Vijayawada." },
      { property: "og:title", content: "Sri Venkateswara Fiber Sheet Industries" },
      { property: "og:description", content: "Fiber sheets, fiber products and raw materials — Vijayawada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <LanguageProvider>
      <Home />
    </LanguageProvider>
  ),
});

const PHONES = ["9246491992", "9247169743"];
const swatches = ["bg-sheet-green", "bg-sheet-blue", "bg-sheet-white", "bg-sheet-orange"];

function Home() {
  const { t, lang, setLang } = useI18n();
  const productImgs = [colored, turbo, raw];
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="#top" className="min-w-0">
            <span className="block truncate font-display text-lg font-bold text-primary">{t.name}</span>
          </a>
          <nav className="hidden gap-6 text-sm font-medium md:flex">
            <a href="#products" className="hover:text-primary">{t.nav.products}</a>
            <a href="#designs" className="hover:text-primary">{t.nav.designs}</a>
            <a href="#about" className="hover:text-primary">{t.nav.about}</a>
            <a href="#contact" className="hover:text-primary">{t.nav.contact}</a>
          </nav>
          <label className="flex shrink-0 items-center gap-2 text-sm">
            <span aria-hidden>🌐</span>
            <span className="sr-only">Language</span>
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className="rounded-md border bg-card px-2 py-1.5 text-sm"
            >
              {LANGS.map((l) => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden">
        <img src={hero} alt="" width={1600} height={912} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto max-w-6xl px-4 py-28 text-primary-foreground md:py-40">
          <p className="mb-3 inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
            Vijayawada · Fiber Sheets · Ventilators
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-tight md:text-6xl">{t.name}</h1>
          <p className="mt-4 max-w-2xl text-lg font-semibold md:text-xl">{t.tagline}</p>
          <p className="mt-3 max-w-xl opacity-90">{t.heroText}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:+91${PHONES[0]}`} className="rounded-md bg-accent px-6 py-3 font-semibold text-accent-foreground shadow-lg hover:opacity-90">
              📞 {t.callNow}
            </a>
            <a href="#designs" className="rounded-md border border-primary-foreground/60 px-6 py-3 font-semibold hover:bg-primary-foreground/10">
              {t.seeDesigns}
            </a>
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="font-display text-3xl font-bold md:text-4xl">{t.productsTitle}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {t.products.map((p, i) => (
            <article key={p.t} className="overflow-hidden rounded-xl border bg-card shadow-sm">
              <img src={productImgs[i]} alt={p.t} loading="lazy" width={1024} height={1024} className="aspect-[4/3] w-full object-cover" />
              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-primary">{p.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="designs" className="bg-secondary py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{t.designsTitle}</h2>
          <p className="mt-2 text-muted-foreground">{t.designsText}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.designs.map((d, i) => (
              <div key={d.t} className="rounded-xl bg-card p-4 shadow-sm">
                <div className={`h-40 rounded-lg corrugated ${swatches[i]}`} />
                <h3 className="mt-4 font-display text-lg font-bold">{d.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-display text-2xl font-bold">{t.specsTitle}</h3>
              <dl className="mt-6 divide-y rounded-xl border bg-card">
                {t.specs.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 px-5 py-3 text-sm">
                    <dt className="font-semibold">{k}</dt>
                    <dd className="text-muted-foreground">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold">{t.whyTitle}</h3>
              <ul className="mt-6 grid gap-3">
                {t.why.map((w) => (
                  <li key={w} className="flex items-center gap-3 rounded-xl border bg-card px-5 py-4 font-medium">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">✓</span>
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h2 className="font-display text-3xl font-bold md:text-4xl">{t.aboutTitle}</h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{t.aboutText}</p>
      </section>

      <section id="contact" className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{t.contactTitle}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-primary-foreground/10 p-6">
              <p className="text-sm uppercase opacity-80">{t.owner}</p>
              <p className="mt-2 text-xl font-bold">Bhaskar R</p>
            </div>
            <div className="rounded-xl bg-primary-foreground/10 p-6">
              <p className="text-sm uppercase opacity-80">{t.phone}</p>
              {PHONES.map((p) => (
                <a key={p} href={`tel:+91${p}`} className="mt-2 block text-xl font-bold hover:underline">{p}</a>
              ))}
            </div>
            <div className="rounded-xl bg-primary-foreground/10 p-6">
              <p className="text-sm uppercase opacity-80">{t.address}</p>
              <p className="mt-2 font-semibold">{t.addressText}</p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Ramarajyanagar+Kabela+Vijayawada"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-sm font-semibold text-accent hover:underline"
              >
                Google Maps →
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} {t.name}. {t.rights}
      </footer>
    </div>
  );
}
