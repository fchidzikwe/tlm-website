# Project Tree
# ─────────────────────────────────────────────────
# topical-logo-mats/
# ├─ app/
# │  ├─ (site)/
# │  │  ├─ about/page.tsx
# │  │  ├─ contact/page.tsx
# │  │  ├─ gallery/page.tsx
# │  │  ├─ industries/page.tsx
# │  │  └─ products/page.tsx
# │  ├─ api/contact/route.ts
# │  ├─ favicon.ico                # (placeholder — replace in /public)
# │  ├─ globals.css
# │  ├─ layout.tsx
# │  ├─ page.tsx
# │  ├─ robots.txt/route.ts
# │  └─ sitemap.ts
# ├─ components/
# │  ├─ CTASection.tsx
# │  ├─ FeatureCard.tsx
# │  ├─ Footer.tsx
# │  ├─ Header.tsx
# │  ├─ LogoCloud.tsx
# │  └─ Testimonial.tsx
# ├─ lib/
# │  └─ seo.ts
# ├─ public/
# │  ├─ logo.svg                   # simple brand mark (editable)
# │  └─ og-image.png               # OpenGraph (placeholder)
# ├─ __mocks__/
# │  ├─ fileMock.js
# │  └─ styleMock.js
# ├─ __tests__/
# │  ├─ contact-api.test.ts
# │  ├─ header-mobile.test.tsx
# │  ├─ header.test.tsx
# │  ├─ home.test.tsx
# │  └─ sitemap.test.ts
# ├─ .gitignore
# ├─ jest.config.cjs
# ├─ next-env.d.ts
# ├─ next.config.mjs
# ├─ package.json
# ├─ postcss.config.js
# ├─ tailwind.config.js
# ├─ test-setup.ts
# ├─ tsconfig.json
# └─ README.md


// .gitignore
node_modules
.next
out
.vercel
.env*
coverage


// next.config.mjs
/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'geolocation=(), microphone=(), camera=()' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
    ];
  },
};

export default nextConfig;


// package.json
{
  "name": "topical-logo-mats",
  "version": "1.2.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint . --ext .ts,.tsx,.js,.jsx",
    "test": "jest",
    "test:watch": "jest --watch",
    "postbuild": "node ./scripts/postbuild.js || echo 'postbuild optional'"
  },
  "dependencies": {
    "next": "14.2.5",
    "react": "18.3.1",
    "react-dom": "18.3.1"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "6.6.3",
    "@testing-library/react": "16.0.1",
    "@testing-library/user-event": "14.5.2",
    "@types/jest": "29.5.12",
    "@types/node": "20.14.12",
    "@types/react": "18.3.8",
    "@types/react-dom": "18.3.0",
    "autoprefixer": "10.4.20",
    "eslint": "9.9.0",
    "eslint-config-next": "14.2.5",
    "identity-obj-proxy": "3.0.0",
    "jest": "29.7.0",
    "jest-environment-jsdom": "29.7.0",
    "postcss": "8.4.47",
    "tailwindcss": "3.4.10",
    "typescript": "5.6.3"
  }
}


// jest.config.cjs
const nextJest = require('next/jest');
const createJestConfig = nextJest({ dir: './' });

/** @type {import('jest').Config} */
const customJestConfig = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/test-setup.ts'],
  testPathIgnorePatterns: ['<rootDir>/.next/', '<rootDir>/node_modules/'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '^.+\\.(css|less|sass|scss)$': '<rootDir>/__mocks__/styleMock.js',
    '^.+\\.(png|jpg|jpeg|gif|svg)$': '<rootDir>/__mocks__/fileMock.js'
  },
  testEnvironmentOptions: {
    customExportConditions: ['react-server', 'node']
  }
};

module.exports = createJestConfig(customJestConfig);


// __mocks__/styleMock.js
module.exports = {};

// __mocks__/fileMock.js
module.exports = 'test-file-stub';


