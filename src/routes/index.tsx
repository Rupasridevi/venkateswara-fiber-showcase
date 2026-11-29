import { createFileRoute } from "@tanstack/react-router";
import { LANGS, LanguageProvider, useI18n, type Lang } from "@/lib/i18n";
import { EnquiryForm } from "@/components/enquiry-form";
import { AssistantPanel } from "@/components/assistant-panel";
import photo01 from "@/assets/fiber-product-01.jpg.asset.json";
import photo02 from "@/assets/fiber-product-02.jpg.asset.json";
import photo03 from "@/assets/fiber-product-03.jpg.asset.json";
import photo04 from "@/assets/fiber-product-04.jpg.asset.json";
import photo05 from "@/assets/fiber-product-05.jpg.asset.json";
import photo06 from "@/assets/fiber-product-06.jpg.asset.json";
import photo07 from "@/assets/fiber-product-07.jpg.asset.json";
import photo08 from "@/assets/fiber-product-08.jpg.asset.json";
import photo09 from "@/assets/fiber-product-09.jpg.asset.json";
import photo10 from "@/assets/fiber-product-10.jpg.asset.json";
import photo11 from "@/assets/fiber-product-11.jpg.asset.json";
import photo12 from "@/assets/fiber-product-12.jpg.asset.json";
import photo13 from "@/assets/fiber-product-13.jpg.asset.json";
import photo14 from "@/assets/fiber-product-14.jpg.asset.json";
import photo15 from "@/assets/fiber-product-15.jpg.asset.json";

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
// The real visiting card, uploaded as app media (see src/assets/visiting-card.jpg.asset.json).
const CARD_IMG = "/__l5e/assets-v1/d180fcaa-77ba-4696-86e4-2e95f330db96/visiting-card.jpg";
const productPhotos = [photo01, photo02, photo03, photo04, photo05, photo06, photo07, photo08, photo09, photo10, photo11, photo12, photo13, photo14, photo15];

function LanguageSwitch() {
  const { lang, setLang, t } = useI18n();
  return (
    <div
      role="group"
      aria-label={t.langLabel}
      className="flex shrink-0 items-center gap-1 rounded-full border bg-card p-1 shadow-sm"
    >
      <span aria-hidden className="px-1.5 text-sm">
        🌐
      </span>
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          className={
            "rounded-full px-3 py-1.5 text-sm font-semibold transition-colors " +
            (lang === l.code
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground")
          }
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

function Home() {
  const { t } = useI18n();
  // No ventilator photo was supplied; keep its details without a sample image.
  const productImgs = [photo01.url, null, photo15.url];
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a href="#top" className="min-w-0">
            <span className="block truncate font-display text-base font-bold text-primary md:text-lg">
              {t.name}
            </span>
          </a>
          <nav className="hidden gap-6 text-sm font-medium lg:flex">
            <a href="#products" className="hover:text-primary">{t.nav.products}</a>
            <a href="#designs" className="hover:text-primary">{t.nav.designs}</a>
            <a href="#about" className="hover:text-primary">{t.nav.about}</a>
            <a href="#enquiry" className="hover:text-primary">{t.formTitle}</a>
            <a href="#contact" className="hover:text-primary">{t.nav.contact}</a>
          </nav>
          <LanguageSwitch />
        </div>
      </header>

      {/* Welcome card: the visiting card photo sits behind this full-screen card. */}
      <section id="top" className="relative flex min-h-[92vh] items-center justify-center overflow-hidden">
        <img
          src={CARD_IMG}
          alt=""
          width={899}
          height={1599}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-welcome-overlay" />
        <div className="relative mx-auto max-w-3xl px-4 py-16 text-center text-primary-foreground">
          <p className="mb-4 inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-accent-foreground">
            {t.welcome}
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-tight drop-shadow-md md:text-6xl">
            {t.name}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg font-semibold md:text-2xl">{t.tagline}</p>
          <p className="mx-auto mt-3 max-w-xl text-sm opacity-90 md:text-base">{t.welcomeText}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href="#products"
              className="rounded-md bg-accent px-7 py-3 font-semibold text-accent-foreground shadow-lg hover:opacity-90"
            >
              {t.enter}
            </a>
            <a
              href={`tel:+91${PHONES[0]}`}
              className="rounded-md border border-primary-foreground/70 px-7 py-3 font-semibold hover:bg-primary-foreground/10"
            >
              📞 {t.callNow}
            </a>
          </div>
          <div className="mx-auto mt-10 max-w-md rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 p-4 text-sm backdrop-blur-sm">
            <p className="font-semibold">
              {t.owner}: {t.ownerName}
            </p>
            <p className="mt-1 opacity-90">{t.addressText}</p>
            <p className="mt-2 font-semibold tracking-wide">{PHONES.join(" · ")}</p>
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="font-display text-3xl font-bold md:text-4xl">{t.productsTitle}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {t.products.map((p, i) => (
            <article key={p.t} className="overflow-hidden rounded-xl border bg-card shadow-sm">
              {productImgs[i] && (
                <img src={productImgs[i] ?? undefined} alt={p.t} loading="lazy" className="aspect-[4/3] w-full bg-secondary object-contain" />
              )}
              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-primary">{p.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-20">
        <AssistantPanel />
      </section>

      <section id="designs" className="bg-secondary py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{t.designsTitle}</h2>
          <p className="mt-2 text-muted-foreground">{t.designsText}</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {productPhotos.map((photo, i) => (
              <figure key={photo.asset_id} className="overflow-hidden rounded-lg border bg-card">
                <img
                  src={photo.url}
                  alt={`${t.designsTitle} — ${i + 1}`}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-contain"
                />
              </figure>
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

      <section id="about" className="mx-auto max-w-5xl px-4 py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <img
            src={photo01.url}
            alt=""
            loading="lazy"
            width={1599}
            height={899}
            className="w-full rounded-lg object-contain shadow-md"
          />
          <div className="text-center md:text-left">
            <h2 className="font-display text-3xl font-bold md:text-4xl">{t.aboutTitle}</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{t.aboutText}</p>
          </div>
        </div>
      </section>

      <section id="enquiry" className="mx-auto max-w-3xl px-4 py-20">
        <h2 className="font-display text-3xl font-bold md:text-4xl">{t.formTitle}</h2>
        <p className="mt-2 text-muted-foreground">{t.formText}</p>
        <div className="mt-8">
          <EnquiryForm />
        </div>
      </section>

      <section id="contact" className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{t.contactTitle}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-primary-foreground/10 p-6">
              <p className="text-sm uppercase opacity-80">{t.owner}</p>
              <p className="mt-2 text-xl font-bold">{t.ownerName}</p>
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
