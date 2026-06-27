import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'Owner, Kumar Printers',
    location: 'Delhi',
    rating: 5,
    text: 'Excellent service! They repaired our Heidelberg machine within 24 hours. Very professional and knowledgeable technicians. Highly recommended!',
    avatar: 'RK',
  },
  {
    name: 'Priya Sharma',
    role: 'Manager, Sharma Publications',
    location: 'Mumbai',
    rating: 5,
    text: 'We have been using R&R Automation for all our printing machine needs. Their spare parts quality is excellent and delivery is always on time.',
    avatar: 'PS',
  },
  {
    name: 'Mohammed Ali',
    role: 'Owner, Ali Print House',
    location: 'Hyderabad',
    rating: 5,
    text: 'Best offset machine repair service in India. They installed our new machine perfectly and trained our staff. Great after-sales support!',
    avatar: 'MA',
  },
  {
    name: 'Sunita Patel',
    role: 'Director, Patel Graphics',
    location: 'Ahmedabad',
    rating: 5,
    text: 'Quick response, fair pricing, and excellent work. They saved us from major downtime during our peak season. Thank you R&R team!',
    avatar: 'SP',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what printing businesses across India 
            have to say about our services.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative overflow-hidden border-slate-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Quote className="absolute top-4 right-4 w-10 h-10 text-amber-100" />
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="w-14 h-14">
                    <AvatarFallback className="bg-amber-500 text-white font-bold">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                    <p className="text-slate-500 text-sm">{testimonial.role}</p>
                    <p className="text-slate-400 text-xs">{testimonial.location}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600">{testimonial.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: '500+', label: 'Machines Serviced' },
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '15+', label: 'Years Experience' },
            { value: '24/7', label: 'Support Available' },
          ].map((stat, index) => (
            <div key={index} className="bg-slate-50 rounded-xl p-6">
              <div className="text-3xl font-bold text-amber-600">{stat.value}</div>
              <div className="text-slate-600 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}