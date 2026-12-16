import {
  Sparkles,
  ArrowLeft,
  Heart,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Quote,
} from 'lucide-react'

const stats = [
  { value: '2019', label: 'Founded' },
  { value: '48', label: 'Employees' },
  { value: '12,000+', label: 'Teams with us' },
  { value: '99.99%', label: 'Yearly uptime' },
]

const values = [
  {
    icon: Heart,
    title: 'People first',
    description:
      'We build the product for people, not for metrics. Every release starts with a question: will this make the team better off?',
  },
  {
    icon: Lightbulb,
    title: 'Simplicity wins',
    description:
      'Complexity is the enemy of productivity. We strip away everything extra until the interface becomes obvious.',
  },
  {
    icon: Rocket,
    title: 'Speed as a habit',
    description:
      'We deploy dozens of times a day and value fast feedback loops over perfect plans.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust and transparency',
    description:
      'Open roadmaps, honest status updates and security by default — no fine print.',
  },
]

const team = [
  {
    name: 'Maya Chen',
    role: 'CEO & Co-founder',
    bio: 'Previously led product at a fintech company. Believes the best tools are born from real pain.',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&h=256&q=80',
  },
  {
    name: 'Andre Silva',
    role: 'CTO & Co-founder',
    bio: 'Architect of the Nimbus platform. Fifteen years building distributed systems and a lover of strict APIs.',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80',
  },
  {
    name: 'Priya Nair',
    role: 'Design Director',
    bio: 'Makes sure Nimbus is not only powerful but also a joy to use. Typography enthusiast.',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256&q=80',
  },
  {
    name: 'Lena Kovacs',
    role: 'Head of Engineering',
    bio: 'Built a team of 20 engineers across three time zones. Insists on code review for everything.',
    image:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&h=256&q=80',
  },
  {
    name: 'Timur Aliev',
    role: 'Head of Support',
    bio: 'Average first-response time is 4 minutes. Treats support as part of the product, not a cost center.',
    image:
      'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=256&h=256&q=80',
  },
  {
    name: 'David Okafor',
    role: 'Head of Growth',
    bio: 'Makes sure the people who need Nimbus hear about it. Runs experiments every week.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc224a43e?auto=format&fit=crop&w=256&h=256&q=80',
  },
]

export default function About() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white antialiased selection:bg-violet-500/40">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_50%_at_50%_0%,black,transparent)]"
        >
          <div className="absolute left-1/2 top-[-16rem] h-[32rem] w-[64rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-violet-600/30 via-sky-500/20 to-transparent blur-3xl" />
          <div className="absolute right-[12%] top-32 h-64 w-64 rounded-full bg-fuchsia-500/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-3xl text-center">
          <a
            href="#/"
            className="inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </a>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-violet-300">
            <Sparkles className="h-3.5 w-3.5" />
            About us
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            A small team with a{' '}
            <span className="bg-gradient-to-r from-violet-400 via-sky-400 to-fuchsia-400 bg-clip-text text-transparent">
              big mission
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
            Nimbus started as an internal tool built by two founders. Today it is the workspace of
            choice for twelve thousand teams around the world.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8" aria-label="Company in numbers">
        <dl className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/5 bg-white/[0.03] p-6 text-center"
            >
              <dt className="order-2 mt-2 text-xs text-neutral-500">{stat.label}</dt>
              <dd className="order-1 text-2xl font-bold tracking-tight sm:text-3xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Story */}
      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-violet-400">
              Our story
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              From a side project to a product teams trust
            </h2>
          </div>
          <div className="space-y-4 text-neutral-400">
            <p>
              In 2019, Maya and Andre — then colleagues at a startup — were tired of gluing five
              different tools together for a single release. Over one weekend they built the first
              Nimbus prototype, and their team refused to give it up the following week.
            </p>
            <p>
              Six years later we still work like a small distributed team: short cycles, honest
              feedback and an obsession with detail. Everything you see in the product was made by
              hand, with care.
            </p>
            <figure className="rounded-2xl border border-white/5 bg-white/[0.03] p-6">
              <Quote className="mb-3 h-5 w-5 text-violet-400/60" aria-hidden="true" />
              <blockquote className="text-sm leading-relaxed text-neutral-300">
                “We don't build a tool for everyone. We build a tool teams can't imagine working
                without.”
              </blockquote>
              <figcaption className="mt-4 text-xs text-neutral-500">
                — Maya Chen, CEO of Nimbus
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-white/5 bg-white/[0.02] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-sky-400">
              Values
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              The principles Nimbus stands on
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-2xl border border-white/5 bg-white/[0.03] p-7 transition hover:border-sky-400/30 hover:bg-white/[0.06]"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-sky-500/20 ring-1 ring-inset ring-white/10">
                  <value.icon className="h-5 w-5 text-sky-300" />
                </div>
                <h3 className="text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-fuchsia-400">
              Team
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              The people behind Nimbus
            </h2>
            <p className="mt-4 text-neutral-400">
              48 people across 9 time zones. Here is the core six.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <figure
                key={member.name}
                className="flex flex-col rounded-2xl border border-white/5 bg-white/[0.03] p-7 transition hover:border-violet-400/30"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={member.image}
                    alt=""
                    loading="lazy"
                    className="h-14 w-14 rounded-full object-cover ring-2 ring-white/10"
                  />
                  <div>
                    <figcaption className="text-base font-semibold">{member.name}</figcaption>
                    <p className="text-xs text-violet-300">{member.role}</p>
                  </div>
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-neutral-400">
                  {member.bio}
                </blockquote>
              </figure>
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
            Want to work with us?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-neutral-400">
            We are always looking for people who love the details. Check out our open roles or
            just drop us a line.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#/"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200"
            >
              Back to home
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              View pricing
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
