import ClientWrapper from './components/ClientWrapper';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { WhatsOnGrid } from './components/WhatsOnGrid';
import { ShopCards } from './components/ShopCards';
import { StatsStrip } from './components/StatsStrip';
import { NewsletterForm } from './components/NewsletterForm';
import { InstagramGrid } from './components/InstagramGrid';
import { Footer } from './components/Footer';
import { AnimatedDiv } from './components/AnimatedDiv';

export default function Home() {
  return (
    <ClientWrapper>
      <div className="relative z-10">
        <Header />
        <main className="flex flex-col items-center overflow-x-hidden">
          <AnimatedDiv custom={0} className="w-full">
            <HeroCarousel />
          </AnimatedDiv>

          <AnimatedDiv custom={1} className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <WhatsOnGrid />
          </AnimatedDiv>

          <AnimatedDiv custom={2} className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
            <ShopCards />
          </AnimatedDiv>

          <AnimatedDiv custom={3} className="w-full bg-black/20">
            <StatsStrip />
          </AnimatedDiv>

          <AnimatedDiv custom={4} className="w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <NewsletterForm />
          </AnimatedDiv>
          
          <AnimatedDiv custom={5} className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
            <InstagramGrid />
          </AnimatedDiv>

          <Footer />
        </main>
      </div>
    </ClientWrapper>
  );
}
