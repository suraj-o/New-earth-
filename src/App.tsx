import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { TrustedCommunities } from '@/components/sections/TrustedCommunities';
import { About } from '@/components/sections/About';
import { TwoPaths } from '@/components/sections/TwoPaths';
import { Testimonial } from '@/components/sections/Testimonial';
import { FeaturedCommunities } from '@/components/sections/FeaturedCommunities';
import { Values } from '@/components/sections/Values';
import { Invitation } from '@/components/sections/Invitation';
import { Footer } from '@/components/sections/Footer';
import { SectionRule } from '@/components/ui/SectionRule';
import './App.css';

export default function App() {
  return (
    <div id="app-root" className="relative min-h-svh bg-[#F7F4EE] text-[#1C1C1A] antialiased">
      <Navbar />
      <Hero />
      <main>
        <SectionRule />
        <TrustedCommunities />
        
        <SectionRule />
        <About />
        
        <SectionRule />
        <TwoPaths />
        
        <Testimonial />
        
        <SectionRule />
        <FeaturedCommunities />
        
        <SectionRule />
        <Values />
        
        <SectionRule />
        <Invitation />
      </main>
      <Footer />
    </div>
  );
}
