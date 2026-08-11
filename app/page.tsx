import { ArrowDown, ArrowRight, Check, ChevronRight, CircleCheck, Factory, Leaf, Quote, Sparkles, Star } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { ProductCardBase } from "@/components/products";
import { SpiceJourney } from "@/components/storytelling";
import { Accordion, Container, SectionWrapper } from "@/components/ui";
import { getContent } from "@/content";
import { productService } from "@/services/productService";

const featureIcons = [Leaf, Sparkles, CircleCheck, Star, Factory, Check];

export default async function HomePage() {
  const content = getContent();
  const featuredProducts = (await productService.listProducts()).slice(0, 6);
  const { homepage } = content;

  return (
    <main className="overflow-hidden">
      <Navigation />

      <section className="relative isolate min-h-[calc(100svh-4.5rem)] overflow-hidden bg-[var(--color-pepper)] text-[var(--color-off-white)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_22%,rgb(217_162_27_/_0.3),transparent_22%),radial-gradient(circle_at_82%_74%,rgb(143_29_24_/_0.48),transparent_31%),linear-gradient(125deg,#17130d_0%,#263d2b_50%,#0f0e0b_100%)]" />
        <div className="absolute -left-24 top-24 size-72 rounded-full border border-[rgb(255_248_232_/_0.16)] animate-[spin_35s_linear_infinite]" />
        <div className="absolute -right-24 bottom-6 size-96 rounded-full border border-[rgb(217_162_27_/_0.2)]" />
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgb(255_255_255_/_0.5)_1px,transparent_1px)] [background-size:28px_28px]" />

        <Container className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-center py-20 md:py-28">
          <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-turmeric)]">
            <span className="h-px w-10 bg-current" /> {homepage.hero.eyebrow}
          </p>
          <h1 className="max-w-5xl whitespace-pre-line font-serif text-[clamp(4.25rem,10vw,9rem)] leading-[0.82] tracking-[-0.055em]">
            {homepage.hero.title}
          </h1>
          <p className="mt-8 max-w-xl text-base leading-8 text-white/72 md:text-lg">{homepage.hero.description}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href={homepage.hero.primaryCta.href} className="inline-flex h-13 items-center gap-2 rounded-full bg-[var(--color-turmeric)] px-7 text-sm font-semibold uppercase tracking-[0.04em] text-[var(--color-pepper)] transition hover:-translate-y-1 hover:bg-[var(--color-cream)]">
              {homepage.hero.primaryCta.label} <ArrowRight className="size-4" />
            </Link>
            <Link href={homepage.hero.secondaryCta.href} className="inline-flex h-13 items-center rounded-full border border-white/35 px-7 text-sm font-semibold uppercase tracking-[0.04em] text-white transition hover:border-white hover:bg-white/10">
              {homepage.hero.secondaryCta.label}
            </Link>
          </div>
          <div className="absolute bottom-8 left-5 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-white/55 md:left-8">
            <ArrowDown className="size-4 animate-bounce" /> {homepage.hero.scrollLabel}
          </div>
        </Container>
      </section>

      <section className="border-y border-[rgb(28_26_23_/_0.1)] bg-[var(--color-cream)] py-5">
        <Container className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-forest)] md:justify-between">
          {homepage.trust.items.map((item) => <span key={item} className="flex items-center gap-2"><Check className="size-3 text-[var(--color-chilli)]" />{item}</span>)}
        </Container>
      </section>

      <SectionWrapper id="story" className="bg-[var(--color-off-white)]">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-chilli)]">{homepage.brandStory.eyebrow}</p>
            <h2 className="mt-5 max-w-lg font-serif text-[clamp(3rem,5vw,5.5rem)] leading-[0.9] tracking-[-0.045em]">{homepage.brandStory.title}</h2>
            <p className="mt-7 max-w-lg leading-8 text-[var(--color-stone)]">{homepage.brandStory.description}</p>
            <Link href={homepage.brandStory.cta.href} className="mt-8 inline-flex items-center gap-2 border-b border-[var(--color-pepper)] pb-2 text-sm font-semibold uppercase tracking-[0.08em] transition hover:text-[var(--color-chilli)]">{homepage.brandStory.cta.label} <ArrowRight className="size-4" /></Link>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#5e3520_0%,#d9a21b_48%,#203d2b_100%)] shadow-[var(--shadow-lifted)]">
            <div className="absolute inset-[8%] rounded-full border border-white/30" />
            <div className="absolute inset-[22%] rounded-full border border-white/25" />
            <p className="absolute bottom-8 left-8 max-w-56 font-serif text-4xl leading-none text-white md:text-5xl">Rooted in tradition.</p>
            <span className="absolute right-8 top-8 grid size-16 place-items-center rounded-full bg-[var(--color-cream)] text-xs font-bold uppercase tracking-wider text-[var(--color-pepper)]">Since<br />care</span>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper className="bg-[var(--color-cream)]">
        <Container>
          <div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-chilli)]">Why choose us</p><h2 className="mt-5 font-serif text-[clamp(3rem,5vw,5rem)] leading-[0.92] tracking-[-0.04em]">{homepage.whyChooseUs.heading}</h2></div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[rgb(28_26_23_/_0.12)] bg-[rgb(28_26_23_/_0.12)] md:grid-cols-2 lg:grid-cols-3">
            {homepage.whyChooseUs.items.map((item, index) => { const Icon = featureIcons[index]; return <article key={item.title} className="bg-[var(--color-cream)] p-7 transition hover:bg-[var(--color-off-white)]"><Icon className="size-6 text-[var(--color-chilli)]" /><h3 className="mt-9 font-serif text-3xl">{item.title}</h3><p className="mt-3 text-sm leading-7 text-[var(--color-stone)]">{item.description}</p></article>; })}
          </div>
        </Container>
      </SectionWrapper>

      <SpiceJourney />

      <SectionWrapper id="products" className="bg-[var(--color-off-white)]">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-chilli)]">The essential range</p><h2 className="mt-5 font-serif text-[clamp(3rem,5vw,5rem)] leading-[0.92] tracking-[-0.04em]">Flavour starts here.</h2></div><Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.08em] transition hover:text-[var(--color-chilli)]">View all spices <ChevronRight className="size-4" /></Link></div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{featuredProducts.map((product) => <ProductCardBase key={product.id} product={product} />)}</div>
        </Container>
      </SectionWrapper>

      <SectionWrapper className="bg-[var(--color-forest)] text-[var(--color-off-white)]">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-turmeric)]">{homepage.manufacturing.eyebrow}</p><h2 className="mt-5 font-serif text-[clamp(3rem,5vw,5.5rem)] leading-[0.9] tracking-[-0.045em]">{homepage.manufacturing.title}</h2><p className="mt-6 max-w-md leading-8 text-white/65">{homepage.manufacturing.description}</p><Link href={homepage.manufacturing.cta.href} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.08em] text-[var(--color-turmeric)]">{homepage.manufacturing.cta.label} <ArrowRight className="size-4" /></Link></div><ol className="grid gap-3">{homepage.manufacturing.stages.map((stage, index) => <li key={stage} className="flex items-center gap-6 rounded-xl border border-white/15 bg-white/5 p-5"><span className="font-serif text-4xl text-[var(--color-turmeric)]">0{index + 1}</span><span className="text-lg">{stage}</span></li>)}</ol></Container>
      </SectionWrapper>

      <SectionWrapper className="bg-[var(--color-off-white)]"><Container><div className="mx-auto max-w-2xl text-center"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-chilli)]">Testimonials</p><h2 className="mt-5 font-serif text-[clamp(3rem,5vw,5rem)] leading-[0.92] tracking-[-0.04em]">{homepage.testimonials.heading}</h2></div><div className="mt-12 grid gap-5 lg:grid-cols-3">{homepage.testimonials.items.map((item) => <figure key={item.author} className="rounded-2xl border border-[rgb(28_26_23_/_0.1)] bg-white p-7 shadow-[var(--shadow-soft)]"><Quote className="size-8 text-[var(--color-turmeric)]" /><blockquote className="mt-7 font-serif text-2xl leading-tight">“{item.quote}”</blockquote><figcaption className="mt-8 text-sm"><strong>{item.author}</strong><span className="ml-2 text-[var(--color-stone)]">{item.location}</span></figcaption></figure>)}</div></Container></SectionWrapper>

      <SectionWrapper className="bg-[var(--color-cream)]"><Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-chilli)]">FAQ</p><h2 className="mt-5 font-serif text-[clamp(3rem,5vw,5rem)] leading-[0.92] tracking-[-0.04em]">{homepage.faq.heading}</h2></div><Accordion items={homepage.faq.items.map((item) => ({ id: item.id, title: item.question, content: item.answer }))} /></Container></SectionWrapper>

      <section className="bg-[var(--color-chilli)] px-5 py-20 text-center text-white md:px-8 md:py-28"><div className="mx-auto max-w-4xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-turmeric)]">MS Sainik Masale</p><h2 className="mt-6 font-serif text-[clamp(3.5rem,8vw,7rem)] leading-[0.85] tracking-[-0.05em]">{homepage.cta.title}</h2><p className="mx-auto mt-7 max-w-xl leading-8 text-white/75">{homepage.cta.description}</p><div className="mt-10 flex flex-wrap justify-center gap-4"><Link href={homepage.cta.primaryCta.href} className="inline-flex h-13 items-center rounded-full bg-[var(--color-turmeric)] px-7 text-sm font-semibold uppercase tracking-[0.04em] text-[var(--color-pepper)] transition hover:-translate-y-1">{homepage.cta.primaryCta.label}</Link><Link href={homepage.cta.whatsappCta.href} className="inline-flex h-13 items-center rounded-full border border-white/35 px-7 text-sm font-semibold uppercase tracking-[0.04em] transition hover:bg-white/10">{homepage.cta.whatsappCta.label}</Link></div></div></section>

      <Footer />
    </main>
  );
}
