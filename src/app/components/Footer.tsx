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
    <footer className="w-full bg-bg-2 text-muted-foreground border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-8">
          <div className="flex flex-col gap-4 items-start">
            <Logo />
            <p className="text-sm max-w-sm">
            The Gold District is more than a marketplace—it’s a historical gem that has many facets. Located in the heart of Old Dubai, it’s a thriving community where traders, artisans, tenants and visitors connect to celebrate craftsmanship that is centuries-old.
            </p>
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
          <FooterLinkColumn title="Discover" links={footerLinks.discover} />
          <FooterLinkColumn title="Help & Support" links={footerLinks.support} />
          <FooterLinkColumn title="Legal & Privacy" links={footerLinks.legal} />
        </div>
        <div className="mt-12 pt-8 border-t border-border/50 flex justify-center items-center text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Dubai Gold District. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkColumn({ title, links }: { title: string; links: { text: string; href: string }[] }) {
  return (
    <div>
      <h3 className="font-semibold uppercase text-gold mb-4">{title}</h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.text}>
            <Link href={link.href} className="relative text-foreground/80 hover:text-foreground transition-colors group">
              {link.text}
              <span className="absolute bottom-0 left-0 w-full h-px bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