// test-setup.ts
import '@testing-library/jest-dom';


// postcss.config.js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};


// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0E7C66', // primary green — adjust to your brand
          dark: '#0A5B4C',
          light: '#14A389'
        }
      },
      boxShadow: {
        soft: '0 8px 30px rgba(0,0,0,0.08)'
      }
    },
  },
  plugins: [],
};


// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["DOM", "DOM.Iterable", "ES2022"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "baseUrl": ".",
    "paths": { "@/*": ["./*"] },
    "types": ["jest", "node"]
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}


// next-env.d.ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />
/// <reference types="next/navigation-types/compat/navigation" />

// NOTE: This file should not be edited


// app/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root { color-scheme: light dark; }
html, body { height: 100%; }
body { @apply bg-white text-gray-900 antialiased; }

/* Fancy gradient background accents */
.bg-grid {
  background-image: linear-gradient(rgba(14,124,102,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(14,124,102,0.08) 1px, transparent 1px);
  background-size: 32px 32px;
}

.container-prose p { @apply text-gray-600 leading-relaxed; }
.container-prose h2 { @apply text-2xl font-semibold mt-10 mb-2; }


// lib/seo.ts
export const site = {
  name: 'Topical Logo Mats',
  url: 'https://www.topicallogomats.com', // update when you have the real domain
  description: 'Premium custom logo mats for businesses: durable, on-brand, and built to impress from the entrance to the boardroom.',
  locale: 'en_ZA'
} as const;

export function jsonLdOrg() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: site.url,
    logo: `${site.url}/logo.svg`,
    sameAs: [
      // Add social profiles when available
    ],
    contactPoint: [{
      '@type': 'ContactPoint',
      telephone: '+27-67-073-8900',
      contactType: 'sales',
      areaServed: 'ZA',
      availableLanguage: ['English']
    }]
  } as const;
}


// components/Header.tsx
'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);
  const nav = [
    { href: '/products', label: 'Products' },
    { href: '/industries', label: 'Industries' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.svg" alt="Topical Logo Mats" width={36} height={36} />
            <span className="font-semibold tracking-tight">Topical Logo Mats</span>
          </Link>
          <nav className="hidden md:flex gap-8 items-center">
            {nav.map(n => (
              <Link key={n.href} href={n.href} className="text-sm text-gray-700 hover:text-brand font-medium">
                {n.label}
              </Link>
            ))}
            <Link href="/contact" className="inline-flex items-center rounded-xl bg-brand px-4 py-2 text-white shadow-soft hover:bg-brand-dark">
              Get a Quote
            </Link>
          </nav>
          <button onClick={() => setOpen(!open)} className="md:hidden inline-flex items-center p-2 border rounded-lg" aria-label="Toggle menu">
            <span className="i">☰</span>
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t border-gray-100 pb-4">
            <div className="flex flex-col gap-2 pt-2">
              {nav.map(n => (
                <Link key={n.href} href={n.href} className="px-2 py-2 text-gray-800 hover:text-brand" onClick={() => setOpen(false)}>
                  {n.label}
                </Link>
              ))}
              <Link href="/contact" className="px-2 py-2 text-brand font-semibold" onClick={() => setOpen(false)}>
                Get a Quote →
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}


// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="border-t border-gray-100 mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-4 gap-8 text-sm">
        <div className="col-span-2">
          <p className="text-lg font-semibold">Topical Logo Mats</p>
          <p className="text-gray-600 mt-2">Premium custom logo mats for retail, hospitality, offices and industrial sites.</p>
          <p className="text-gray-600 mt-2">Johannesburg, South Africa</p>
        </div>
        <div>
          <p className="font-semibold mb-2">Company</p>
          <ul className="space-y-2 text-gray-600">
            <li><a href="/about" className="hover:text-brand">About</a></li>
            <li><a href="/industries" className="hover:text-brand">Industries</a></li>
            <li><a href="/gallery" className="hover:text-brand">Gallery</a></li>
            <li><a href="/contact" className="hover:text-brand">Contact</a></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold mb-2">Legal</p>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-brand">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-brand">Terms of Use</a></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-gray-500 pb-8">© {new Date().getFullYear()} Topical Logo Mats. All rights reserved.</div>
    </footer>
  );
}


