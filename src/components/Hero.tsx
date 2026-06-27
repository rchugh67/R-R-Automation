import { Button } from "./ui/button";
import { Phone, MessageCircle, Star, Clock, Shield, Users } from "lucide-react";
import { BUSINESS_INFO } from "../data/constants";

export function Hero() {
  const stats = [
    { icon: Clock, value: "20+", label: "Years Experience" },
    { icon: Shield, value: "5000+", label: "Machines Repaired" },
    { icon: Users, value: "2000+", label: "Happy Clients" },
    { icon: Star, value: "4.9", label: "Rating" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen bg-slate-900 pt-32 pb-20 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_white_1px,_transparent_0)] bg-[length:40px_40px]" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 rounded-full px-4 py-2 mb-6">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-amber-400 text-sm font-medium">
                Trusted by 2000+ Printers Across India
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              #1 Printing Press{" "}
              <span className="text-amber-400">Repair</span> &{" "}
              <span className="text-amber-400">Spare Parts</span> in India
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-xl mx-auto lg:mx-0">
              <span className="text-amber-400 font-semibold">Heidelberg</span> •{" "}
              <span className="text-amber-400 font-semibold">Komori</span> •{" "}
              <span className="text-amber-400 font-semibold">Roland</span> •{" "}
              <span className="text-amber-400 font-semibold">Mitsubishi</span>
              <br />
              Expert offset printing machine repair, installation & genuine spare
              parts. 24/7 emergency service across Delhi NCR & all India.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <Button size="xl" variant="primary" asChild>
                <a href={`tel:${BUSINESS_INFO.phone}`}>
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </a>
              </Button>
              <Button size="xl" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-slate-900" asChild>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace(
                    /\s|\+/g,
                    ""
                  )}?text=${encodeURIComponent(
                    "Hi, I need help with printing press services."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp Now
                </a>
              </Button>
            </div>

            {/* Trust Signals */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Available 24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-400" />
                <span>Genuine Parts</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Same Day Service</span>
              </div>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="hidden lg:block relative">
            <div className="relative bg-slate-800 rounded-2xl overflow-hidden border border-slate-700">
              {/* Machine Image Placeholder */}
              <div className="aspect-[4/3] bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 bg-slate-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-4xl font-bold text-amber-500">⚙️</span>
                  </div>
                  <p className="text-slate-400 text-sm">
                    Printing Machine Image
                  </p>
                </div>
              </div>
              {/* Overlay Card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🔧</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold">
                      Expert Technicians
                    </p>
                    <p className="text-slate-300 text-sm">
                      Certified & Experienced
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 text-center hover:border-amber-500/50 transition-colors"
            >
              <stat.icon className="w-8 h-8 text-amber-400 mx-auto mb-3" />
              <p className="text-3xl font-bold text-white mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}