import { Button } from './ui/button';
import { ArrowRight, Plane, Clock, Shield } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function CTABanner() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1635073630004-97c3587ebcbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtb2Rlcm4lMjBhaXJwb3J0JTIwdGVybWluYWwlMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzU2NzE0MDEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Modern airport terminal"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-800/80 to-slate-900/90"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 z-10">
        <div className="absolute top-16 left-10 animate-float">
          <div className="glass rounded-full p-2">
            <Plane className="h-5 w-5 text-sky-400" />
          </div>
        </div>
        <div className="absolute top-24 right-16 animate-float-delay">
          <div className="glass rounded-full p-2">
            <Shield className="h-5 w-5 text-emerald-400" />
          </div>
        </div>
        <div className="absolute bottom-16 left-20 animate-float-slow">
          <div className="glass rounded-full p-2">
            <Clock className="h-5 w-5 text-yellow-400" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 glass rounded-full px-4 py-2 mb-8">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white/90 text-sm">Limited Time: 20% Off Express Processing</span>
          </div>

          {/* Main Headline */}
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Start Your
            <span className="block bg-gradient-to-r from-sky-400 via-emerald-400 to-yellow-400 bg-clip-text text-transparent">
              Visa Journey?
            </span>
          </h2>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed">
            Join thousands of satisfied travelers who trusted us with their visa applications. 
            Your next adventure is just one click away.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-600 hover:to-emerald-600 text-white border-0 px-12 py-6 text-xl rounded-full shadow-2xl hover:shadow-sky-500/25 transition-all duration-300 transform hover:scale-105"
            >
              Start Your Application Today
              <ArrowRight className="ml-3 h-6 w-6" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="glass border-white/30 text-white hover:bg-white/10 px-12 py-6 text-xl rounded-full"
            >
              Get Free Consultation
            </Button>
          </div>

          {/* Quick Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="glass rounded-2xl p-6 text-center">
              <Clock className="h-8 w-8 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-white font-bold mb-2">24-48 Hour Processing</h3>
              <p className="text-white/70 text-sm">Express service available for urgent travel</p>
            </div>
            <div className="glass rounded-2xl p-6 text-center">
              <Shield className="h-8 w-8 text-emerald-400 mx-auto mb-4" />
              <h3 className="text-white font-bold mb-2">100% Secure Platform</h3>
              <p className="text-white/70 text-sm">Bank-grade security for your data</p>
            </div>
            <div className="glass rounded-2xl p-6 text-center">
              <ArrowRight className="h-8 w-8 text-sky-400 mx-auto mb-4" />
              <h3 className="text-white font-bold mb-2">99.2% Success Rate</h3>
              <p className="text-white/70 text-sm">Industry-leading approval rates</p>
            </div>
          </div>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-delay {
          animation: float 3s ease-in-out infinite 1s;
        }
        .animate-float-slow {
          animation: float 4s ease-in-out infinite 2s;
        }
      `}</style>
    </section>
  );
}