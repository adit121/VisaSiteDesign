import { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai, India',
      destination: 'United States',
      rating: 5,
      text: 'Absolutely incredible service! Got my US tourist visa approved in just 3 days. The team was professional, responsive, and made the entire process stress-free. Highly recommended!',
      avatar: '👩‍💼'
    },
    {
      name: 'Rajesh Kumar',
      location: 'Delhi, India',
      destination: 'Canada',
      rating: 5,
      text: 'I was worried about my Canada student visa application, but Indians Travel Visa made it so easy. Their expert guidance and document review service was outstanding. Worth every penny!',
      avatar: '👨‍🎓'
    },
    {
      name: 'Anita Patel',
      location: 'Bangalore, India',
      destination: 'United Kingdom',
      rating: 5,
      text: 'Professional, fast, and reliable! Applied for my UK business visa and received approval in 10 days. The 24/7 support team answered all my questions promptly. Excellent experience!',
      avatar: '👩‍💻'
    },
    {
      name: 'Vikram Singh',
      location: 'Pune, India',
      destination: 'Australia',
      rating: 5,
      text: 'Best visa service I have ever used! The team helped me get my Australian tourist visa approved quickly. Clear communication, transparent pricing, and excellent results.',
      avatar: '👨‍✈️'
    },
    {
      name: 'Meera Gupta',
      location: 'Chennai, India',
      destination: 'Germany',
      rating: 5,
      text: 'Got my Schengen visa for Germany in just 12 days! The process was smooth, and the team provided excellent guidance throughout. Will definitely use their services again.',
      avatar: '👩‍🔬'
    },
    {
      name: 'Arjun Reddy',
      location: 'Hyderabad, India',
      destination: 'Singapore',
      rating: 5,
      text: 'Lightning fast processing for my Singapore business visa! Applied on Monday, got approval by Wednesday. The premium service is totally worth it for urgent travel needs.',
      avatar: '👨‍💼'
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-advance testimonials
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  const renderStars = (rating: number) => {
    return Array(rating).fill(0).map((_, i) => (
      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
    ));
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-100 via-blue-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            What Our Customers Say
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Don't just take our word for it. Read what thousands of satisfied customers 
            have to say about their visa experience with us.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Show 3 testimonials at once on desktop, 1 on mobile */}
            {[0, 1, 2].map((offset) => {
              const index = (currentIndex + offset) % testimonials.length;
              const testimonial = testimonials[index];
              
              return (
                <Card 
                  key={`${index}-${offset}`}
                  className={`bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 ${
                    offset === 1 ? 'transform scale-105 md:scale-110' : ''
                  } ${offset !== 1 ? 'hidden md:block' : ''}`}
                >
                  <CardContent className="p-8">
                    {/* Quote Icon */}
                    <div className="flex justify-center mb-6">
                      <div className="bg-gradient-to-r from-sky-500 to-emerald-500 rounded-full p-3">
                        <Quote className="h-6 w-6 text-white" />
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex justify-center space-x-1 mb-4">
                      {renderStars(testimonial.rating)}
                    </div>

                    {/* Testimonial Text */}
                    <p className="text-slate-700 text-center mb-6 leading-relaxed italic">
                      "{testimonial.text}"
                    </p>

                    {/* Customer Info */}
                    <div className="text-center">
                      <div className="text-2xl mb-2">{testimonial.avatar}</div>
                      <h4 className="font-bold text-slate-900 mb-1">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-slate-600 mb-1">
                        {testimonial.location}
                      </p>
                      <div className="inline-block px-3 py-1 bg-gradient-to-r from-sky-100 to-emerald-100 rounded-full">
                        <span className="text-xs text-slate-700">
                          Visa for {testimonial.destination}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center space-x-4 mt-12">
            <Button
              variant="outline"
              size="sm"
              onClick={prevTestimonial}
              className="border-slate-300 hover:bg-slate-100 p-2 rounded-full"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-gradient-to-r from-sky-500 to-emerald-500' 
                      : 'bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={nextTestimonial}
              className="border-slate-300 hover:bg-slate-100 p-2 rounded-full"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-sky-600 mb-2">4.9/5</div>
              <div className="text-sm text-slate-600">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">50K+</div>
              <div className="text-sm text-slate-600">Reviews</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">99.2%</div>
              <div className="text-sm text-slate-600">Satisfaction Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-sm text-slate-600">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}