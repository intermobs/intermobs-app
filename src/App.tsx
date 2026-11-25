import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  FolderKanban,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Toaster } from 'react-hot-toast';
import Login from './pages/Login';
import Register from './pages/Register';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import './index.css';
import MatchDayMinus1Report from './pages/MatchDayMinus1Report';
import ProtectedRoute from './components/ProtectedRoute';
import IncidentReport from './pages/IncidentReport';
import MatchDayReport from './pages/MatchDayReport';
import MatchOverview from './pages/MatchOverview';
import SettingsPage from './pages/SettingsPage';

function SplashScreen() {
  return (
    <div className="splash-screen" role="status" aria-label="Loading Intermobs">
      <div className="splash-glow splash-glow-top" />
      <div className="splash-glow splash-glow-bottom" />
      <div className="splash-content">
        <div className="splash-mark">
          <span className="splash-ring splash-ring-outer" />
          <span className="splash-ring splash-ring-inner" />
          <img src="/inter_logo.png" alt="Intermobs" />
        </div>
        <p className="splash-kicker">Intermobs</p>
        <h1>Digital Solutions for a Better World</h1>
        <div className="splash-loader" aria-hidden="true">
          <span />
        </div>
        <p className="splash-status">Loading Intermobs</p>
      </div>
    </div>
  );
}

function ExternalEfaRedirect() {
  useEffect(() => {
    window.location.replace('https://efa-matches-safety-security.netlify.app/login');
  }, []);

  return null;
}

