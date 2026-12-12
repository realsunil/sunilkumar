import './globals.css';
import { profile, socials } from '@/data/portfolioData';

export const metadata = {
  metadataBase: new URL(profile.site),
  title: `${profile.name} — ${profile.title}`,
  description: 'Sunil Kumar: MCA student at JSS University Noida, full-stack developer, Discord bot developer and founder of Aurora Club.',
  openGraph: { type: 'website', url: profile.site, title: `${profile.name} — ${profile.title}`, description: 'Full-stack developer, Discord bot engineer and founder of Aurora Club. 20+ bots, 2,000+ members, 15+ projects.' },
  twitter: { card: 'summary' },
};
export const viewport = { themeColor: '#06141F', width: 'device-width', initialScale: 1 };

const ld = {
  '@context': 'https://schema.org', '@type': 'Person', name: profile.name, url: profile.site, jobTitle: 'Full-Stack Developer',
  email: `mailto:${profile.email}`, alumniOf: 'JSS University, Noida',
  sameAs: socials.filter(([n]) => ['GitHub', 'LinkedIn', 'Instagram', 'YouTube'].includes(n)).map(([, h]) => h),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
