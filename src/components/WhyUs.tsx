import { Card, CardContent } from './ui/card';
import { Zap, Shield, Headphones, Award, Clock, CheckCircle, Users, Globe } from 'lucide-react';

export function WhyUs() {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast Processing',
      description: 'Get your visa approved in as little as 24-48 hours with our express processing service.',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10'
    },
    {
      icon: Shield,
      title: '100% Secure Platform',
      description: 'Bank-grade security with SSL encryption ensures your personal data is always protected.',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10'
    },
    {
      icon: Headphones,
      title: '24/7 Expert Support',
      description: 'Our visa specialists are available round the clock to assist you at every step.',
      color: 'text-sky-500',
      bgColor: 'bg-sky-500/10'
    },
    {
      icon: Award,
      title: '99.2% Success Rate',
      description: 'Industry-leading approval rates backed by our experienced team and proven processes.',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10'
    }
  ];

  const stats = [
    {
      icon: Users,
      number: '50,000+',
      label: 'Happy Customers',
      color: 'text-sky-500'
    },
    {
      icon: Globe,
      number: '195+',
      label: 'Countries Covered',
      color: 'text-emerald-500'
    },
    {
      icon: CheckCircle,
      number: '99.2%',
      label: 'Success Rate',
      color: 'text-yellow-500'
    },
    {
      icon: Clock,
      number: '24-48hr',
      label: 'Average Processing',
      color: 'text-purple-500'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Why Choose Indians Travel Visa?
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Experience the difference with our premium visa services. We combine cutting-edge technology 
            with personalized service to make your visa journey seamless and stress-free.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={feature.title} className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-8 text-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${feature.bgColor} mb-6`}>
                    <IconComponent className={`h-8 w-8 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Statistics */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-12 shadow-2xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Trusted by Thousands Worldwide
            </h3>
            <p className="text-slate-300 text-lg">
              Our numbers speak for themselves
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="flex justify-center mb-4">
                    <IconComponent className={`h-8 w-8 ${stat.color}`} />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {stat.number}
                  </div>
                  <div className="text-slate-400">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 text-center">
          <p className="text-slate-600 mb-8">Trusted and verified by:</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="flex items-center space-x-2 text-slate-500">
              <Shield className="h-6 w-6" />
              <span className="font-medium">SSL Secured</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-500">
              <CheckCircle className="h-6 w-6" />
              <span className="font-medium">ISO Certified</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-500">
              <Award className="h-6 w-6" />
              <span className="font-medium">IATA Approved</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-500">
              <Globe className="h-6 w-6" />
              <span className="font-medium">Globally Recognized</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}