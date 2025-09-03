import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { VisaFinder } from './components/VisaFinder';
import { CountryCards } from './components/CountryCards';
import { WhyUs } from './components/WhyUs';
import { Testimonials } from './components/Testimonials';
import { CTABanner } from './components/CTABanner';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Smart Visa Finder */}
      <VisaFinder />
      
      {/* Popular Country Cards */}
      <CountryCards />
      
      {/* Why Choose Us */}
      <WhyUs />
      
      {/* Testimonials */}
      <Testimonials />
      
      {/* CTA Banner */}
      <CTABanner />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}