import { Globe, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Button } from './ui/button';

export function Footer() {
  const visaServices = [
    'Tourist Visa', 'Business Visa', 'Student Visa', 'Work Visa', 'Transit Visa', 'Medical Visa'
  ];

  const popularDestinations = [
    'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France'
  ];

  const quickLinks = [
    'About Us', 'Visa Requirements', 'Processing Times', 'Pricing', 'FAQ', 'Blog'
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <Globe className="h-8 w-8 text-sky-400" />
              <span className="font-bold text-xl">Indians Travel Visa</span>
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Your trusted partner for seamless visa processing. We make global travel accessible 
              with our expert guidance and premium service quality.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-slate-300">
                <Phone className="h-4 w-4 text-sky-400" />
                <span>+91 9876543210</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <Mail className="h-4 w-4 text-emerald-400" />
                <span>support@indianstravelvisa.com</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <MapPin className="h-4 w-4 text-yellow-400" />
                <span>Mumbai, Delhi, Bangalore</span>
              </div>
            </div>
          </div>

          {/* Visa Services */}
          <div>
            <h3 className="font-bold text-lg mb-6">Visa Services</h3>
            <div className="space-y-3">
              {visaServices.map((service) => (
                <a 
                  key={service}
                  href="#" 
                  className="block text-slate-300 hover:text-white transition-colors"
                >
                  {service}
                </a>
              ))}
            </div>
          </div>

          {/* Popular Destinations */}
          <div>
            <h3 className="font-bold text-lg mb-6">Popular Destinations</h3>
            <div className="space-y-3">
              {popularDestinations.map((destination) => (
                <a 
                  key={destination}
                  href="#" 
                  className="block text-slate-300 hover:text-white transition-colors"
                >
                  {destination}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">Quick Links</h3>
            <div className="space-y-3 mb-6">
              {quickLinks.map((link) => (
                <a 
                  key={link}
                  href="#" 
                  className="block text-slate-300 hover:text-white transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Newsletter Signup */}
            <div className="bg-slate-800/50 rounded-lg p-4">
              <h4 className="font-bold mb-3">Stay Updated</h4>
              <p className="text-sm text-slate-300 mb-3">
                Get visa updates and travel tips
              </p>
              <Button className="w-full bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-600 hover:to-emerald-600 text-white border-0">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media & Trust Badges */}
      <div className="border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Social Media */}
            <div className="flex items-center space-x-4">
              <span className="text-slate-400 text-sm">Follow us:</span>
              <div className="flex space-x-3">
                <Button variant="ghost" size="sm" className="p-2 hover:bg-slate-700">
                  <Facebook className="h-4 w-4 text-sky-400" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2 hover:bg-slate-700">
                  <Twitter className="h-4 w-4 text-sky-400" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2 hover:bg-slate-700">
                  <Instagram className="h-4 w-4 text-sky-400" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2 hover:bg-slate-700">
                  <Linkedin className="h-4 w-4 text-sky-400" />
                </Button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center space-x-6 text-slate-400 text-sm">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>SSL Secured</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span>IATA Approved</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span>ISO Certified</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-700 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <p className="text-slate-400 text-sm">
              © 2024 Indians Travel Visa. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-slate-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}