// components/CTASection.tsx
import Link from 'next/link';
export default function CTASection() {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-brand text-white p-10 shadow-soft">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-light/40 to-black/20" />
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-2xl md:text-3xl font-semibold leading-tight">Bring your brand to the floor.</h3>
          <p className="mt-3 text-white/90">Custom, durable, and stunning logo mats — engineered for high traffic and built to last. Get a same‑day quote and free mock‑up.</p>
        </div>
        <div className="md:text-right">
          <Link href="/contact" className="inline-flex items-center rounded-xl bg-white text-brand px-5 py-3 font-semibold hover:bg-gray-50 shadow-soft">
            Get a Quote →
          </Link>
        </div>
      </div>
    </section>
  );
}


// components/FeatureCard.tsx
export default function FeatureCard({ title, desc, icon }: { title: string; desc: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-100 p-6 bg-white shadow-soft hover:shadow-lg transition">
      <div className="text-3xl">{icon}</div>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-gray-600">{desc}</p>
    </div>
  );
}


// components/Testimonial.tsx
export default function Testimonial() {
  return (
    <div className="rounded-2xl border p-6 bg-white shadow-soft">
      <blockquote className="text-gray-800 text-lg">“The mats elevated our entrance — crisp logo, premium feel, and they handle daily foot traffic with ease.”</blockquote>
      <div className="mt-4 text-sm text-gray-600">— Operations Manager, Retail Chain</div>
    </div>
  );
}


// components/LogoCloud.tsx
export default function LogoCloud() {
  const logos = ['Acme', 'Umbrella', 'Globex', 'Initech', 'Soylent', 'Hooli'];
  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-6 items-center">
      {logos.map((l) => (
        <div key={l} className="text-center text-sm text-gray-500 border rounded-xl py-4">{l}</div>
      ))}
    </div>
  );
}


// app/layout.tsx
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site, jsonLdOrg } from '@/lib/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Premium Custom Mats` ,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: `${site.name} — Premium Custom Mats`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    images: [
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Topical Logo Mats' }
    ],
    locale: site.locale,
    type: 'website'
  },
  twitter: { card: 'summary_large_image', creator: '@yourhandle' },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <Header />
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          {children}
        </main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg()) }} />
      </body>
    </html>
  );
}


// app/page.tsx (Home)
import Link from 'next/link';
import FeatureCard from '@/components/FeatureCard';
import CTASection from '@/components/CTASection';
import Testimonial from '@/components/Testimonial';
import LogoCloud from '@/components/LogoCloud';

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl bg-grid p-10 md:p-16 shadow-soft">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white to-brand/5" />
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Enterprise‑grade <span className="text-brand">Custom Logo Mats</span>
          </h1>
          <p className="mt-6 text-lg text-gray-700 max-w-2xl">
            Impress at first step. We design and supply durable, on‑brand entrance and interior mats for retail, hospitality, offices and industrial sites.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className="inline-flex items-center rounded-xl bg-brand px-5 py-3 text-white font-semibold shadow-soft hover:bg-brand-dark">Explore Products</Link>
            <Link href="/contact" className="inline-flex items-center rounded-xl border border-gray-200 px-5 py-3 font-semibold hover:bg-gray-50">Get a Quote</Link>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="space-y-6">
        <p className="text-xs uppercase tracking-widest text-gray-500">Trusted by teams like</p>
        <LogoCloud />
      </section>

      {/* FEATURES */}
      <section>
        <h2 className="text-2xl font-semibold">Why choose Topical Logo Mats</h2>
        <p className="text-gray-600 max-w-2xl mt-2">Built for high traffic and brand accuracy. Short lead times, consistent quality.</p>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <FeatureCard title="Precision Branding" desc="Pantone‑matched colors and crisp lines for your logo across mat types." icon="🎯" />
          <FeatureCard title="Built for Traffic" desc="Heavy‑duty materials, slip‑resistant backing, and easy maintenance." icon="🛡️" />
          <FeatureCard title="Fast Turnaround" desc="Mock‑up within 24h, clear ETAs, and reliable delivery scheduling." icon="⚡" />
        </div>
      </section>

      {/* TESTIMONIAL */}
      <Testimonial />

      {/* CTA */}
      <CTASection />
    </div>
  );
}


