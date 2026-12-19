import { useEffect, useRef, useState } from 'react';

import WorldMap from './WorldMap';
import { LanguageSelect, useI18n } from './i18n.jsx';

function LegalFooter() {
  const { t } = useI18n();
  return (
    <footer>
      <a href="/privacy">{t('Privacy Policy')}</a>
      <a href="/terms">{t('Terms of Service')}</a>
      <a href="/eula">{t('EULA')}</a>
      <a href="/support">{t('Support')}</a>
      <a href="/age-suitability">{t('Age suitability')}</a>
      <a href="/delete-account">{t('Delete account')}</a>
    </footer>
  );
}

function ConsentLine() {
  const { t } = useI18n();
  return (
    <p className="consent">
      {t('By creating an account or subscribing, I confirm that I have read and agree to the EULA, Terms of Service, and Privacy Policy.')}
    </p>
  );
}

const FEATURES = [
  {
    number: '01',
    title: 'Scan the machine',
    body: 'Read the code printed on gym equipment, or identify it from one photo. See the exercise and every muscle it trains.',
  },
  {
    number: '02',
    title: 'Learn the movement',
    body: 'Browse an anatomy-first library with muscle groups, exercise clips, form steps, equipment, and difficulty.',
  },
  {
    number: '03',
    title: 'Train with a plan',
    body: 'Follow a ready-made routine or train with the equipment in front of you. Log sets with reps, weight, and RPE.',
  },
  {
    number: '04',
    title: 'See your progress',
    body: 'Review workout history and stats, keep a weekly streak, and earn XP and milestones as your training adds up.',
  },
  {
    number: '05',
    title: 'Stay accountable',
    body: 'Add friends, compare weekly XP, and use worldwide and regional leaderboards to keep the next session close.',
  },
  {
    number: '06',
    title: 'Share the session',
    body: 'Turn a completed workout into a clean image card and send it with the native share sheet to Instagram, Messages, or another app.',
  },
  {
    number: '07',
    title: 'See the community',
    body: 'Opt in to show your profile picture and worldwide weekly rank on the self-hosted Regional and Worldwide maps and the public website map.',
  },
  {
    number: '08',
    title: 'Own your data',
    body: 'Export your account data, delete your account from the app or website, and turn map sharing off whenever you want.',
  },
];

