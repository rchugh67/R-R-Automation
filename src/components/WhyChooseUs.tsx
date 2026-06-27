import { Clock, Shield, Award, Users, ThumbsUp, Zap } from 'lucide-react';

const reasons = [
  {
    icon: Clock,
    title: '24-Hour Response',
    description: 'Quick response to all service requests. Emergency services available.',
  },
  {
    icon: Shield,
    title: 'Service Warranty',
    description: 'All repairs come with warranty. Peace of mind guaranteed.',
  },
  {
    icon: Award,
    title: 'Certified Technicians',
    description: 'Factory-trained experts with 15+ years of experience.',
  },
  {
    icon: Users,
    title: '500+ Happy Clients',
    description: 'Trusted by printing businesses across India.',
  },
  {
    icon: ThumbsUp,
    title: 'Quality Guaranteed',
    description: 'We use genuine spare parts and follow manufacturer standards.',
  },
  {
    icon: Zap,
    title: 'Fast Turnaround',
    description: 'Minimize downtime with our efficient repair process.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-6">
              Your Trusted Partner for Printing Press Services
            </h2>
            <p className="text-slate-600 mb-8">
              With over 15 years of experience in the printing industry, we understand the critical 
              importance of keeping your machines running. Our team of certified technicians provides 
              fast, reliable, and cost-effective solutions.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <reason.icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{reason.title}</h3>
                    <p className="text-slate-600 text-sm">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="bg-slate-900 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Our Service Process</h3>
              <div className="space-y-6">
                {[
                  { step: '01', title: 'Contact Us', desc: 'Call or WhatsApp with your requirement' },
                  { step: '02', title: 'Diagnosis', desc: 'Our technician visits and diagnoses the issue' },
                  { step: '03', title: 'Quote', desc: 'Transparent pricing with no hidden costs' },
                  { step: '04', title: 'Repair', desc: 'Expert repair with genuine parts' },
                  { step: '05', title: 'Warranty', desc: 'Service warranty for peace of mind' },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center font-bold text-slate-900 flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-bold">{item.title}</h4>
                      <p className="text-slate-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-amber-500 rounded-xl -z-10"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-amber-200 rounded-xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}