// app/(site)/products/page.tsx
export const metadata = { title: 'Products' };
export default function ProductsPage() {
  const products = [
    { name: 'Entrance Logo Mats', desc: 'High‑definition print for foyers and storefronts; scraper and absorbent options.' },
    { name: 'Heavy‑Duty Industrial Mats', desc: 'Safety‑first, anti‑slip, solvent‑resistant; custom sizes for production floors.' },
    { name: 'Event & Trade Show Mats', desc: 'Lightweight roll‑ups with vibrant brand impact and easy transport.' },
    { name: 'Anti‑Fatigue Mats', desc: 'Ergonomic support for retail counters and workstations with logo branding.' },
  ];
  return (
    <div className="container-prose">
      <h1 className="text-3xl font-bold">Products</h1>
      <p>We provide a range of premium mat solutions tailored to your environment and brand needs.</p>
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        {products.map(p => (
          <div key={p.name} className="rounded-2xl border p-6 bg-white shadow-soft">
            <h3 className="text-xl font-semibold">{p.name}</h3>
            <p className="text-gray-600 mt-2">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}


// app/(site)/industries/page.tsx
export const metadata = { title: 'Industries' };
export default function IndustriesPage() {
  const sectors = [
    { h: 'Retail & Shopping Centres', p: 'Drive footfall safely while reinforcing brand from door to POS.' },
    { h: 'Hospitality & Restaurants', p: 'Grease‑resistant kitchen mats; elegant entrance branding for guests.' },
    { h: 'Corporate Offices', p: 'Reception, lift lobbies, and boardrooms with exact brand colors.' },
    { h: 'Healthcare & Education', p: 'Hygienic, durable solutions with cleaning guidance and schedules.' },
    { h: 'Warehousing & Industrial', p: 'Anti‑slip, solvent‑resistant mats for high‑traffic production areas.' },
  ];
  return (
    <div className="container-prose">
      <h1 className="text-3xl font-bold">Industries</h1>
      <p>Solutions tuned for real‑world environments with safety and compliance in mind.</p>
      <ul className="grid md:grid-cols-2 gap-6 mt-6">
        {sectors.map(s => (
          <li key={s.h} className="rounded-2xl border p-6 bg-white shadow-soft">
            <h3 className="text-lg font-semibold">{s.h}</h3>
            <p className="text-gray-600 mt-2">{s.p}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}


// app/(site)/gallery/page.tsx
export const metadata = { title: 'Gallery' };
export default function GalleryPage() {
  const imgs = Array.from({ length: 9 }).map((_, i) => `https://picsum.photos/seed/mat${i}/600/400`);
  return (
    <div className="container-prose">
      <h1 className="text-3xl font-bold">Gallery</h1>
      <p>Recent installations & mock‑ups. Replace with your own images in /public.</p>
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {imgs.map((src, i) => (
          <img key={i} src={src} alt="Logo mat sample" className="rounded-xl border" />
        ))}
      </div>
    </div>
  );
}


// app/(site)/about/page.tsx
export const metadata = { title: 'About' };
export default function AboutPage() {
  return (
    <div className="container-prose">
      <h1 className="text-3xl font-bold">About Topical Logo Mats</h1>
      <p>We are a Johannesburg‑based supplier of premium custom logo mats. Our focus is enterprise‑grade quality, reliable lead times, and precise brand reproduction.</p>
      <h2>Our Promise</h2>
      <ul className="list-disc ml-5 text-gray-700">
        <li>Brand‑accurate color matching and high‑definition print.</li>
        <li>Durable materials, safety‑tested for high traffic.</li>
        <li>Responsive service and clear, written timelines.</li>
      </ul>
    </div>
  );
}


// app/(site)/contact/page.tsx
export const metadata = { title: 'Contact' };
export default function ContactPage() {
  return (
    <div className="container-prose max-w-2xl">
      <h1 className="text-3xl font-bold">Get a Quote</h1>
      <p>Fill in the form and our team will reply with a free mock‑up and pricing estimate.</p>
      <form className="mt-6 grid gap-4" method="post" action="/api/contact">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input required name="name" className="mt-1 w-full rounded-xl border p-3" />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input type="email" required name="email" className="mt-1 w-full rounded-xl border p-3" />
        </div>
        <div>
          <label className="block text-sm font-medium">Company</label>
          <input name="company" className="mt-1 w-full rounded-xl border p-3" />
        </div>
        <div>
          <label className="block text-sm font-medium">Message</label>
          <textarea required name="message" rows={5} className="mt-1 w-full rounded-xl border p-3" placeholder="Tell us about mat size(s), quantity, placement, and logo availability." />
        </div>
        <button className="inline-flex items-center justify-center rounded-xl bg-brand px-5 py-3 text-white font-semibold hover:bg-brand-dark">Send</button>
        <p className="text-xs text-gray-500">We respect your privacy. Your details are only used to respond to your enquiry.</p>
      </form>
    </div>
  );
}


// app/api/contact/route.ts
export async function POST(request: Request) {
  const form = await request.formData();
  const payload = Object.fromEntries(form.entries());

  // TODO: integrate with an email service (e.g., Resend, SendGrid) or CRM.
  // For now, we simply return success. Vercel will handle the serverless runtime.
  console.log('Contact request:', payload); // visible in Vercel function logs

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}


// app/robots.txt/route.ts
export function GET() {
  const body = `User-agent: *\nAllow: /\nSitemap: ${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.topicallogomats.com'}/sitemap.xml`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}


// app/sitemap.ts
import type { MetadataRoute } from 'next';
import { site } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || site.url;
  const routes: MetadataRoute.Sitemap = ['', '/products', '/industries', '/gallery', '/about', '/contact']
    .map(path => ({ url: `${base}${path}`, lastModified: new Date().toISOString() }));
  return routes;
}


// __tests__/header.test.tsx
import { render, screen } from '@testing-library/react';
import Header from '@/components/Header';

test('Header renders navigation and CTA', () => {
  render(<Header />);
  expect(screen.getByText('Topical Logo Mats')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /get a quote/i })).toBeInTheDocument();
});


// __tests__/header-mobile.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import Header from '@/components/Header';

test('Mobile menu toggles when hamburger is clicked', () => {
  render(<Header />);
  const button = screen.getByRole('button', { name: /toggle menu/i });
  fireEvent.click(button);
  expect(screen.getByText(/get a quote/i)).toBeInTheDocument();
});


// __tests__/home.test.tsx
import { render, screen } from '@testing-library/react';
import HomePage from '@/app/page';

test('HomePage renders hero', () => {
  render(<HomePage />);
  expect(screen.getByText(/Enterprise‑grade/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /explore products/i })).toBeInTheDocument();
});


// __tests__/sitemap.test.ts
import sitemap from '@/app/sitemap';

test('sitemap returns canonical routes', () => {
  process.env.NEXT_PUBLIC_SITE_URL = 'https://example.com';
  const routes = sitemap();
  expect(Array.isArray(routes)).toBe(true);
  expect(routes[0].url).toBe('https://example.com');
});


// __tests__/contact-api.test.ts
import { POST } from '@/app/api/contact/route';

test('contact API echoes ok:true', async () => {
  const fd = new FormData();
  fd.set('name', 'Fortune');
  fd.set('email', 'fortune@example.com');
  // @ts-expect-error: Request init for testing
  const res = await POST(new Request('http://localhost/api/contact', { method: 'POST', body: fd }));
  const json = await res.json();
  expect(json.ok).toBe(true);
});


// public/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <defs>
    <linearGradient id="g" x1="0" x2="1">
      <stop offset="0%" stop-color="#14A389"/>
      <stop offset="100%" stop-color="#0E7C66"/>
    </linearGradient>
  </defs>
  <rect x="4" y="12" width="56" height="40" rx="8" fill="url(#g)" />
  <rect x="10" y="18" width="44" height="28" rx="6" fill="#fff" opacity=".15" />
  <text x="32" y="38" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#fff">TLM</text>
</svg>


// public/og-image.png
# Placeholder: create a 1200x630 PNG named og-image.png in /public for rich sharing previews.


// README.md
# Topical Logo Mats — Next.js on Vercel (TypeScript)

An enterprise‑grade, SEO‑friendly, responsive website for **Topical Logo Mats**, built with Next.js (App Router), **TypeScript**, Tailwind CSS, and basic tests. Ready for one‑click deploy to Vercel.

## Quick Start
```bash
# 1) install
npm i # or pnpm i / yarn

# 2) dev
npm run dev # http://localhost:3000

# 3) build
npm run build && npm start

# 4) test
npm test
```

## Fix for `SyntaxError: /index.tsx: Unexpected token (1:0)`
This error usually means a stray `index.tsx` or a TSX file is being read without a TS transformer.

**Checklist**
1. Ensure **TypeScript is installed** (this repo includes it) and `tsconfig.json` exists (included).
2. **Jest config** is now CJS (`jest.config.cjs`) so Jest doesn't need to compile TS to read its config.
3. Remove/rename any **root-level** `index.tsx` leftover from CRA or older Next pages router. The App Router entry is `app/page.tsx`.
4. If you previously added a custom Babel config, remove it — Next uses SWC.

## Environment
Set your canonical site URL so robots.txt & sitemap are correct:
```
NEXT_PUBLIC_SITE_URL=https://www.topicallogomats.com
```

## Deploy to Vercel
- Push to GitHub/GitLab/Bitbucket and import the repo in Vercel.
- Framework Preset: **Next.js** (auto‑detected)
- Build Command: `next build`
- Output: `.next`
- Env: add `NEXT_PUBLIC_SITE_URL`.

## SEO & A11y
- Metadata in `app/layout.tsx` (OG, Twitter, canonical) and JSON‑LD inlined.
- `app/robots.txt/route.ts` and `app/sitemap.ts` auto‑serve crawler‑friendly files.
- Semantic HTML with accessible labels and contrast.

## Customize
- Colors: `tailwind.config.js` (`brand` palette).
- Copy: edit pages in `app/(site)/*` and hero on `app/page.tsx`.
- Navigation: `components/Header.tsx`.
- Footer/legal: `components/Footer.tsx`.
- Logo: replace `/public/logo.svg` and `/public/og-image.png`.

## Tests Included
- **Unit/UI:** `__tests__/header.test.tsx`, `__tests__/home.test.tsx`, `__tests__/header-mobile.test.tsx`
- **Functional:** `__tests__/sitemap.test.ts` (sitemap output), `__tests__/contact-api.test.ts` (API route)

```ts
// Example: add a contact form UI test with user typing
// import userEvent from '@testing-library/user-event';
```

## Contact Form
`/api/contact` logs submissions. Integration points:
- Resend/SendGrid/SMTP to email sales.
- Optional CRM/webhook.

```ts
// example with Resend (pseudo)
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY!);
await resend.emails.send({ to: 'sales@topicallogomats.com', subject: 'New lead', html: '...' });
```
