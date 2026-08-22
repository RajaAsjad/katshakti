"use client";

import Image from "next/image";
import CalendlyScript, { BookCallButton } from "@/components/Calendly";
import { BodyLoveKitButton } from "@/components/BodyLoveKit";
import SectionDivider from "@/components/SectionDivider";

const EFT_URL =
  process.env.NEXT_PUBLIC_EFT_URL ||
  "https://www.katshakti.com/en/co-to-jest-eft/";

const painPoints = [
  {
    icon: "/images/iconLotus.png",
    text: "You feel uncomfortable in your body, and nothing you try seems to last",
  },
  {
    icon: "/images/iconSpiral.png",
    text: "You’re stuck in yo-yo dieting and all-or-nothing thinking",
  },
  {
    icon: "/images/iconHand.png",
    text: "You constantly judge and criticise yourself",
  },
  {
    icon: "/images/iconHeart.png",
    text: "Your inner critic is relentless and always finds something wrong with you",
  },
];

const benefits = [
  "Release emotional weight.",
  "Work with your body, not against it.",
  "Feel at home in your skin.",
  "Build habits that last.",
];

const steps = [
  { label: "Step 1", text: "Schedule your free discovery call" },
  { label: "Step 2", text: "Book your 1-to-1 sessions" },
  { label: "Step 3", text: "Identify and work through the patterns keeping you stuck" },
];

const promises = [
  { icon: "/images/iconLotus.png", text: "You will never be shamed" },
  { icon: "/images/iconSpiral.png", text: "We go at your pace" },
  {
    icon: "/images/iconHand.png",
    text: "You’ll feel more calm and hopeful within the first sessions",
  },
  {
    icon: "/images/iconHeart.png",
    text: "We heal the emotional roots, not just change the behaviour",
  },
];

const testimonials = [
  {
    quote:
      "In just three months, my life has truly changed, and honestly, I didn't expect the results to be so dramatic. Kat is a competent, professional person with tremendous sensitivity and knowledge.",
    name: "Maria",
  },
  {
    quote:
      "Working with Kat allowed me to examine my relationship with my body and realize how badly I was treating it. I now feel a desire to treat my body better, with care, rather than out of compulsion and the need to beat myself up.",
    name: "Monika",
  },
  {
    quote:
      "Kat is a person of immense empathy and understanding. She creates a safe space for people to freely express their feelings and thoughts, which in turn helps them fully open up to the issues at hand.",
    name: "Edyta",
  },
];

const imagineItems = [
  "You feel calm and safe in your own skin",
  "Food is no longer a source of stress",
  "Movement feels like care, not punishment",
  "You talk to yourself like an ally, not a bully",
];

