import { useState } from 'react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Search, MapPin, Calendar, Clock } from 'lucide-react';

export function VisaFinder() {
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedVisaType, setSelectedVisaType] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('');

  const countries = [
    'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 
    'France', 'Japan', 'Singapore', 'Dubai (UAE)', 'Thailand', 'Malaysia', 'Italy'
  ];

  const visaTypes = [
    'Tourist Visa', 'Business Visa', 'Student Visa', 'Transit Visa', 'Work Visa'
  ];

  const durations = [
    '30 Days', '90 Days', '6 Months', '1 Year', '2 Years', '5 Years'
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Smart Visa Finder
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Find the perfect visa for your journey in seconds. Our intelligent system 
            matches your needs with the right visa type and processing timeline.
          </p>
        </div>

        {/* Ticket-Style Search Card */}
        <div className="max-w-5xl mx-auto">
          <div className="ticket-style rounded-2xl p-8 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
              {/* Destination */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-slate-700 font-medium">
                  <MapPin className="h-4 w-4 text-sky-500" />
                  <span>Destination</span>
                </label>
                <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                  <SelectTrigger className="h-12 border-2 border-slate-200 hover:border-sky-400 focus:border-sky-500 transition-colors">
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Visa Type */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-slate-700 font-medium">
                  <Calendar className="h-4 w-4 text-emerald-500" />
                  <span>Visa Type</span>
                </label>
                <Select value={selectedVisaType} onValueChange={setSelectedVisaType}>
                  <SelectTrigger className="h-12 border-2 border-slate-200 hover:border-emerald-400 focus:border-emerald-500 transition-colors">
                    <SelectValue placeholder="Select visa type" />
                  </SelectTrigger>
                  <SelectContent>
                    {visaTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Duration */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-slate-700 font-medium">
                  <Clock className="h-4 w-4 text-yellow-500" />
                  <span>Duration</span>
                </label>
                <Select value={selectedDuration} onValueChange={setSelectedDuration}>
                  <SelectTrigger className="h-12 border-2 border-slate-200 hover:border-yellow-400 focus:border-yellow-500 transition-colors">
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    {durations.map((duration) => (
                      <SelectItem key={duration} value={duration}>
                        {duration}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Search Button */}
              <div className="space-y-2">
                <label className="text-transparent">Search</label>
                <Button 
                  size="lg" 
                  className="w-full h-12 bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-600 hover:to-emerald-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Search className="h-5 w-5 mr-2" />
                  Find Visa
                </Button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-slate-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-sky-600">195+</div>
                <div className="text-sm text-slate-600">Countries Covered</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600">24-48hr</div>
                <div className="text-sm text-slate-600">Processing Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">50K+</div>
                <div className="text-sm text-slate-600">Happy Travelers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">99.2%</div>
                <div className="text-sm text-slate-600">Success Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Popular Searches */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">Popular searches:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {['USA Tourist Visa', 'UK Business Visa', 'Canada Student Visa', 'Dubai Transit Visa', 'Japan Tourist Visa'].map((search) => (
              <button
                key={search}
                className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm text-slate-700 hover:border-sky-400 hover:text-sky-600 transition-colors"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}