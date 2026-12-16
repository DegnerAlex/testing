import { useEffect, useState } from 'react'
import {
  Sparkles,
  Zap,
  Shield,
  BarChart3,
  Users,
  Code2,
  Check,
  Star,
  Menu,
  X,
  ArrowRight,
  Github,
  Twitter,
  Linkedin,
  Quote,
} from 'lucide-react'
import About from './pages/About'

const features = [
  {
    icon: Zap,
    title: 'Lightning fast',
    description:
      'Instant load times and zero-config caching keep your workflow moving without a hiccup.',
  },
  {
    icon: Shield,
    title: 'Secure by default',
    description:
      'End-to-end encryption and granular access controls baked into every project, no setup needed.',
  },
  {
    icon: BarChart3,
    title: 'Insightful analytics',
    description:
      'Real-time dashboards surface the metrics that matter so you can act on data, not hunches.',
  },
  {
    icon: Users,
    title: 'Real-time collaboration',
    description:
      'Multiplayer editing with presence indicators keeps your whole team in sync, automatically.',
  },
  {
    icon: Code2,
    title: 'Developer-first APIs',
    description:
      'Type-safe SDKs, webhooks, and CLI tooling designed to slot neatly into your existing stack.',
  },
  {
    icon: Sparkles,
    title: 'AI-powered suggestions',
    description:
      'Smart recommendations learn from your usage patterns and quietly remove busywork.',
  },
]

const testimonials = [
  {
    quote:
      'We shipped our redesign in a week instead of a quarter. The workflow feels almost unfair.',
    name: 'Maya Chen',
    role: 'Head of Product, Northwind',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&h=256&q=80',
  },
  {
    quote:
      'The API is a joy to work with. It is rare that a tool makes our engineers genuinely happy.',
    name: 'Andre Silva',
    role: 'Staff Engineer, Loopwork',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80',
  },
  {
    quote:
      'Onboarding took minutes. Our whole marketing team now builds pages without touching code.',
    name: 'Priya Nair',
    role: 'Growth Lead, Fernwave',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256&q=80',
  },
]

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'Everything you need to launch your first project.',
    features: ['Up to 3 projects', '1 GB storage', 'Community support', 'Core analytics'],
    cta: 'Get started free',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: 'per month',
    description: 'For professionals who need power and polish.',
    features: [
      'Unlimited projects',
      '100 GB storage',
      'Priority support',
      'Advanced analytics',
      'Custom domains',
    ],
    cta: 'Start free trial',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'annual billing',
    description: 'Advanced security and controls for large teams.',
    features: [
      'Everything in Pro',
      'SSO & SAML',
      'Dedicated infrastructure',
      'SLA & 24/7 support',
    ],
    cta: 'Contact sales',
    featured: false,
  },
]
function getHashRoute(): string {
  const hash = window.location.hash.slice(1)
  return hash.length > 0 ? hash : '/'
}

function useHashRoute(): string {
  const [route, setRoute] = useState(getHashRoute)

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getHashRoute())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return route
}

export default function App() {
  const route = useHashRoute()

  if (route === '/about') {
    return <About />
  }

  return <LandingPage />
}

