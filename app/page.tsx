import Navigation from '@/components/site/navigation';
import Hero, { FloatingCallButton } from '@/components/site/hero';
import Services from '@/components/site/services';
import About from '@/components/site/about';
import Projects from '@/components/site/projects';
import WhyChoose from '@/components/site/why-choose';
import Process from '@/components/site/process';
import Testimonials from '@/components/site/testimonials';
import FinalCTA from '@/components/site/final-cta';
import Footer from '@/components/site/footer';

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Services />
        <About />
        <Projects />
        <WhyChoose />
        <Process />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingCallButton />
    </>
  );
}
