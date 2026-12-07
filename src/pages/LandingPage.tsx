import { ArrowDown, ArrowRight, ArrowUpRight, Menu, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const portals = [
  {
    name: 'EFA Safety & Security Report',
    description:
      'A match day reporting portal for safety and security officers under the EFA Safety, Security and Safeguarding Office.',
    logo: '/efa_logo.png',
    logoAlt: 'EFA logo',
    href: 'https://efa-matches-safety-security.netlify.app',
  },
  {
    name: 'Matidix Portal',
    description:
      'A portal for managing and tracking Matidix operations and resources.',
    logo: '/inter_logo.png',
    logoAlt: 'Intermobs logo',
    href: 'https://www.intermobs.org',
  },
  {
    name: 'Tillymans Fitness',
    description:
      'A platform for fitness tracking and health management.',
    logo: '/inter_logo.png',
    logoAlt: 'Intermobs logo',
    href: 'https://www.intermobs.org',
  },
  {
    name: 'Zorr',
    description:
      'Whatever you want to do, Zorr is the portal for you. A platform for managing and tracking your operations and resources.',
    logo: '/inter_logo.png',
    logoAlt: 'Intermobs logo',
    href: 'https://www.intermobs.org',
  },
];

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="landing-page min-h-screen bg-white! text-slate-900">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071426]/95 backdrop-blur-xl!">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex items-center justify-between py-4">

          <a
            href="#home"
            className="flex items-center gap-3 text-sm font-bold tracking-[0.16em] text-white! no-underline!"
          >
            <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/5!">
              <img
                src="/inter_logo.png"
                alt="Intermobs"
                className="size-9 object-contain"
              />
            </span>
            INTERMOBS
          </a>

          <nav className="hidden items-center gap-5 text-sm sm:flex sm:gap-8">
            <a
              href="#portals"
              className="text-slate-300 no-underline transition hover:text-white"
            >
              Portals
            </a>

            <a
              href="#about"
              className="text-slate-300 no-underline transition hover:text-white"
            >
              About
            </a>

            <a
              href="#contact"
              className="text-slate-300 no-underline transition hover:text-white"
            >
              Contact
            </a>

            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 font-semibold text-slate-900 no-underline transition hover:bg-cyan-50"
            >
              Log in
              <ArrowUpRight size={15} />
            </Link>
          </nav>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-white/15 p-2 text-white transition hover:bg-white/10 sm:hidden"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          </div>

          <nav id="mobile-navigation" className={`${isMenuOpen ? 'block' : 'hidden'} border-t border-white/10 py-3 text-sm sm:hidden`}
            aria-label="Mobile navigation"
          >
            <a href="#portals" onClick={() => setIsMenuOpen(false)}
              className="block rounded-lg px-3 py-3 text-slate-300 no-underline transition hover:bg-white/5 hover:text-white"
            >
              Portals
            </a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}
              className="block rounded-lg px-3 py-3 text-slate-300 no-underline transition hover:bg-white/5 hover:text-white"
            >
              About
            </a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}
              className="block rounded-lg px-3 py-3 text-slate-300 no-underline transition hover:bg-white/5 hover:text-white"
            >
              Contact
            </a>
            <Link to="/login" onClick={() => setIsMenuOpen(false)}
              className="block rounded-lg px-3 py-3 text-slate-300 no-underline transition hover:bg-white/5 hover:text-white"
            >
              Log in
            </Link>
          </nav>
        </div>
      </header>

      <main id="home">
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-[#071426]!">
          <div className="pointer-events-none absolute -left-40 top-0 size-[500px] rounded-full bg-blue-600/15! blur-[120px]" />
          <div className="pointer-events-none absolute -right-40 bottom-0 size-[500px] rounded-full bg-cyan-500/10! blur-[120px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 md:grid-cols-2 md:py-32 lg:px-10">

            <div className="relative z-10">
              <h1 className="max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Everything connected.
                <span className="mt-2 block text-cyan-400">
                  All in one place.
                </span>
              </h1>

              <p className="mt-7 max-w-lg text-base leading-8 text-slate-400">
                Intermobs brings your essential portals together, helping
                teams access the right tools, information and resources
                from one central workspace.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">

                <a
                  href="#portals"
                  className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-3.5 text-sm font-bold text-slate-950 no-underline transition hover:bg-cyan-300"
                >
                  Explore portals
                  <ArrowRight size={17} />
                </a>

                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white no-underline transition hover:border-white/30 hover:bg-white/10"
                >
                  Access workspace
                  <ArrowUpRight size={16} />
                </Link>

              </div>

              <div className="mt-10 flex items-center gap-3 text-sm text-slate-400">
                <ShieldCheck size={19} className="text-cyan-400" />
                A secure starting point for your team
              </div>
            </div>

            {/* VISUAL */}
            <div className="relative mx-auto flex w-full max-w-md items-center justify-center py-8">

              <div className="absolute size-[310px] rounded-full border border-white/[0.07] sm:size-[390px]" />
              <div className="absolute size-[240px] rounded-full border border-dashed border-cyan-400/20 sm:size-[310px]" />
              <div className="absolute size-[170px] rounded-full bg-cyan-400/10 blur-3xl" />

              <div className="relative z-10 flex size-48 flex-col items-center justify-center rounded-3xl border border-white/15 bg-white/[0.07] shadow-2xl shadow-black/30 backdrop-blur-xl">

                <img
                  src="/inter_logo.png"
                  alt="Intermobs logo"
                  className="size-16 object-contain"
                />

                <span className="mt-3 text-[10px] font-bold tracking-[0.2em] text-cyan-300">
                  YOUR WORKSPACE
                </span>
                <strong className="mt-1 text-xl text-white">
                  Intermobs
                </strong>
                <span className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Connected workspace
                </span>
              </div>

            </div>
          </div>

          <a href="#portals"
            className="relative mx-auto mb-8 flex w-fit items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-slate-500 no-underline transition hover:text-cyan-400"
          >
            <ArrowDown size={14} />
            DISCOVER THE WORKSPACE
          </a>
        </section>

        {/* PORTALS */}
        <section
          id="portals"
          className="scroll-mt-24 bg-[#f8fafc] px-6 py-20 lg:px-10 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">

            <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-blue-700">
                  THE INTERMOBS NETWORK
                </p>

                <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  One place to start.
                </h2>
              </div>

              <p className="max-w-md text-sm leading-7 text-slate-500">
                Explore the portals that bring your organization's essential
                operations, resources and information together.
              </p>

            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              {portals.map(({ name, description, logo, logoAlt, href }, index) => (

                <article
                  key={name}
                  className="group flex min-h-72 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-900/[0.02] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60"
                >

                  <div className="mb-6 flex items-start justify-between">
                    <span className="grid size-16 place-items-center rounded-2xl border border-slate-100 bg-slate-50 p-2 transition group-hover:border-blue-100 group-hover:bg-blue-50">
                      <img
                        src={logo}
                        alt={logoAlt}
                        className="size-full object-contain"
                      />
                    </span>
                    <span className="rounded-full bg-slate-50 px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-slate-400">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-base font-bold leading-6 text-slate-900">
                    {name}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">
                    {description}
                  </p>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 no-underline transition hover:text-blue-900 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
                    >
                      Visit portal
                      <ArrowUpRight
                        size={16}
                        className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>

                </article>

              ))}

            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="scroll-mt-24 bg-white px-6 py-16 lg:px-10 lg:py-20"
        >
          <div className="mx-auto grid max-w-7xl gap-10 rounded-3xl border border-slate-200 bg-slate-50 p-8 md:grid-cols-[1fr_1.4fr] md:items-center md:p-12">

            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-blue-700">
                ABOUT INTERMOBS
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                Less searching.
                <br />
                More doing.
              </h2>
            </div>

            <div>
              <p className="text-sm leading-8 text-slate-600">
                Intermobs is a single starting point for the portals your
                organization relies on. Find the right destination, access
                essential resources and focus on what matters.
              </p>

              <Link
                to="/login"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-700 no-underline transition hover:text-blue-900"
              >
                Access workspace
                <ArrowRight size={17} />
              </Link>
            </div>

          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="scroll-mt-24 bg-[#f8fafc] px-6 py-16 lg:px-10 lg:py-20"
          aria-labelledby="contact-heading"
        >
          <div className="mx-auto grid max-w-7xl gap-10 rounded-3xl border border-slate-200 bg-white p-8 md:grid-cols-[1fr_1.4fr] md:items-center md:p-12">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-blue-700">
                CONTACT
              </p>

              <h2
                id="contact-heading"
                className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl"
              >
                Get in touch.
              </h2>
            </div>

            <div>
              <p className="text-sm leading-8 text-slate-600">
                Have a question about Intermobs? Send us an email and we’ll be
                happy to help.
              </p>

              <a
                href="mailto:info@intermobs.org"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-700 no-underline transition hover:text-blue-900"
              >
                info@intermobs.org
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white px-6 py-7 lg:px-10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">

          <span className="text-sm font-bold tracking-[0.16em] text-slate-800">
            INTERMOBS
          </span>

          <span className="text-xs text-slate-500">
            One home for your portals · © {new Date().getFullYear()} Intermobs
          </span>

        </div>
      </footer>

    </div>
  );
}