function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-neutral-950 text-white antialiased selection:bg-violet-500/40">
      {/* Navigation */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-neutral-950/80 backdrop-blur-lg">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-sky-400 shadow-lg shadow-violet-500/25">
              <Sparkles className="h-5 w-5 text-white" />
            </span>
            <span className="text-lg font-semibold tracking-tight">Nimbus</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#/about" className="text-sm text-neutral-400 transition-colors hover:text-white">About</a>
            <a href="#features" className="text-sm text-neutral-400 transition-colors hover:text-white">Features</a>
            <a href="#testimonials" className="text-sm text-neutral-400 transition-colors hover:text-white">Testimonials</a>
            <a href="#pricing" className="text-sm text-neutral-400 transition-colors hover:text-white">Pricing</a>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a href="#" className="text-sm font-medium text-neutral-400 transition-colors hover:text-white">
              Sign in
            </a>
            <a
              href="#pricing"
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200"
            >
              Get started
            </a>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-neutral-400 transition hover:bg-white/5 hover:text-white md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {menuOpen && (
          <div id="mobile-menu" className="space-y-1 border-t border-white/5 px-4 pb-4 pt-3 md:hidden">
            <a href="#/about" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-white/5" onClick={() => setMenuOpen(false)}>
              About
            </a>
            <a href="#features" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-white/5" onClick={() => setMenuOpen(false)}>
              Features
            </a>
            <a href="#testimonials" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-white/5" onClick={() => setMenuOpen(false)}>
              Testimonials
            </a>
            <a href="#pricing" className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-white/5" onClick={() => setMenuOpen(false)}>
              Pricing
            </a>
            <a href="#pricing" className="block rounded-lg px-3 py-2 text-sm font-semibold text-white hover:bg-white/5" onClick={() => setMenuOpen(false)}>
              Get started
            </a>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-4 pb-24 pt-36 sm:px-6 lg:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_50%_at_50%_0%,black,transparent)]"
          >
            <div className="absolute left-1/2 top-[-18rem] h-[36rem] w-[72rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-violet-600/30 via-sky-500/20 to-transparent blur-3xl" />
            <div className="absolute right-[10%] top-24 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
            <div className="absolute left-[12%] top-64 h-64 w-64 rounded-full bg-sky-400/15 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
              Introducing Nimbus 2.0
              <span aria-hidden="true">→</span>
            </div>

            <h1 className="mt-8 text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
              Ship products{' '}
              <span className="bg-gradient-to-r from-violet-400 via-sky-400 to-fuchsia-400 bg-clip-text text-transparent">
                beautifully fast
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
              Nimbus is the all-in-one workspace where teams design, build, and launch digital
              products together. No glue code, no busywork — just momentum.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#pricing"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-sky-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:shadow-violet-500/40 sm:w-auto"
              >
                Start building free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#features"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
              >
                See how it works
              </a>
            </div>

            <p className="mt-6 text-xs text-neutral-500">
              Free forever plan · No credit card required · Cancel anytime
            </p>

            {/* Hero image */}
            <figure className="relative mx-auto mt-14 max-w-xl">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-violet-600/30 via-transparent to-sky-500/30 blur-2xl"
              />
              <img
                src="/parrot.png"
                alt="Ярко-красный попугай ара крупным планом"
                width={494}
                height={740}
                loading="eager"
                decoding="async"
                className="relative mx-auto max-h-[26rem] w-auto rounded-3xl border border-white/10 object-cover shadow-2xl shadow-violet-950/50"
              />
              <figcaption className="relative mt-4 text-xs text-neutral-500">
                Our mascot, Captain Nimbus 🦜
              </figcaption>
            </figure>

            {/* Product preview mock */}
            <div className="relative mx-auto mt-20 max-w-5xl">
              <div
                aria-hidden="true"
                className="absolute -inset-x-8 top-8 bottom-0 rounded-[2rem] bg-gradient-to-tr from-violet-600/20 via-transparent to-sky-500/20 blur-2xl"
              />
              <div className="relative rounded-2xl border border-white/10 bg-neutral-900/80 shadow-2xl shadow-violet-950/40 backdrop-blur">
                <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-red-400/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  <span className="ml-4 rounded-md bg-white/5 px-3 py-1 text-[11px] text-neutral-500">
                    app.nimbus.dev/dashboard
                  </span>
                </div>
                <div className="grid gap-4 p-4 sm:grid-cols-4 sm:p-6">
                  <div className="space-y-3 sm:col-span-1">
                    {['Overview', 'Projects', 'Team', 'Settings'].map((item, i) => (
                      <div
                        key={item}
                        className={`h-8 rounded-lg ${i === 0 ? 'bg-violet-500/25 text-violet-200' : 'bg-white/[0.04]'} flex items-center px-3 text-xs`}
                      >
                        {i === 0 ? item : <span className="text-neutral-600">{item}</span>}
                      </div>
                    ))}
                  </div>
                  <div className="grid gap-3 sm:col-span-3 sm:grid-cols-2">
                    {['Team velocity +24%', 'Deploys this week 128', 'Open tasks 37', 'Uptime 99.99%'].map((label) => (
                      <div key={label} className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                        <div className="mb-3 h-2 w-16 rounded-full bg-gradient-to-r from-violet-400/60 to-sky-400/60" />
                        <div className="flex h-12 items-end gap-1.5">
                          {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                            <div
                              key={i}
                              className="w-3 rounded-sm bg-gradient-to-t from-violet-500/40 to-sky-400/70"
                              style={{ height: `${h}%` }}
                            />
                          ))}
                        </div>
                        <p className="mt-3 text-[11px] text-neutral-500">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-violet-400">Features</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Everything your team needs to move fast
              </h2>
              <p className="mt-4 text-neutral-400">
                One workspace replaces the patchwork of tools you are duct-taping together today.
              </p>
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <article
                  key={feature.title}
                  className="group rounded-2xl border border-white/5 bg-white/[0.03] p-7 transition hover:border-violet-400/30 hover:bg-white/[0.06]"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-sky-500/20 ring-1 ring-inset ring-white/10">
                    <feature.icon className="h-5 w-5 text-violet-300" />
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="scroll-mt-20 border-y border-white/5 bg-white/[0.02] px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-sky-400">Testimonials</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Loved by teams that ship
              </h2>
              <div className="mt-4 flex items-center justify-center gap-1.5 text-amber-400">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-5 w-5 fill-current" aria-hidden="true" />
                ))}
                <span className="ml-2 text-sm text-neutral-400">4.9/5 from 2,300+ reviews</span>
              </div>
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  className="flex flex-col rounded-2xl border border-white/5 bg-neutral-900/60 p-7"
                >
                  <Quote className="mb-4 h-6 w-6 text-violet-400/60" aria-hidden="true" />
                  <blockquote className="flex-1 text-sm leading-relaxed text-neutral-300">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
                    <img
                      src={t.image}
                      alt=""
                      loading="lazy"
                      className="h-11 w-11 rounded-full object-cover ring-2 ring-white/10"
                    />
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-neutral-500">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-fuchsia-400">Pricing</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Simple pricing that scales with you
              </h2>
              <p className="mt-4 text-neutral-400">
                Start free, upgrade when you are ready. No hidden fees, ever.
              </p>
            </div>

            <div className="mt-16 grid gap-8 lg:grid-cols-3 lg:items-stretch">
              {plans.map((plan) => (
                <article
                  key={plan.name}
                  className={`relative flex flex-col rounded-2xl p-8 ${
                    plan.featured
                      ? 'border border-violet-400/40 bg-gradient-to-b from-violet-500/10 to-transparent shadow-2xl shadow-violet-950/40'
                      : 'border border-white/5 bg-white/[0.03]'
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-500 to-sky-500 px-4 py-1 text-xs font-semibold">
                      Most popular
                    </span>
                  )}
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  <p className="mt-1 text-sm text-neutral-400">{plan.description}</p>
                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                    <span className="text-sm text-neutral-500">{plan.period}</span>
                  </p>
                  <ul className="mt-8 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-neutral-300">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#"
                    className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${
                      plan.featured
                        ? 'bg-gradient-to-r from-violet-500 to-sky-500 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40'
                        : 'border border-white/10 bg-white/5 text-white hover:bg-white/10'
                    }`}
                  >
                    {plan.cta}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/20 via-neutral-900 to-sky-600/20 px-6 py-16 text-center sm:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-3xl"
            />
            <h2 className="relative text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to ship something great?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-neutral-400">
              Join thousands of teams already building with Nimbus. Your first project takes less
              than five minutes.
            </p>
            <a
              href="#pricing"
              className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200"
            >
              Create your free account
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-sky-400">
              <Sparkles className="h-4 w-4 text-white" />
            </span>
            <span className="font-semibold">Nimbus</span>
          </a>
          <nav aria-label="Social links">
            <ul className="flex items-center gap-5">
              {[
                { icon: Twitter, label: 'Nimbus on Twitter' },
                { icon: Github, label: 'Nimbus on GitHub' },
                { icon: Linkedin, label: 'Nimbus on LinkedIn' },
              ].map((social) => (
                <li key={social.label}>
                  <a
                    href="#"
                    aria-label={social.label}
                    className="text-neutral-500 transition hover:text-white"
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-sm text-neutral-500">© {new Date().getFullYear()} Nimbus, Inc.</p>
        </div>
      </footer>
    </div>
  )
}
