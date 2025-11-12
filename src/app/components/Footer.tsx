import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { footerLinks } from '@/lib/data';
import { Logo } from './Logo';
import { GoldRateCard } from './GoldRateCard';

const socialIcons = [
  { icon: <Instagram size={20} />, href: '#', name: 'Instagram' },
  { icon: <Facebook size={20} />, href: '#', name: 'Facebook' },
  { icon: <Twitter size={20} />, href: '#', name: 'Twitter' },
  { icon: <Youtube size={20} />, href: '#', name: 'Youtube' },
];

export function Footer() {
  return (
    <footer className="w-full bg-bg-2 text-muted-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4 items-start lg:col-span-1">
            <Logo />
            <p className="text-sm">The world's most coveted treasure.</p>
            <div className="flex gap-2 mt-2">
              {socialIcons.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="p-2 rounded-full bg-border/50 hover:bg-border transition-colors text-foreground"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 col-span-1 lg:col-span-2">
            <FooterLinkColumn title="About Us" links={footerLinks.about} />
            <FooterLinkColumn title="Services" links={footerLinks.services} />
            <FooterLinkColumn title="Legal" links={footerLinks.legal} />
          </div>
          <div className="lg:justify-self-end">
            <GoldRateCard />
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border/50 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Dubai Gold District. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkColumn({ title, links }: { title: string; links: { text: string; href: string }[] }) {
  return (
    <div>
      <h3 className="font-semibold uppercase text-foreground mb-4">{title}</h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.text}>
            <Link href={link.href} className="hover:text-gold transition-colors">
              {link.text}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