export default function HomePage() {
  return (
    <>
      <CalendlyScript />
      <main>
        {/* HERO */}
        <section className="relative grid min-h-[92vh] overflow-hidden bg-[var(--forest)] lg:grid-cols-2">
          <div className="relative z-10 flex flex-col justify-between px-6 py-8 sm:px-10 lg:px-14 lg:py-10">
            <Image
              src="/images/logoColor.png"
              alt="Kat Shakti — EFT | Yoga | Art"
              width={280}
              height={90}
              priority
              className="fade-up w-[min(240px,70vw)] soft-float"
            />

            <div className="my-12 max-w-xl fade-up lg:my-0">
              <h1 className="font-[family-name:var(--font-fraunces)] text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-white">
                The kinder way to a body you feel good in
              </h1>
              <div className="mt-8">
                <BookCallButton />
              </div>
            </div>

            <div className="hidden h-8 lg:block" aria-hidden />
          </div>

          <div className="relative min-h-[48vh] lg:min-h-full">
            <Image
              src="/images/heroKat.png"
              alt="Kat Shakti in nature"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[center_20%]"
            />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--forest)] to-transparent max-lg:hidden" />
          </div>
        </section>

        {/* PAIN POINTS */}
        <section className="section-pad bg-[var(--cream)]">
          <h2 className="text-center text-[clamp(1.7rem,3vw,2.4rem)] font-semibold text-[var(--forest)]">
            Does this sound familiar?
          </h2>
          <div className="mx-auto mt-12 grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {painPoints.map((item) => (
              <div key={item.text} className="text-center">
                <Image
                  src={item.icon}
                  alt=""
                  width={72}
                  height={72}
                  className="mx-auto mb-5 h-16 w-16 object-contain"
                />
                <p className="mx-auto max-w-[16rem] text-[0.98rem] leading-relaxed text-[var(--charcoal)]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
          <SectionDivider />
        </section>

        {/* INSIGHT */}
        <section className="section-pad bg-[var(--sage)]">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-[clamp(1.2rem,2.4vw,1.75rem)] font-semibold leading-snug text-[var(--charcoal)]">
              Probably nobody ever told you that, but weight loss gets so much
              easier when you stop fighting your body and change how you think,
              speak and feel about yourself.
            </p>
            <p className="mx-auto mt-6 max-w-3xl text-[1.05rem] leading-relaxed text-[var(--muted)]">
              When you stop bullying your body and start supporting it, creating
              healthier habits becomes easier and more sustainable.
            </p>
          </div>
        </section>

        {/* HOW I WORK */}
        <section className="relative overflow-hidden">
          <Image
            src="/images/howIWorkBg.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(248,245,238,0.82),rgba(248,245,238,0.7)_45%,rgba(248,245,238,0.78))]" />
          <div className="section-pad relative z-10">
            <h2 className="text-center text-[clamp(1.7rem,3vw,2.3rem)] font-semibold text-[var(--charcoal)]">
              How I work:
            </h2>
            <div className="mx-auto mt-10 grid max-w-5xl gap-12 md:grid-cols-2 md:gap-16">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-[var(--terracotta)]">
                  EFT + mindset
                </h3>
                <p className="mx-auto mt-4 max-w-sm text-[1.02rem] leading-relaxed text-[var(--charcoal)]">
                  We work with the emotions, beliefs, stories and patterns that
                  affect how you feel about your body, food and exercise
                </p>
                <a
                  href={EFT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-8"
                >
                  Learn more about EFT Tapping
                </a>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-[var(--terracotta)]">
                  Movement
                </h3>
                <p className="mx-auto mt-4 max-w-sm text-[1.02rem] leading-relaxed text-[var(--charcoal)]">
                  We introduce supportive movement to help you reconnect with
                  your body and make activity feel like joy, not punishment
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS BAR */}
        <section className="bg-[var(--sage)] px-6 py-10 sm:px-10">
          <div className="mx-auto grid max-w-6xl gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => (
              <p
                key={item}
                className="text-[1.05rem] font-medium leading-snug text-[var(--charcoal)]"
              >
                {item}
              </p>
            ))}
          </div>
        </section>

        {/* WHAT'S NEXT */}
        <section className="section-pad bg-[var(--cream)]">
          <h2 className="text-center text-[clamp(1.7rem,3vw,2.3rem)] font-semibold text-[var(--charcoal)]">
            What’s next?
          </h2>
          <div className="mx-auto mt-10 grid max-w-5xl gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.label} className="text-center">
                <p className="text-lg font-bold text-[var(--terracotta)]">
                  {step.label}
                </p>
                <p className="mx-auto mt-2 max-w-[14rem] text-[1.02rem] leading-relaxed text-[var(--charcoal)]">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <BookCallButton />
          </div>
          <SectionDivider />
          <div className="mx-auto mt-12 max-w-3xl space-y-5 text-center text-[1.02rem] leading-relaxed text-[var(--muted)]">
            <p>
              While I specialise in helping women change their relationship with
              their bodies and create lasting weight-loss habits, EFT can also
              help in many other areas of life.
            </p>
            <p>
              I also work with clients around fear of driving, relationship
              issues, lack of confidence, stress, emotional overwhelm, anxiety,
              limiting beliefs and other issues where they feel stuck.
            </p>
          </div>
        </section>

        {/* BODY LOVE KIT */}
        <section className="section-pad bg-[var(--sage)]">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[1.15rem] font-semibold text-[var(--charcoal)]">
              Not ready to book a call?
            </p>
            <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.15rem)] font-semibold leading-snug text-[var(--charcoal)]">
              You can still start changing your relationship with your body
              today.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-[var(--muted)]">
              Download my free Body Love Kit and get practical EFT tools, plus a
              body appreciation mediation to help you feel more at home in your
              body.
            </p>
            <div className="mt-8 flex justify-center">
              <BodyLoveKitButton />
            </div>
          </div>
        </section>

        {/* STORY */}
        <section className="section-pad bg-[var(--cream)]">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.2fr_0.9fr]">
            <div className="arch-frame mx-auto w-[min(260px,70vw)] order-2 lg:order-1">
              <Image
                src="/images/storyChild.png"
                alt="Kat as a child on the beach"
                width={480}
                height={700}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="order-1 text-center lg:order-2">
              <h2 className="font-[family-name:var(--font-fraunces)] text-[clamp(1.8rem,3vw,2.5rem)] font-semibold text-[var(--forest)]">
                I’ve been where you are
              </h2>
              <div className="mx-auto mt-6 max-w-xl space-y-5 text-[1.02rem] leading-relaxed text-[var(--charcoal)]">
                <p>
                  I spent a lifetime hating my body, trying to fix it with
                  diets, strict plans, and constant self-criticism. Nothing
                  lasted, and I was left feeling ashamed, frustrated, and
                  exhausted.
                </p>
                <p>
                  Everything changed when I discovered EFT tapping. Instead of
                  punishing my body, I learned to support it. From that place, I
                  finally felt at home in my skin, and my body began to change
                  naturally.
                </p>
                <p>
                  Today, as a certified EFT practitioner and yoga teacher, I
                  help women release shame, calm their nervous system, and build
                  real self-acceptance so change can become enjoyable and
                  lasting!
                </p>
              </div>
            </div>

            <div className="arch-frame mx-auto w-[min(260px,70vw)] order-3">
              <Image
                src="/images/storyAdult.png"
                alt="Kat on a tropical beach"
                width={480}
                height={700}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <SectionDivider />
        </section>

        {/* TESTIMONIALS */}
        <section className="section-pad bg-[var(--cream-warm)]">
          <h2 className="text-center text-[clamp(1.6rem,3vw,2.2rem)] font-semibold text-[var(--charcoal)]">
            Women who chose the kinder way say:
          </h2>
          <div className="mx-auto mt-12 grid max-w-6xl gap-10 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.name} className="text-center">
                <blockquote className="text-[0.98rem] leading-relaxed text-[var(--charcoal)]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-5 font-semibold text-[var(--forest)]">
                  {item.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* SELF-LOVE PROMISE */}
        <section className="section-pad bg-[var(--sage)]">
          <h2 className="text-center text-[clamp(1.6rem,3vw,2.2rem)] font-semibold text-[var(--charcoal)]">
            My Self-Love Promise
          </h2>
          <div className="mx-auto mt-12 grid max-w-5xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((item) => (
              <div key={item.text} className="text-center">
                <Image
                  src={item.icon}
                  alt=""
                  width={64}
                  height={64}
                  className="mx-auto mb-4 h-14 w-14 object-contain"
                />
                <p className="mx-auto max-w-[12rem] text-[0.98rem] leading-snug text-[var(--charcoal)]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-12 max-w-2xl text-center text-[1.08rem] font-medium leading-relaxed text-[var(--charcoal)]">
            Because you can’t look after something you hate – but you can
            transform something you love.
          </p>
          <SectionDivider />
        </section>

        {/* IMAGINE */}
        <section className="relative min-h-[70vh] overflow-hidden">
          <Image
            src="/images/imagineBg.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[70%_center]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(248,245,238,0.88)_0%,rgba(248,245,238,0.72)_42%,rgba(248,245,238,0.15)_70%,rgba(248,245,238,0.05)_100%)] max-md:bg-[linear-gradient(180deg,rgba(248,245,238,0.92),rgba(248,245,238,0.55)_55%,rgba(248,245,238,0.2))]" />
          <div className="relative z-10 flex min-h-[70vh] flex-col justify-center px-6 py-16 sm:px-10 lg:px-16">
            <div className="max-w-xl">
              <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold text-[var(--forest)]">
                Imagine this version of you
              </h2>
              <ul className="mt-6 space-y-3">
                {imagineItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[1.05rem] text-[var(--charcoal)]"
                  >
                    <span className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--forest)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 max-w-md text-[1.02rem] leading-relaxed text-[var(--muted)]">
                You’ve tried fighting your body, and it didn’t work. Now try the
                kinder way – book your free discovery call.
              </p>
              <div className="mt-8">
                <BookCallButton />
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-[var(--forest)] px-6 py-10 text-center text-white sm:px-10">
          <Image
            src="/images/logoWhite.png"
            alt="Kat Shakti"
            width={220}
            height={70}
            className="mx-auto w-[180px]"
          />
          <p className="mt-5 text-sm text-white/75">
            © {new Date().getFullYear()} Kat Shakti. All rights reserved.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-white/80">
            <a
              href="https://www.katshakti.com/polityka-prywatnosci/"
              className="hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacy policy
            </a>
            <a
              href="https://www.katshakti.com/"
              className="hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              Existing site
            </a>
          </div>
        </footer>
      </main>
    </>
  );
}
