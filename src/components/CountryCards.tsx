import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ArrowRight, Clock, DollarSign } from 'lucide-react';

export function CountryCards() {
  const countries = [
    {
      name: 'United States',
      flag: '🇺🇸',
      visaTypes: ['B1/B2 Tourist', 'F1 Student', 'H1B Work'],
      processingTime: '3-5 days',
      startingPrice: '₹12,000',
      popularity: 'Most Popular',
      gradient: 'from-blue-500 to-red-500'
    },
    {
      name: 'United Kingdom',
      flag: '🇬🇧',
      visaTypes: ['Standard Visitor', 'Student', 'Work'],
      processingTime: '2-3 weeks',
      startingPrice: '₹8,500',
      popularity: 'Popular',
      gradient: 'from-blue-600 to-red-600'
    },
    {
      name: 'Canada',
      flag: '🇨🇦',
      visaTypes: ['Visitor', 'Study Permit', 'Work Permit'],
      processingTime: '1-2 weeks',
      startingPrice: '₹7,200',
      popularity: 'Popular',
      gradient: 'from-red-500 to-red-600'
    },
    {
      name: 'Australia',
      flag: '🇦🇺',
      visaTypes: ['Tourist', 'Student', 'Working Holiday'],
      processingTime: '5-7 days',
      startingPrice: '₹9,800',
      popularity: 'Trending',
      gradient: 'from-blue-500 to-green-500'
    },
    {
      name: 'Germany',
      flag: '🇩🇪',
      visaTypes: ['Schengen Tourist', 'Student', 'Work'],
      processingTime: '10-15 days',
      startingPrice: '₹6,500',
      popularity: 'Popular',
      gradient: 'from-black to-red-600'
    },
    {
      name: 'Japan',
      flag: '🇯🇵',
      visaTypes: ['Tourist', 'Business', 'Student'],
      processingTime: '4-6 days',
      startingPrice: '₹5,800',
      popularity: 'Trending',
      gradient: 'from-red-500 to-white'
    },
    {
      name: 'Singapore',
      flag: '🇸🇬',
      visaTypes: ['Tourist', 'Business', 'Transit'],
      processingTime: '2-3 days',
      startingPrice: '₹4,200',
      popularity: 'Fast Track',
      gradient: 'from-red-500 to-white'
    },
    {
      name: 'Dubai (UAE)',
      flag: '🇦🇪',
      visaTypes: ['Tourist', 'Business', 'Transit'],
      processingTime: '24-48 hours',
      startingPrice: '₹3,500',
      popularity: 'Express',
      gradient: 'from-green-500 to-red-500'
    }
  ];

  const getPopularityColor = (popularity: string) => {
    switch (popularity) {
      case 'Most Popular':
        return 'bg-gradient-to-r from-yellow-400 to-orange-500';
      case 'Popular':
        return 'bg-gradient-to-r from-blue-400 to-blue-600';
      case 'Trending':
        return 'bg-gradient-to-r from-emerald-400 to-emerald-600';
      case 'Fast Track':
        return 'bg-gradient-to-r from-purple-400 to-purple-600';
      case 'Express':
        return 'bg-gradient-to-r from-red-400 to-red-600';
      default:
        return 'bg-gradient-to-r from-slate-400 to-slate-600';
    }
  };

  return (
    <section id="visas" className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Popular Visa Destinations
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Explore our most sought-after destinations with streamlined processing 
            and competitive pricing. Your dream destination is just a click away.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {countries.map((country, index) => (
            <Card 
              key={country.name} 
              className="glass-dark border-white/10 hover:border-white/20 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer group"
            >
              <CardContent className="p-6">
                {/* Country Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{country.flag}</span>
                    <div>
                      <h3 className="font-bold text-white">{country.name}</h3>
                      <div className={`inline-block px-2 py-1 rounded-full text-xs text-white ${getPopularityColor(country.popularity)}`}>
                        {country.popularity}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visa Types */}
                <div className="mb-4">
                  <p className="text-slate-400 text-sm mb-2">Available Visas:</p>
                  <div className="space-y-1">
                    {country.visaTypes.map((type) => (
                      <div key={type} className="text-sm text-slate-300 bg-slate-800/50 px-2 py-1 rounded">
                        {type}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Processing Info */}
                <div className="flex items-center justify-between mb-4 text-sm">
                  <div className="flex items-center space-x-1 text-slate-400">
                    <Clock className="h-4 w-4" />
                    <span>{country.processingTime}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-emerald-400">
                    <DollarSign className="h-4 w-4" />
                    <span>{country.startingPrice}</span>
                  </div>
                </div>

                {/* Apply Button */}
                <Button className="w-full bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-600 hover:to-emerald-600 text-white border-0 group-hover:shadow-lg transition-all duration-300">
                  Apply Now
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button 
            size="lg"
            variant="outline" 
            className="glass border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg"
          >
            View All Destinations
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}