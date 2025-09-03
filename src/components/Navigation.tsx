import { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X, Globe, Phone, Mail } from 'lucide-react';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Globe className="h-8 w-8 text-sky-400" />
            <span className="text-white font-bold text-xl">Indians Travel Visa</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-white/90 hover:text-white transition-colors">Home</a>
            <a href="#visas" className="text-white/90 hover:text-white transition-colors">Visas</a>
            <a href="#services" className="text-white/90 hover:text-white transition-colors">Services</a>
            <a href="#about" className="text-white/90 hover:text-white transition-colors">About</a>
            <a href="#contact" className="text-white/90 hover:text-white transition-colors">Contact</a>
          </div>

          {/* Contact Info & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-white/80">
              <Phone className="h-4 w-4" />
              <span className="text-sm">+91 9876543210</span>
            </div>
            <Button className="bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-600 hover:to-emerald-600 text-white border-0">
              Apply Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:bg-white/10"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-white/10">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-white/90 hover:text-white transition-colors">Home</a>
              <a href="#visas" className="block px-3 py-2 text-white/90 hover:text-white transition-colors">Visas</a>
              <a href="#services" className="block px-3 py-2 text-white/90 hover:text-white transition-colors">Services</a>
              <a href="#about" className="block px-3 py-2 text-white/90 hover:text-white transition-colors">About</a>
              <a href="#contact" className="block px-3 py-2 text-white/90 hover:text-white transition-colors">Contact</a>
              <div className="px-3 py-2 border-t border-white/10 mt-4">
                <div className="flex items-center space-x-1 text-white/80 mb-3">
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">+91 9876543210</span>
                </div>
                <Button className="w-full bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-600 hover:to-emerald-600 text-white border-0">
                  Apply Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}