function Landing() {
  const { t } = useI18n();
  return (
    <div className="site">
      <header className="topbar">
        <a className="brand" href="/" aria-label={t('urmusclemate home')}>
          <img src="/logo.png" alt="" className="brandLogo" />
          <span>urmusclemate</span>
        </a>
        <nav className="topnav" aria-label={t('Main navigation')}>
          <a href="#features">{t('Features')}</a>
          <a href="/map">{t('World map')}</a>
          <a href="#faq">{t('FAQ')}</a>
          <a href="/age-suitability">{t('Age 18+')}</a>
          <a href="/support">{t('Support')}</a>
          <LanguageSelect />
        </nav>
      </header>

      <main className="shell">
        <section className="hero">
          <div className="heroCopy">
            <p className="eyebrow">{t('Train with intent')}</p>
            <h1>{t('Scan any gym machine. See the muscles it trains.')}</h1>
            <p className="lede">
              {t('An anatomy-first gym companion. Scan the code on a machine, see the exact muscles on an anatomy map, follow a plan, and log every set.')}
            </p>
            <div className="heroActions">
              <a className="button" href="/download">{t('Get the app')}</a>
              <a className="button secondary" href="#features">{t('See what it does')}</a>
            </div>
            <p className="microcopy">
              {t('No in-app ads · No dating features ·')} <a href="/age-suitability">{t('18+ only')}</a>
            </p>
          </div>

          <div className="heroVisual" aria-hidden="true">
            <div className="visualGlow" />
            <div className="visualCard">
              <img src="/logo.png" alt="" className="visualLogo" />
              <p className="visualLabel">{t('Your next session')}</p>
              <div className="visualRow">
                <span>{t('Machine identified')}</span>
                <span className="statusPill">{t('Ready')}</span>
              </div>
              <div className="visualRows">
                <span>{t('Muscles trained')}</span>
                <strong>{t('Chest · shoulders · triceps')}</strong>
                <span>{t('Workout plan')}</span>
                <strong>{t('Push · 4 exercises')}</strong>
                <span>{t('Weekly streak')}</span>
                <strong>{t('3 sessions')}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="sectionHeading" id="features">
          <p className="eyebrow">{t('Built for the gym floor')}</p>
          <h2>{t('One app from the first scan to the last rep.')}</h2>
        </section>

        <section className="featureGrid">
          {FEATURES.map((feature) => (
            <article className="feature" key={feature.number}>
              <span className="featureNumber">{feature.number}</span>
              <h3>{t(feature.title)}</h3>
              <p>{t(feature.body)}</p>
            </article>
          ))}
        </section>

        <section className="splitSection">
          <div>
            <p className="eyebrow">{t('Private by design')}</p>
            <h2>{t('Your training data stays yours.')}</h2>
            <p>
              {t('Code scanning happens on your device. Photo recognition sends one frame for identification; it is not stored by us. The app shows no ads, uses no cross-app tracking SDKs, and does not sell your personal data. It is a training app, not a dating app: no dating features, no public feed, no direct messaging, and no user-to-user chat.')}
            </p>
            <p>
              {t('Map sharing is opt-in and off by default. If you turn it on, your approximate marker, profile picture, username, and worldwide weekly rank can appear on the public website map. Turn it off to remove your marker.')}
            </p>
          </div>
          <div className="statusCard">
            <p className="statusTitle">{t('Account controls')}</p>
            <ul>
              <li>{t('Export your account data as JSON')}</li>
              <li>{t('Export workout history as CSV')}</li>
              <li>{t('Delete your account from the app')}</li>
              <li>{t('Delete your account from this website')}</li>
              <li>{t('Turn map sharing on or off')}</li>
            </ul>
            <a className="textLink" href="/delete-account">{t('Delete your account')}</a>
          </div>
        </section>

        <section className="planSection">
          <div>
            <p className="eyebrow">{t('urmusclemate Pro')}</p>
            <h2>{t('The whole app. One membership.')}</h2>
            <p>
              {t('After the intro tour, urmusclemate Pro unlocks the full anatomy library, scanning, workout logging, history, XP, friends, leaderboards, workout sharing, and opt-in maps. Pro is offered monthly or yearly through the app store on your device. The current subscription terms, duration, renewal terms, and any eligible trial are shown in the store purchase sheet before you confirm. Restore purchases is always available in the app.')}
            </p>
            <p className="readOnlyNote">
              {t('This website is for information, the public opt-in map, and account deletion. Sign-in, purchases, workouts, and all current purchase terms are handled in the app and the App Store or Google Play.')}
            </p>
          </div>
        </section>

        <section className="legalSection">
          <h2>{t('Clear terms. Clear privacy.')}</h2>
          <p>{t('Read the documents that apply to your account and subscription. They are available without signing in.')}</p>
          <div className="legalLinks">
            <a href="/terms">{t('Terms of Service')}</a>
            <a href="/privacy">{t('Privacy Policy')}</a>
            <a href="/eula">{t('EULA')}</a>
            <a href="/support">{t('Support')}</a>
            <a href="/age-suitability">{t('Age suitability')}</a>
          </div>
          <ConsentLine />
        </section>

        <section className="mapTeaser">
          <p className="eyebrow">{t('Worldwide map')}</p>
          <h2>{t('See where the community is training.')}</h2>
          <p>
            {t('Only members who turn on Show me on the maps in the app appear on the public map, with their profile picture and worldwide weekly rank. Markers are approximate, map sharing is off by default, and you can turn it off at any time.')}
          </p>
          <a className="button" href="/map">{t('Open the world map')}</a>
        </section>

        <section className="faqSection" id="faq">
          <p className="eyebrow">{t('Common questions')}</p>
          <h2>{t('What urmusclemate does — and does not do.')}</h2>
          <div className="faqList">
            <details>
              <summary>{t('How do I find out which muscles a gym machine works?')}</summary>
              <p>{t('Scan the code printed on the machine with urmusclemate. The app shows the exercise and the exact muscles on an anatomy map. Code scanning runs on your device and works offline. If the machine has no code, or the code is worn, one photo scan identifies it (one photo scan per day).')}</p>
            </details>
            <details>
              <summary>{t('What does urmusclemate do?')}</summary>
              <p>{t('urmusclemate identifies gym machines, shows the muscles they train, and provides an exercise library, workout logging, history, progress tracking, workout image sharing, and opt-in Regional and Worldwide maps.')}</p>
            </details>
            <details>
              <summary>{t('Is urmusclemate free?')}</summary>
              <p>{t('No. After the first-launch tour, an active urmusclemate Pro subscription is required. Pro is offered monthly or yearly. The App Store or Google Play shows the current subscription terms before you confirm.')}</p>
            </details>
            <details>
              <summary>{t('Does urmusclemate offer a free trial?')}</summary>
              <p>{t('A free trial appears only when the store product and your store account are eligible. The paywall shows the exact trial length and the post-trial terms before purchase.')}</p>
            </details>
            <details>
              <summary>{t('Is urmusclemate a dating app?')}</summary>
              <p>{t('No. urmusclemate has no dating features, no public feed, no direct messaging, and no user-to-user chat. Friends and leaderboards compare training activity.')}</p>
            </details>
            <details>
              <summary>{t('Can I share a workout?')}</summary>
              <p>{t('Yes. Open a completed workout in the app and tap Share workout. The app creates an image card and opens the native share sheet for Instagram, Messages, or another app.')}</p>
            </details>
            <details>
              <summary>{t('Will I appear on the website map?')}</summary>
              <p>{t('If you turn on Show me on the maps in the app, your public profile picture, username, and worldwide weekly rank can appear on the public Worldwide map at urmusclemate.com. You can turn map sharing off at any time.')}</p>
            </details>
            <details>
              <summary>{t('Does urmusclemate show my location?')}</summary>
              <p>{t('Only if you turn on Show me on the maps. The marker uses a point rounded to about 1 km and shows your username and worldwide rank on the Regional map for people with the same region label, on the Worldwide map, and on the public website map. Map sharing is off by default. Turn it off to remove the marker. Raw coordinates are never stored.')}</p>
            </details>
            <details>
              <summary>{t('Who can use urmusclemate?')}</summary>
              <p>{t('urmusclemate is intended for users who are 18 years of age or older. Read the age suitability page before using the app.')}</p>
            </details>
            <details>
              <summary>{t('How do I delete my urmusclemate account?')}</summary>
              <p>{t('Delete the account in the app or at urmusclemate.com/delete-account. Cancelling an App Store or Google Play subscription is separate and uses the store subscription settings.')}</p>
            </details>
          </div>
        </section>

        <LegalFooter />
      </main>
    </div>
  );
}
function MapPage() {
  const { t } = useI18n();
  useEffect(() => {
    const previousTitle = document.title;
    const previousDescription = document.querySelector('meta[name="description"]')?.getAttribute('content');
    const previousCanonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
    document.title = 'Worldwide map — urmusclemate';
    const description = 'See opted-in urmusclemate members on the self-hosted Worldwide map, with profile pictures and weekly ranks.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://urmusclemate.com/map';
    const social = [
      ['og:title', 'Worldwide map — urmusclemate'],
      ['og:description', description],
      ['og:url', 'https://urmusclemate.com/map'],
      ['twitter:title', 'Worldwide map — urmusclemate'],
      ['twitter:description', description],
    ];
    const previousSocial = social.map(([property]) => {
      const element = document.querySelector(`meta[property="${property}"], meta[name="${property}"]`);
      return element ? { element, content: element.getAttribute('content') } : null;
    });
    for (const [property, content] of social) {
      let element = document.querySelector(`meta[property="${property}"], meta[name="${property}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(property.startsWith('og:') ? 'property' : 'name', property);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    }
    return () => {
      document.title = previousTitle;
      if (meta) meta.content = previousDescription || '';
      if (canonical) canonical.href = previousCanonical || 'https://urmusclemate.com/';
      previousSocial.forEach((entry) => {
        if (entry) entry.element.setAttribute('content', entry.content || '');
      });
    };
  }, []);

  return (
    <div className="site">
      <header className="topbar">
        <a className="brand" href="/" aria-label={t('urmusclemate home')}>
          <img src="/logo.png" alt="" className="brandLogo" />
          <span>urmusclemate</span>
        </a>
        <nav className="topnav" aria-label={t('Main navigation')}>
          <a href="/#features">{t('Features')}</a>
          <a href="/map">{t('World map')}</a>
          <a href="/#faq">{t('FAQ')}</a>
          <a href="/age-suitability">{t('Age 18+')}</a>
          <a href="/support">{t('Support')}</a>
          <LanguageSelect />
        </nav>
      </header>
      <main className="shell">
        <section className="mapPageHero">
          <p className="eyebrow">{t('Worldwide map')}</p>
          <h1>{t('See where the community is training.')}</h1>
          <p className="lede">
            {t('Only members who turn on Show me on the maps appear here, with their public profile picture and worldwide weekly rank. Markers are approximate and map sharing is off by default.')}
          </p>
          <WorldMap />
          <p className="mapPageNote">
            {t('Map data: Natural Earth, bundled and self-hosted. No Google or Apple map tiles are requested. To report a username or marker, use Support.')}
          </p>
        </section>
        <LegalFooter />
      </main>
    </div>
  );
}

function DeleteAccount() {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState('email');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const call = async (body) => {
    const response = await fetch('/api/delete-account', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || t('Something went wrong. Try again.'));
    return data;
  };

  const requestCode = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await call({ action: 'request', email: email.trim() });
      setStep('code');
      setMessage(t('Check your email for the 6-digit code.'));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const deleteAccount = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await call({ action: 'delete', email: email.trim(), token: code.trim() });
      setStep('done');
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="shell narrow">
      <section className="card">
        <LanguageSelect />
        <h1>{t('Delete your account')}</h1>
        <p>
          {t('This permanently deletes your urmusclemate account, profile, profile picture, workouts, XP, friend connections, and scan rate-limit records. Cancel any active Pro subscription in your App Store or Google Play account settings.')}
        </p>

        {step === 'email' ? (
          <form onSubmit={requestCode}>
            <label>
              {t('Account email')}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </label>
            <button className="button danger" disabled={busy} type="submit">
              {busy ? t('Sending code…') : t('Send deletion code')}
            </button>
          </form>
        ) : null}

        {step === 'code' ? (
          <form onSubmit={deleteAccount}>
            <label>
              6-digit code
              <input
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                autoComplete="one-time-code"
                required
              />
            </label>
            <button className="button danger" disabled={busy} type="submit">
              {busy ? t('Deleting…') : t('Permanently delete account')}
            </button>
          </form>
        ) : null}

        {step === 'done' ? (
          <p className="success">{t('Your account and all associated data were deleted.')}</p>
        ) : null}

        {message ? <p className="muted">{message}</p> : null}
        {error ? <p className="error">{error}</p> : null}
        <ConsentLine />
        <a href="/">{t('Back to urmusclemate')}</a>
      </section>
      <LegalFooter />
    </main>
  );
}


const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.khan.fitz';
const APP_STORE_ID = '6809160256';
const APP_STORE_URL =
  import.meta.env.VITE_APP_STORE_URL || `https://apps.apple.com/app/id${APP_STORE_ID}`;
const HAS_APP_STORE_LISTING = Boolean(import.meta.env.VITE_APP_STORE_URL || APP_STORE_ID);
const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || 'https://gpvithryqrakejjppvdp.supabase.co').replace(/\/+$/, '');
const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_2iNttFwL18SvC53Y0zPriA_U-xVsGaE';
const ADMIN_EMAIL = 'heckqwer09@gmail.com';

function downloadCsv(filename, rows) {
  // A leading = + - @ tab or CR makes a spreadsheet run the cell as a formula.
  const escape = (value) => {
    const text = String(value ?? '');
    return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`;
  };
  const csv = rows.map((row) => row.map(escape).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}


function detectPlatform() {
  if (typeof navigator === 'undefined') return 'unknown';
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'android';
  if (/iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
    return 'ios';
  }
  if (/Mac|Windows|Linux/i.test(navigator.platform || '')) return 'desktop';
  return 'unknown';
}

function AppleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="storeLogo">
      <path fill="currentColor" d="M17.05 12.54c-.02-2.02 1.65-2.99 1.72-3.04-.94-1.37-2.4-1.56-2.91-1.58-1.24-.13-2.42.73-3.05.73-.63 0-1.6-.71-2.63-.69-1.35.02-2.6.78-3.3 1.98-1.4 2.43-.36 6.02 1.01 7.99.67.97 1.47 2.06 2.52 2.02 1.01-.04 1.39-.65 2.61-.65 1.22 0 1.56.65 2.63.63 1.09-.02 1.78-.99 2.45-1.96.77-1.12 1.09-2.2 1.11-2.26-.02-.01-2.13-.82-2.16-3.17zM15.01 6.16c.55-.67.92-1.6.82-2.53-.79.03-1.75.53-2.32 1.2-.51.59-.96 1.54-.84 2.45.88.07 1.79-.45 2.34-1.12z" />
    </svg>
  );
}

function PlayMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="storeLogo">
      <path fill="#00D2FF" d="M3.3 2.3c-.2.2-.3.5-.3.9v17.6c0 .4.1.7.3.9l.1.1 9.9-9.8v-.2L3.4 2.2l-.1.1z" />
      <path fill="#FFD500" d="M16.7 15.2 13.3 12v-.2l3.4-3.2.1.1 4 2.3c1.1.6 1.1 1.7 0 2.3l-4 2.3-.1.1z" />
      <path fill="#FF3A44" d="m16.8 15.1-3.5-3.3-9.9 9.8c.4.4 1 .4 1.7.1l11.7-6.6z" />
      <path fill="#00E676" d="M16.8 8.9 5.1 2.3c-.7-.4-1.3-.3-1.7.1l9.9 9.8 3.5-3.3z" />
    </svg>
  );
}

const SOURCE_PATTERN = /^[a-z0-9_-]{1,32}$/;

// Campaign slug from ?src=, for example /download?src=tiktok. Anything else is dropped.
function readSource() {
  const value = new URLSearchParams(window.location.search).get('src')?.toLowerCase() ?? '';
  return SOURCE_PATTERN.test(value) ? value : null;
}

function trackDownload(eventType, platform) {
  void fetch('/api/download-event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ eventType, platform, source: readSource() }),
    keepalive: true,
  }).catch(() => {});
}

function Download() {
  const { t } = useI18n();
  const [platform, setPlatform] = useState(detectPlatform);
  const tracked = useRef(false);

  useEffect(() => {
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, follow';
    document.head.appendChild(robots);
    return () => robots.remove();
  }, []);

  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;
    // One visit per browser session: a reload is not a new visitor.
    if (sessionStorage.getItem('urm-download-visit')) return;
    sessionStorage.setItem('urm-download-visit', '1');
    trackDownload('visit', platform);
  }, [platform]);

  const openStore = (target) => {
    trackDownload('click', platform);
    window.location.assign(target);
  };

  const isIOS = platform === 'ios';
  const isAndroid = platform === 'android';
  const isDesktop = platform === 'desktop' || platform === 'unknown';

  return (
    <main className="shell downloadShell">
      <section className="card downloadCard">
        <img src="/logo.png" alt="" className="downloadLogo" />
        <LanguageSelect />
        <p className="eyebrow">urmusclemate</p>
        <h1>{t('Get the app')}</h1>
        <p className="downloadIntro">
          {t('Scan gym machines, learn what they train, follow routines, log and share workouts, and opt in to the self-hosted world map. Choose your device to continue.')}
        </p>

        <div className="storeBadges">
          {isIOS || isDesktop ? (
            <a className="storeBadge appleBadge" href={APP_STORE_URL} onClick={(e) => { e.preventDefault(); openStore(APP_STORE_URL); }}>
              <AppleMark />
              <span className="storeBadgeText"><small>{HAS_APP_STORE_LISTING ? t('Download on the') : t('Search the')}</small><strong>App Store</strong></span>
            </a>
          ) : null}
          {isAndroid || isDesktop ? (
            <a className="storeBadge playBadge" href={PLAY_STORE_URL} onClick={(e) => { e.preventDefault(); openStore(PLAY_STORE_URL); }}>
              <PlayMark />
              <span className="storeBadgeText"><small>{t('Get it on')}</small><strong>Google Play</strong></span>
            </a>
          ) : null}
        </div>

        <p className="downloadNote">
          {isIOS
            ? HAS_APP_STORE_LISTING
              ? t('The App Store listing will open.')
              : t('The App Store search page will open. Search for urmusclemate.')
            : isAndroid
              ? t('Google Play will open the Android listing.')
              : t('The App Store search and Google Play links are shown for this device.')}
        </p>
        <a className="textLink" href="/">{t('Back to urmusclemate')}</a>
      </section>
    </main>
  );
}

function AdminOverview({ token, onNavigate }) {
  const [users, setUsers] = useState([]);
  const [downloads, setDownloads] = useState([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      setBusy(true);
      setError('');
      try {
        const [usersResponse, downloadsResponse] = await Promise.all([
          fetch(`${SUPABASE_URL}/functions/v1/admin-users`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
            body: '{}',
          }),
          fetch(`${SUPABASE_URL}/functions/v1/admin-download-stats`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
            body: '{}',
          }),
        ]);
        if (!usersResponse.ok || !downloadsResponse.ok) throw new Error('Could not load overview data.');
        const [usersPayload, downloadsPayload] = await Promise.all([usersResponse.json(), downloadsResponse.json()]);
        if (!active) return;
        setUsers(Array.isArray(usersPayload.users) ? usersPayload.users : []);
        setDownloads(Array.isArray(downloadsPayload.rows) ? downloadsPayload.rows : []);
      } catch (e) {
        if (active) setError(e.message || 'Could not load overview data.');
      } finally {
        if (active) setBusy(false);
      }
    };
    void load();
    return () => { active = false; };
  }, [token]);

  const pro = users.filter((u) => u.isPro).length;
  const trial = users.filter((u) => u.isTrial).length;
  const free = users.filter((u) => !u.isPro && !u.isTrial).length;
  const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
  const recentDownloads = downloads.filter((row) => new Date(`${row.day}T00:00:00Z`).getTime() >= cutoff);
  const views = recentDownloads.filter((r) => r.event_type === 'visit').reduce((sum, r) => sum + Number(r.count || 0), 0);
  const clicks = recentDownloads.filter((r) => r.event_type === 'click').reduce((sum, r) => sum + Number(r.count || 0), 0);
  const now = Date.now();
  const newUsers7 = users.filter((u) => now - new Date(u.joinedAt).getTime() <= 7 * 24 * 60 * 60 * 1000).length;
  const newUsers30 = users.filter((u) => now - new Date(u.joinedAt).getTime() <= 30 * 24 * 60 * 60 * 1000).length;
  const signupMap = new Map();
  for (const user of users) {
    if (!user.joinedAt) continue;
    const at = new Date(user.joinedAt).getTime();
    if (now - at > 30 * 24 * 60 * 60 * 1000) continue;
    const day = new Date(user.joinedAt).toISOString().slice(0, 10);
    signupMap.set(day, (signupMap.get(day) || 0) + 1);
  }
  const signupRows = [...signupMap.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  const signupMax = Math.max(1, ...signupRows.map(([, count]) => count));
  const recentUsers = [...users].sort((a, b) => String(b.joinedAt).localeCompare(String(a.joinedAt))).slice(0, 5);

  return (
    <div className="adminOverview">
      {busy ? <p className="muted">Loading overview…</p> : null}
      {error ? <p className="error">{error}</p> : null}
      <div className="metricGrid">
        <button type="button" className="metric metricButton" onClick={() => onNavigate('users')}><span>Total users</span><strong>{users.length}</strong><small>All accounts · open users</small></button>
        <button type="button" className="metric metricButton" onClick={() => onNavigate('subscriptions')}><span>Pro</span><strong>{pro}</strong><small>Active subscriptions</small></button>
        <button type="button" className="metric metricButton" onClick={() => onNavigate('subscriptions')}><span>Trial</span><strong>{trial}</strong><small>Entitlement trials</small></button>
        <button type="button" className="metric metricButton" onClick={() => onNavigate('subscriptions')}><span>Free</span><strong>{free}</strong><small>No active entitlement</small></button>
        <button type="button" className="metric metricButton" onClick={() => onNavigate('users')}><span>New users · 7d</span><strong>{newUsers7}</strong><small>{newUsers30} in 30 days</small></button>
        <button type="button" className="metric metricButton" onClick={() => onNavigate('downloads')}><span>Views · 30d</span><strong>{views.toLocaleString()}</strong><small>Open downloads</small></button>
        <button type="button" className="metric metricButton" onClick={() => onNavigate('downloads')}><span>Clicks · 30d</span><strong>{clicks.toLocaleString()}</strong><small>Store buttons</small></button>
      </div>
      <section className="card">
        <div className="cardHeading"><h2>New users · 30 days</h2><span className="muted">Daily signups</span></div>
        {signupRows.length === 0 ? <p className="muted">No signups in the last 30 days.</p> : (
          <div className="barChart signupChart">
            {signupRows.map(([day, count]) => (
              <div className="barDay" key={day}>
                <div className="barPair"><div className="bar visits" style={{ height: `${Math.max(2, (count / signupMax) * 100)}%` }} title={`${count} signups`} /></div>
                <span>{new Date(`${day}T00:00:00Z`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
              </div>
            ))}
          </div>
        )}
        <div className="chartLegend"><span><i className="legendVisit" /> Signups</span></div>
      </section>

      <section className="card">
        <div className="cardHeading"><h2>Recent signups</h2><span className="muted">Latest accounts</span></div>
        {recentUsers.length === 0 ? <p className="muted">No users yet.</p> : (
          <div className="tableWrap">
            <table className="adminTable">
              <thead><tr><th>Email</th><th>Username</th><th>Joined</th><th>Status</th></tr></thead>
              <tbody>
                {recentUsers.map((user) => (
                  <tr key={user.id}>
                    <td className="emailCell">{user.email}</td>
                    <td>{user.username || '—'}</td>
                    <td>{user.joinedAt ? new Date(user.joinedAt).toLocaleDateString() : '—'}</td>
                    <td><span className={`userStatus ${user.isPro ? 'proStatus' : 'freeStatus'}`}>{user.isTrial ? 'Trial' : user.isPro ? 'Pro' : 'Free'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function AdminSubscriptions({ token }) {
  const [users, setUsers] = useState([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    let active = true;
    const load = async () => {
      setBusy(true);
      setError('');
      try {
        const response = await fetch(`${SUPABASE_URL}/functions/v1/admin-users`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: '{}',
        });
        if (!response.ok) throw new Error('Could not load subscriptions.');
        const payload = await response.json();
        if (active) setUsers(Array.isArray(payload.users) ? payload.users : []);
      } catch (e) {
        if (active) setError(e.message || 'Could not load subscriptions.');
      } finally {
        if (active) setBusy(false);
      }
    };
    void load();
    return () => { active = false; };
  }, [token]);

  const subscriptions = users.filter((user) => user.isPro || user.isTrial || user.productId || user.expiresAt);
  const visible = subscriptions
    .filter((user) => !search || `${user.email} ${user.username}`.toLowerCase().includes(search.toLowerCase()))
    .filter((user) => filter === 'all' || (filter === 'trial' ? user.isTrial : filter === 'active' ? user.isPro && !user.isTrial : !user.isPro && !user.isTrial));

  return (
    <section className="card usersCard">
      <div className="cardHeading"><h2>Subscriptions</h2><span className="muted">{subscriptions.length} records</span></div>
      <div className="filterBar">
        <button type="button" className="rangeTab" onClick={() => downloadCsv('urmusclemate-subscriptions.csv', [
          ['Email', 'Username', 'Product', 'Status', 'Store', 'Expires', 'Last event'],
          ...visible.map((user) => [user.email, user.username, user.productId || user.periodType, user.isTrial ? 'Trial' : user.isPro ? 'Active' : 'Expired', user.store, user.expiresAt, user.lastEventType]),
        ])}>Export CSV</button>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search email or username" aria-label="Search subscriptions" />
        <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter subscriptions">
          <option value="all">All subscription records</option>
          <option value="active">Active Pro</option>
          <option value="trial">Trials</option>
          <option value="expired">Expired / free</option>
        </select>
      </div>
      {busy ? <p className="muted">Loading subscriptions…</p> : null}
      {error ? <p className="error">{error}</p> : null}
      {!busy && visible.length === 0 ? <p className="muted">No matching subscription records.</p> : null}
      {visible.length > 0 ? (
        <div className="tableWrap">
          <table className="adminTable">
            <thead><tr><th>Email</th><th>Plan / product</th><th>Status</th><th>Store</th><th>Expires</th><th>Last event</th></tr></thead>
            <tbody>
              {visible.map((user) => (
                <tr key={user.id}>
                  <td className="emailCell">{user.email}</td>
                  <td>{user.productId || user.periodType || '—'}</td>
                  <td><span className={`userStatus ${user.isPro ? 'proStatus' : 'freeStatus'}`}>{user.isTrial ? 'Trial' : user.isPro ? 'Active' : 'Expired'}</span></td>
                  <td>{user.store || '—'}</td>
                  <td>{user.expiresAt ? new Date(user.expiresAt).toLocaleDateString() : '—'}</td>
                  <td>{user.lastEventType || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}

function AdminUsers({ token }) {
  const [users, setUsers] = useState([]);
  const [busy, setBusy] = useState(true);
  const [deleting, setDeleting] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    let active = true;
    const load = async () => {
      setBusy(true);
      setError('');
      try {
        const response = await fetch(`${SUPABASE_URL}/functions/v1/admin-users`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: '{}',
        });
        if (!response.ok) throw new Error('Could not load users.');
        const payload = await response.json();
        if (active) setUsers(Array.isArray(payload.users) ? payload.users : []);
      } catch (e) {
        if (active) setError(e.message || 'Could not load users.');
      } finally {
        if (active) setBusy(false);
      }
    };
    void load();
    return () => { active = false; };
  }, [token]);

  const removeUser = async (user) => {
    if (!window.confirm(`Permanently delete ${user.email}? This cannot be undone.`)) return;
    setDeleting(user.id);
    setError('');
    setNotice('');
    try {
      const response = await fetch(`${SUPABASE_URL}/functions/v1/admin-delete-user`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'Could not delete the user.');
      setUsers((current) => current.filter((row) => row.id !== user.id));
      setNotice(`${user.email} was deleted.`);
    } catch (e) {
      setError(e.message || 'Could not delete the user.');
    } finally {
      setDeleting('');
    }
  };

  const visibleUsers = users
    .filter((user) => !search || `${user.email} ${user.username}`.toLowerCase().includes(search.toLowerCase()))
    .filter((user) => filter === 'all' || (filter === 'pro' && user.isPro && !user.isTrial) || (filter === 'trial' && user.isTrial) || (filter === 'free' && !user.isPro && !user.isTrial));

  return (
    <section className="card usersCard">
      <div className="cardHeading">
        <h2>Users</h2>
        <span className="muted">{visibleUsers.length} of {users.length} accounts</span>
      </div>
      <p className="usersNote">Delete removes the account and its associated user data. It does not cancel an App Store or Google Play subscription.</p>
      <div className="filterBar">
        <button type="button" className="rangeTab" onClick={() => downloadCsv('urmusclemate-users.csv', [
          ['Email', 'Username', 'Joined', 'Status', 'Expires', 'Product', 'Store'],
          ...visibleUsers.map((user) => [user.email, user.username, user.joinedAt, user.isTrial ? 'Trial' : user.isPro ? 'Pro' : 'Free', user.expiresAt, user.productId || user.periodType, user.store]),
        ])}>Export CSV</button>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search email or username" aria-label="Search users" />
        <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter users">
          <option value="all">All accounts</option>
          <option value="pro">Pro</option>
          <option value="trial">Trial</option>
          <option value="free">Free</option>
        </select>
      </div>
      {busy ? <p className="muted">Loading users…</p> : null}
      {error ? <p className="error">{error}</p> : null}
      {notice ? <p className="success">{notice}</p> : null}
      {!busy && visibleUsers.length === 0 ? <p className="muted">No matching users.</p> : null}
      {visibleUsers.length > 0 ? (
        <div className="tableWrap">
          <table className="adminTable usersTable">
            <thead>
              <tr><th>Email</th><th>Username</th><th>Joined</th><th>Status</th><th>Expires</th><th /></tr>
            </thead>
            <tbody>
              {visibleUsers.map((user) => (
                <tr key={user.id}>
                  <td className="emailCell">{user.email}</td>
                  <td>{user.username || '—'}</td>
                  <td>{user.joinedAt ? new Date(user.joinedAt).toLocaleDateString() : '—'}</td>
                  <td><span className={`userStatus ${user.isPro ? 'proStatus' : 'freeStatus'}`}>{user.isTrial ? 'Trial' : user.isPro ? 'Pro' : 'Free'}</span></td>
                  <td>{user.expiresAt ? new Date(user.expiresAt).toLocaleDateString() : '—'}</td>
                  <td><button className="deleteButton" type="button" disabled={deleting === user.id} onClick={() => void removeUser(user)}>{deleting === user.id ? 'Deleting…' : 'Delete'}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}

function AdminEvents({ token }) {
  const [events, setEvents] = useState([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const [range, setRange] = useState(30);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      setBusy(true);
      setError('');
      try {
        const response = await fetch(`${SUPABASE_URL}/functions/v1/admin-events`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: '{}',
        });
        if (!response.ok) throw new Error('Could not load app events.');
        const payload = await response.json();
        if (active) setEvents(Array.isArray(payload.events) ? payload.events : []);
      } catch (e) {
        if (active) setError(e.message || 'Could not load app events.');
      } finally {
        if (active) setBusy(false);
      }
    };
    void load();
    return () => { active = false; };
  }, [token]);

  const cutoff = Date.now() - range * 24 * 60 * 60 * 1000;
  const inRange = events.filter((event) => new Date(event.created_at).getTime() >= cutoff);
  const visible = inRange.filter((event) =>
    !search ||
    `${event.email} ${event.username} ${event.event_name} ${event.screen} ${event.target}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  const uniqueUsers = new Set(inRange.map((event) => event.user_id)).size;
  const clickEvents = inRange.filter((event) => event.event_name.endsWith('_click'));
  const screenEvents = inRange.filter((event) => event.event_name === 'screen_view');

  const countBy = (rows, key) => {
    const map = new Map();
    for (const row of rows) {
      const value = row[key] || '—';
      map.set(value, (map.get(value) || 0) + 1);
    }
    return [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12);
  };
  const topTargets = countBy(clickEvents, 'target');
  const topScreens = countBy(screenEvents, 'screen');
  const topEvents = countBy(inRange, 'event_name');

  return (
    <div>
      <div className="rangeTabs">
        {[7, 30, 365].map((days) => (
          <button
            key={days}
            type="button"
            className={`rangeTab${range === days ? ' active' : ''}`}
            onClick={() => setRange(days)}>
            {days === 7 ? '7 days' : days === 30 ? '30 days' : '1 year'}
          </button>
        ))}
      </div>
      {busy ? <p className="muted">Loading app events…</p> : null}
      {error ? <p className="error">{error}</p> : null}
      <div className="metricGrid">
        <article className="metric"><span>Events</span><strong>{inRange.length.toLocaleString()}</strong><small>Last {range === 365 ? 'year' : `${range} days`}</small></article>
        <article className="metric"><span>Active users</span><strong>{uniqueUsers.toLocaleString()}</strong><small>Accounts with events</small></article>
        <article className="metric"><span>Screen views</span><strong>{screenEvents.length.toLocaleString()}</strong><small>Navigation opens</small></article>
        <article className="metric"><span>Click events</span><strong>{clickEvents.length.toLocaleString()}</strong><small>Buttons, segments, rows, cards</small></article>
      </div>
      <div className="adminColumns">
        <section className="card">
          <h2>Top clicked controls</h2>
          {topTargets.length === 0 ? <p className="muted">No clicks in this period.</p> : (
            <div className="platformList">
              {topTargets.map(([name, count]) => (
                <div className="platformRow" key={name}><span>{name}</span><span>{count.toLocaleString()}</span></div>
              ))}
            </div>
          )}
        </section>
        <section className="card">
          <h2>Top screens</h2>
          {topScreens.length === 0 ? <p className="muted">No screen views in this period.</p> : (
            <div className="platformList">
              {topScreens.map(([name, count]) => (
                <div className="platformRow" key={name}><span>{name}</span><span>{count.toLocaleString()}</span></div>
              ))}
            </div>
          )}
        </section>
      </div>
      <section className="card">
        <h2>Event mix</h2>
        {topEvents.length === 0 ? <p className="muted">No events in this period.</p> : (
          <div className="platformList">
            {topEvents.map(([name, count]) => (
              <div className="platformRow" key={name}><span>{name}</span><span>{count.toLocaleString()}</span></div>
            ))}
          </div>
        )}
      </section>
      <section className="card usersCard">
        <div className="cardHeading"><h2>App events</h2><span className="muted">{visible.length} shown</span></div>
        <div className="filterBar">
          <button type="button" className="rangeTab" onClick={() => downloadCsv(`urmusclemate-app-events-${range}d.csv`, [
            ['Time', 'Email', 'Username', 'Event', 'Screen', 'Target', 'Platform', 'App version'],
            ...visible.map((event) => [event.created_at, event.email, event.username, event.event_name, event.screen, event.target, event.platform, event.app_version]),
          ])}>Export CSV</button>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search email, event, screen, or button" aria-label="Search app events" />
        </div>
        {!busy && visible.length === 0 ? <p className="muted">No matching events.</p> : null}
        {visible.length > 0 ? (
          <div className="tableWrap">
            <table className="adminTable">
              <thead><tr><th>Time</th><th>User</th><th>Event</th><th>Screen</th><th>Target</th><th>Platform</th><th>Version</th></tr></thead>
              <tbody>
                {visible.slice(0, 200).map((event) => (
                  <tr key={event.id}>
                    <td>{new Date(event.created_at).toLocaleString()}</td>
                    <td className="emailCell">{event.email || event.username || '—'}</td>
                    <td>{event.event_name}</td>
                    <td>{event.screen || '—'}</td>
                    <td>{event.target || '—'}</td>
                    <td>{event.platform || '—'}</td>
                    <td>{event.app_version || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>
    </div>
  );
}

function Admin() {
  const [token, setToken] = useState(() => localStorage.getItem('urm-admin-token') || '');
  const [refreshToken, setRefreshToken] = useState(() => localStorage.getItem('urm-admin-refresh') || '');
  const [code, setCode] = useState('');
  const [view, setView] = useState('overview');
  const [range, setRange] = useState(30);
  const [stats, setStats] = useState([]);
  const [events, setEvents] = useState([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [codeSent, setCodeSent] = useState(false);

  async function sendCode() {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      setError('Admin sign-in is not configured.');
      return;
    }
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const response = await fetch(`${SUPABASE_URL}/auth/v1/otp`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: ADMIN_EMAIL, create_user: false }),
      });
      if (!response.ok) throw new Error('Could not send the admin code. Wait a minute and try again.');
      setCodeSent(true);
      setNotice('A 6-digit code was emailed to the admin address.');
    } catch (e) {
      setError(e.message || 'Could not send the admin code.');
    } finally {
      setBusy(false);
    }
  }

  async function refreshAccess() {
    if (!refreshToken || !SUPABASE_URL || !SUPABASE_ANON_KEY) return false;
    try {
      const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refresh_token: refreshToken }),
      });
      if (!response.ok) return false;
      const payload = await response.json();
      if (!payload.access_token) return false;
      localStorage.setItem('urm-admin-token', payload.access_token);
      setToken(payload.access_token);
      if (payload.refresh_token) {
        localStorage.setItem('urm-admin-refresh', payload.refresh_token);
        setRefreshToken(payload.refresh_token);
      }
      return true;
    } catch {
      return false;
    }
  }

  const load = async (accessToken) => {
    if (!SUPABASE_URL) {
      setError('Analytics is not configured.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const response = await fetch(`${SUPABASE_URL}/functions/v1/admin-download-stats`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
        body: '{}',
      });
      if (response.status === 401 || response.status === 403) {
        if (response.status === 401 && (await refreshAccess())) return;
        localStorage.removeItem('urm-admin-token');
        localStorage.removeItem('urm-admin-refresh');
        setToken('');
        setRefreshToken('');
        throw new Error('This account is not the admin account.');
      }
      if (!response.ok) throw new Error('Could not load download analytics.');
      const payload = await response.json();
      setStats(
        Array.isArray(payload.rows)
          ? payload.rows.map((row) => ({
              day: row.day,
              event_type: row.event_type,
              platform: row.platform,
              source: row.source || 'direct',
              count: Number(row.count) || 0,
            }))
          : [],
      );
      setEvents(Array.isArray(payload.events) ? payload.events : []);
    } catch (e) {
      setError(e.message || 'Could not load analytics.');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    const previousTitle = document.title;
    const previousRobots = document.querySelector('meta[name="robots"]')?.getAttribute('content');
    document.title = 'Download analytics — urmusclemate';
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.content = 'noindex, nofollow';
    if (token) void load(token);
    else if (refreshToken) void refreshAccess();
    return () => {
      document.title = previousTitle;
      if (robots) robots.content = previousRobots || 'index, follow';
    };
  }, [token, refreshToken]);


  const verify = async (event) => {
    event.preventDefault();
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      setError('Admin sign-in is not configured.');
      return;
    }
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const response = await fetch(`${SUPABASE_URL}/auth/v1/verify`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: ADMIN_EMAIL, token: code.trim(), type: 'email' }),
      });
      if (!response.ok) throw new Error('That code is not valid.');
      const payload = await response.json();
      if (!payload.access_token) throw new Error('No admin session was returned.');
      localStorage.setItem('urm-admin-token', payload.access_token);
      if (payload.refresh_token) {
        localStorage.setItem('urm-admin-refresh', payload.refresh_token);
        setRefreshToken(payload.refresh_token);
      }
      setCode('');
      setToken(payload.access_token);
    } catch (e) {
      setError(e.message || 'Could not verify the admin code.');
      setBusy(false);
    }
  };

  if (!token) {
    return (
      <main className="shell narrow adminLock">
        <section className="card">
          <p className="eyebrow">Private analytics</p>
          <h1>Admin sign in</h1>
          <p>Only {ADMIN_EMAIL} can open the dashboard.</p>
          {!codeSent ? (
            <button className="button" type="button" onClick={sendCode} disabled={busy}>
              {busy ? 'Sending…' : 'Email me a code'}
            </button>
          ) : (
          <form onSubmit={verify}>
            <label>
              6-digit code
              <input
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                autoComplete="one-time-code"
                required
              />
            </label>
            <button className="button" type="submit" disabled={busy}>
              {busy ? 'Checking…' : 'Open dashboard'}
            </button>
            <button className="textButton" type="button" onClick={sendCode} disabled={busy}>Send a new code</button>
          </form>
          )}
          {notice ? <p className="muted">{notice}</p> : null}
          {error ? <p className="error">{error}</p> : null}
          <a className="textLink" href="/">Back to urmusclemate</a>
        </section>
      </main>
    );
  }

  const dayMs = 24 * 60 * 60 * 1000;
  const rangeLabel = range === 7 ? '7 days' : range === 30 ? '30 days' : '1 year';
  const cutoff = Date.now() - range * dayMs;
  const previousCutoff = cutoff - range * dayMs;
  const visible = stats.filter((row) => new Date(`${row.day}T00:00:00Z`).getTime() >= cutoff);
  const previous = stats.filter((row) => {
    const at = new Date(`${row.day}T00:00:00Z`).getTime();
    return at >= previousCutoff && at < cutoff;
  });
  const sum = (rows, type) => rows.filter((r) => r.event_type === type).reduce((total, r) => total + r.count, 0);
  const visits = sum(visible, 'visit');
  const clicks = sum(visible, 'click');
  const previousVisits = sum(previous, 'visit');
  const previousClicks = sum(previous, 'click');
  const rate = visits > 0 ? Math.round((clicks / visits) * 100) : 0;
  const previousRate = previousVisits > 0 ? Math.round((previousClicks / previousVisits) * 100) : 0;
  const comparison = (current, prior) => (prior > 0 ? `${Math.round(((current - prior) / prior) * 100)}%` : '—');
  const today = new Date().toISOString().slice(0, 10);
  const todayVisits = visible.filter((r) => r.day === today && r.event_type === 'visit').reduce((s, r) => s + r.count, 0);
  const averages = range > 0 ? Math.round(visits / range) : 0;
  const activeDays = new Set(visible.filter((r) => r.event_type === 'visit').map((r) => r.day)).size;
  const platformNames = [
    ['ios', 'iPhone / iPad'],
    ['android', 'Android'],
    ['desktop', 'Desktop'],
    ['unknown', 'Unknown'],
  ];
  const platforms = platformNames.map(([name, label]) => ({
    name,
    label,
    visits: visible.filter((r) => r.platform === name && r.event_type === 'visit').reduce((s, r) => s + r.count, 0),
    clicks: visible.filter((r) => r.platform === name && r.event_type === 'click').reduce((s, r) => s + r.count, 0),
  }));
  const activePlatforms = platforms.filter((row) => row.visits > 0 || row.clicks > 0);
  const sourceMap = new Map();
  for (const row of visible) {
    const current = sourceMap.get(row.source) || { name: row.source, visits: 0, clicks: 0 };
    current[row.event_type === 'visit' ? 'visits' : 'clicks'] += row.count;
    sourceMap.set(row.source, current);
  }
  const sources = [...sourceMap.values()].sort((a, b) => b.visits + b.clicks - (a.visits + a.clicks));
  const dayMap = new Map();
  for (const row of visible) {
    const current = dayMap.get(row.day) || { key: row.day, label: row.day, day: row.day, visits: 0, clicks: 0 };
    current[row.event_type === 'visit' ? 'visits' : 'clicks'] += row.count;
    dayMap.set(row.day, current);
  }
  const dayRows = [...dayMap.values()].sort((a, b) => a.day.localeCompare(b.day));
  const monthMap = new Map();
  for (const row of dayRows) {
    const key = row.day.slice(0, 7);
    const current = monthMap.get(key) || { key, label: key, visits: 0, clicks: 0 };
    current.visits += row.visits;
    current.clicks += row.clicks;
    monthMap.set(key, current);
  }
  const chartRows = (range === 365 ? [...monthMap.values()] : dayRows).slice(-31);
  const tableRows = (range === 365 ? [...monthMap.values()] : dayRows).slice(-31);
  const chartMax = Math.max(1, ...chartRows.map((d) => Math.max(d.visits, d.clicks)));
  const chartDate = (row) => {
    const value = range === 365 ? `${row.label}-01T00:00:00Z` : `${row.day}T00:00:00Z`;
    return new Date(value).toLocaleDateString(undefined, range === 365 ? { month: 'short', year: 'numeric' } : { month: 'short', day: 'numeric' });
  };
  const chartWidth = Math.max(620, chartRows.length * 38);
  const chartStart = chartRows.length ? chartDate(chartRows[0]) : '';
  const chartEnd = chartRows.length ? chartDate(chartRows[chartRows.length - 1]) : '';
  const topDays = [...dayRows].sort((a, b) => b.visits - a.visits).slice(0, 5);
  const bestDay = topDays[0];

  return (
    <main className="shell adminShell">
      <section className="adminHeader">
        <div>
          <p className="eyebrow">Private analytics</p>
          <h1>{view === 'overview' ? 'Overview' : view === 'users' ? 'Users' : view === 'subscriptions' ? 'Subscriptions' : view === 'events' ? 'App events' : 'Download analytics'}</h1>
          <p>{view === 'overview' ? 'Accounts, subscriptions, and download activity.' : view === 'users' ? 'Accounts, subscription status, and deletion.' : view === 'subscriptions' ? 'Subscription records and expiry state.' : view === 'events' ? 'Signed-in screen views and button clicks from the mobile app.' : 'Anonymous page views and store-button clicks. A view is one browser session, not one person. No names, IP addresses or devices are stored.'}</p>
        </div>
        <div className="adminStatus"><span className="statusDot" /> Live data</div>
      </section>

      <div className="adminNav">
        <button type="button" className={`rangeTab${view === 'overview' ? ' active' : ''}`} onClick={() => setView('overview')}>Overview</button>
        <button type="button" className={`rangeTab${view === 'users' ? ' active' : ''}`} onClick={() => setView('users')}>Users</button>
        <button type="button" className={`rangeTab${view === 'subscriptions' ? ' active' : ''}`} onClick={() => setView('subscriptions')}>Subscriptions</button>
        <button type="button" className={`rangeTab${view === 'events' ? ' active' : ''}`} onClick={() => setView('events')}>App events</button>
        <button type="button" className={`rangeTab${view === 'downloads' ? ' active' : ''}`} onClick={() => setView('downloads')}>Downloads</button>
      </div>

      {view === 'events' ? (
        <AdminEvents token={token} />
      ) : view === 'downloads' ? (
        <>
      <div className="rangeTabs">
        {[7, 30, 365].map((days) => (
          <button
            key={days}
            type="button"
            className={`rangeTab${range === days ? ' active' : ''}`}
            onClick={() => setRange(days)}>
            {days === 7 ? '7 days' : days === 30 ? '30 days' : '1 year'}
          </button>
        ))}
      </div>

      <p className="periodMeta">
        Showing {rangeLabel} · {activeDays} active {activeDays === 1 ? 'day' : 'days'} · Last refreshed {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </p>

      {busy ? <p className="muted">Loading analytics…</p> : null}
      {error ? <p className="error">{error}</p> : null}

      <div className="metricGrid">
        <article className="metric"><span>Views</span><strong>{visits.toLocaleString()}</strong><small>{comparison(visits, previousVisits)} vs previous period</small></article>
        <article className="metric"><span>Store clicks</span><strong>{clicks.toLocaleString()}</strong><small>{comparison(clicks, previousClicks)} vs previous period</small></article>
        <article className="metric"><span>Click rate</span><strong>{rate}%</strong><small>{comparison(rate, previousRate)} vs previous period</small></article>
        <article className="metric"><span>Views / day</span><strong>{averages.toLocaleString()}</strong><small>Across {rangeLabel}</small></article>
        <article className="metric"><span>Today</span><strong>{todayVisits.toLocaleString()}</strong><small>Views so far</small></article>
        <article className="metric"><span>Best day</span><strong>{bestDay ? bestDay.visits.toLocaleString() : '0'}</strong><small>{bestDay ? bestDay.day : 'No views yet'}</small></article>
      </div>

      <section className="card">
        <div className="cardHeading"><h2>{range === 365 ? 'Monthly traffic' : 'Daily traffic'}</h2><span className="muted">{chartStart}{chartEnd ? ` – ${chartEnd}` : ''}</span></div>
        {chartRows.length === 0 ? <p className="muted">No events in this period.</p> : (
          <div className="chartScroll">
            <div className="barChart" style={{ minWidth: `${chartWidth}px` }}>
              {chartRows.map((day) => (
                <div className="barDay" key={day.key}>
                  <div className="barPair">
                    <div className="bar visits" style={{ height: `${Math.max(2, (day.visits / chartMax) * 100)}%` }} title={`${day.visits} views`} />
                    <div className="bar clicks" style={{ height: `${Math.max(2, (day.clicks / chartMax) * 100)}%` }} title={`${day.clicks} clicks`} />
                  </div>
                  <span>{chartDate(day)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="chartLegend"><span><i className="legendVisit" /> Views</span><span><i className="legendClick" /> Clicks</span></div>
      </section>

      <div className="adminColumns">
        <section className="card">
          <h2>Platform breakdown</h2>
          {activePlatforms.length === 0 ? <p className="muted">No events in this period.</p> : (
            <div className="platformList">
              {activePlatforms.map((row) => {
                const share = visits > 0 ? Math.round((row.visits / visits) * 100) : 0;
                return (
                  <div className="platformBlock" key={row.name}>
                    <div className="platformRow"><span>{row.label}</span><span>{row.visits} views · {row.clicks} clicks</span></div>
                    <div className="platformTrack"><div className="platformFill" style={{ width: `${share}%` }} /></div>
                    <span className="platformShare">{share}% of views</span>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="card">
          <h2>Best days</h2>
          {topDays.length === 0 ? <p className="muted">No events in this period.</p> : (
            <div className="platformList">
              {topDays.map((day) => (
                <div className="platformRow" key={day.day}>
                  <span>{day.day}</span>
                  <span>{day.visits} views · {day.clicks} clicks</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <section className="card">
        <div className="cardHeading"><h2>Campaign sources</h2><span className="muted">/download?src=name · {rangeLabel}</span></div>
        {sources.length === 0 ? <p className="muted">No events in this period.</p> : (
          <div className="tableWrap">
            <table className="adminTable">
              <thead><tr><th>Source</th><th>Views</th><th>Clicks</th><th>Rate</th></tr></thead>
              <tbody>
                {sources.map((row) => (
                  <tr key={row.name}>
                    <td>{row.name}</td>
                    <td>{row.visits.toLocaleString()}</td>
                    <td>{row.clicks.toLocaleString()}</td>
                    <td>{row.visits > 0 ? Math.round((row.clicks / row.visits) * 100) : 0}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="card">
        <div className="cardHeading"><h2>Traffic details</h2><span className="muted">{rangeLabel}</span></div>
        <button type="button" className="rangeTab" onClick={() => downloadCsv(`urmusclemate-traffic-${range}d.csv`, [
          ['Period', 'Views', 'Clicks'],
          ...tableRows.map((row) => [row.label, row.visits, row.clicks]),
        ])}>Export CSV</button>
        {tableRows.length === 0 ? <p className="muted">No events in this period.</p> : (
          <div className="tableWrap">
            <table className="adminTable">
              <thead><tr><th>{range === 365 ? 'Month' : 'Day'}</th><th>Views</th><th>Clicks</th><th>Rate</th></tr></thead>
              <tbody>
                {[...tableRows].reverse().map((row) => (
                  <tr key={row.key}>
                    <td>{row.label}</td>
                    <td>{row.visits.toLocaleString()}</td>
                    <td>{row.clicks.toLocaleString()}</td>
                    <td>{row.visits > 0 ? Math.round((row.clicks / row.visits) * 100) : 0}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="card">
        <div className="cardHeading"><h2>Recent activity</h2><span className="muted">Latest 100 events</span></div>
        {events.length === 0 ? <p className="muted">No download activity yet.</p> : (
          <div className="tableWrap">
            <table className="adminTable">
              <thead><tr><th>Time</th><th>Event</th><th>OS / platform</th><th>Source</th></tr></thead>
              <tbody>
                {events.map((event, index) => (
                  <tr key={`${event.created_at}-${index}`}>
                    <td>{new Date(event.created_at).toLocaleString()}</td>
                    <td>{event.event_type === 'visit' ? 'View' : 'Store click'}</td>
                    <td>{event.platform}</td>
                    <td>{event.source || 'direct'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

        </>
      ) : view === 'users' ? <AdminUsers token={token} /> : view === 'subscriptions' ? <AdminSubscriptions token={token} /> : <AdminOverview token={token} />}

      <button className="textButton" type="button" onClick={() => { localStorage.removeItem('urm-admin-token'); localStorage.removeItem('urm-admin-refresh'); setToken(''); setRefreshToken(''); }}>
        Lock admin
      </button>
      <a className="textLink" href="/">Back to urmusclemate</a>
    </main>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/map') return <MapPage />;
  if (path === '/delete-account') return <DeleteAccount />;
  if (path === '/download') return <Download />;
  if (path === '/admin') return <Admin />;
  return <Landing />;
}