function LandingPage() {
  return (
    <div className="min-h-screen w-screen overflow-x-hidden bg-slate-50 text-slate-950">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a href="#top" className="flex items-center gap-3 !text-slate-950">
            <img src="/inter_logo.png" alt="Intermobs" className="h-12 w-12 object-contain" />
            <div>
              <p className="text-xl font-bold leading-none">Intermobs</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-sky-700">
                Digital Culture
              </p>
            </div>
          </a>
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            <a href="#about" className="text-sm font-semibold text-slate-600 !no-underline hover:!text-sky-700">About</a>
            <a href="#projects" className="text-sm font-semibold text-slate-600 !no-underline hover:!text-sky-700">Projects</a>
            <a href="#portals" className="text-sm font-semibold text-slate-600 !no-underline hover:!text-sky-700">Portals</a>
          </nav>
          <a
            href="#portals"
            className="rounded-lg bg-sky-700 px-4 py-2.5 text-sm font-bold text-white !no-underline shadow-sm transition hover:!bg-sky-800"
          >
            Our Portals
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative isolate overflow-hidden bg-slate-950 text-white">
          <div className="absolute inset-0 -z-10 opacity-40">
            <div className="absolute left-[10%] top-[-180px] h-[480px] w-[480px] rounded-full bg-sky-500/30 blur-[100px]" />
            <div className="absolute bottom-[-260px] right-[5%] h-[520px] w-[520px] rounded-full bg-cyan-400/20 blur-[120px]" />
          </div>
          <div
            className="absolute inset-0 -z-10 opacity-[0.12]"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px)',
              backgroundSize: '56px 56px',
            }}
          />

          <div className="mx-auto grid min-h-[600px] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:px-10">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-cyan-300">
                Technology • Safety • Innovation
              </p>
              <h1 className="max-w-3xl !text-5xl !font-bold !leading-[1.05] sm:!text-6xl lg:!text-7xl">
                Digital solutions built for real impact.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
                Intermobs develops secure, practical platforms that help organizations coordinate operations,
                improve safety, and deliver better outcomes.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#portals"
                  className="inline-flex items-center gap-2 rounded-lg bg-cyan-300 px-5 py-3.5 font-bold text-slate-950 !no-underline transition hover:!bg-white"
                >
                  Explore our portals <ArrowRight size={18} />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center rounded-lg border border-white/20 px-5 py-3.5 font-bold text-white !no-underline transition hover:!border-cyan-300 hover:!text-cyan-300"
                >
                  Discover Intermobs
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Building2, value: 'Organizations', label: 'Trusted digital partners' },
                { icon: ShieldCheck, value: 'Secure', label: 'Access-controlled platforms' },
                { icon: FolderKanban, value: 'Projects', label: 'Purpose-built solutions' },
                { icon: Users, value: 'Teams', label: 'Connected operations' },
              ].map(({ icon: Icon, value, label }) => (
                <div key={value} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur sm:p-6">
                  <Icon className="mb-7 text-cyan-300" size={26} />
                  <p className="text-lg font-bold">{value}</p>
                  <p className="mt-1 text-sm text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-700">About Intermobs</p>
              <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">We turn complex work into connected experiences.</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <ShieldCheck className="text-sky-700" size={28} />
                <h3 className="mt-5 text-lg font-bold">Built for security</h3>
                <p className="mt-2 leading-7 text-slate-600">Protected access and clear workflows help organizations operate with confidence.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <FolderKanban className="text-sky-700" size={28} />
                <h3 className="mt-5 text-lg font-bold">Designed for outcomes</h3>
                <p className="mt-2 leading-7 text-slate-600">Every platform is shaped around practical processes and measurable results.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="border-y border-slate-200 bg-white px-5 py-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-700">Our projects</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">Purpose-built platforms</h2>
            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-9">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-700">Safety &amp; Security</p>
                  <h3 className="mt-2 text-2xl font-bold">EFA Safety and Security Portal</h3>
                  <p className="mt-3 max-w-2xl leading-7 text-slate-600">
                    Coordinated match reporting for incident, match-day, and match planning operations.
                  </p>
                </div>
                <img src="/efa_logo.png" alt="EFA" className="h-20 w-20 object-contain" />
              </div>
            </div>
          </div>
        </section>

        <section id="portals" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-700">Intermobs portals</p>
              <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">Choose a portal</h2>
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <article className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50">
                <img src="/efa_logo.png" alt="" className="h-12 w-12 object-contain" />
              </div>
              <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-sky-700">EFA</p>
              <h3 className="mt-2 text-2xl font-bold">Safety &amp; Security Portal</h3>
              <p className="mt-3 min-h-20 leading-7 text-slate-600">
                Secure access for match reports, incident reporting, and operational coordination.
              </p>
              <a
                href="https://efa-matches-safety-security.netlify.app/login"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-between rounded-xl bg-sky-700 px-5 py-3.5 font-bold text-white !no-underline transition group-hover:!bg-sky-800"
              >
                Open EFA Portal <ArrowRight size={18} />
              </a>
            </article>

            <article className="rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-7">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-white">
                <Building2 className="text-slate-400" size={28} />
              </div>
              <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Coming soon</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-800">Venue Operations Portal</h3>
              <p className="mt-3 min-h-20 leading-7 text-slate-500">
                Central coordination for venues, facilities, teams, and event operations.
              </p>
              <span className="mt-6 inline-flex w-full items-center justify-between rounded-xl border border-slate-300 bg-white px-5 py-3.5 font-bold text-slate-500">
                Upcoming <FolderKanban size={18} />
              </span>
            </article>

            <article className="rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-7">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-white">
                <Users className="text-slate-400" size={28} />
              </div>
              <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Coming soon</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-800">Fan Experience Portal</h3>
              <p className="mt-3 min-h-20 leading-7 text-slate-500">
                Digital services and experiences designed for fans, supporters, and communities.
              </p>
              <span className="mt-6 inline-flex w-full items-center justify-between rounded-xl border border-slate-300 bg-white px-5 py-3.5 font-bold text-slate-500">
                Upcoming <ArrowRight size={18} />
              </span>
            </article>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <div className="flex items-center gap-3">
            <img src="/inter_logo.png" alt="Intermobs" className="h-9 w-9 object-contain" />
            <span className="font-bold text-white">Intermobs</span>
          </div>
          <p className="text-sm">© {new Date().getFullYear()} Intermobs. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    const splashTimer = window.setTimeout(() => setIsBooting(false), 850);
    return () => window.clearTimeout(splashTimer);
  }, []);

  if (isBooting) return <SplashScreen />;

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50!">
        {/* Modern Header */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/portals/efa-safety-security" element={<ExternalEfaRedirect />} />
            <Route path="/portals/efa-safety-security/login" element={<ExternalEfaRedirect />} />
            <Route path="/register" element={<Register />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
            
            {/* These match the 'link' props in your Dashboard cards */}
            <Route path="/match-day-minus1" element={<MatchDayMinus1Report />} />
            <Route path="/match-day" element={<MatchDayReport />} />
            <Route path="/incident-report" element={<IncidentReport />} />
            <Route path="/match-overview" element={<MatchOverview />} />
          </Routes>
        </main>
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}

export default App;
