import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import {
  Settings,
  Wrench,
  Truck,
  Package,
  ArrowRight,
  DollarSign,
  Calendar,
} from "lucide-react";
import { services } from "../data/services";
import { BUSINESS_INFO } from "../data/constants";

const iconMap: { [key: string]: React.ElementType } = {
  settings: Settings,
  wrench: Wrench,
  truck: Truck,
  package: Package,
  currency: DollarSign,
  calendar: Calendar,
};

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-amber-100 text-amber-700 text-sm font-semibold px-4 py-1 rounded-full mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Heidelberg, Komori & Roland Printing Press Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Complete offset printing machine repair, installation, spare parts supply,
            and preventive maintenance AMC for all commercial and packaging presses in India.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon] || Settings;
            return (
              <Card
                key={service.id}
                className="group hover:shadow-xl hover:border-amber-300 transition-all duration-300 overflow-hidden"
              >
                <CardContent className="p-6">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-amber-500 transition-colors">
                    <IconComponent className="w-7 h-7 text-amber-600 group-hover:text-white transition-colors" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                    {service.shortDescription}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 text-sm text-slate-600"
                      >
                        <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    variant="ghost"
                    className="w-full justify-between group-hover:bg-amber-50"
                    asChild
                  >
                    <a
                      href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace(
                        /\s|\+/g,
                        ""
                      )}?text=${encodeURIComponent(
                        `Hi, I need ${service.title} service.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-12 bg-slate-900 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Need Emergency Repair?
          </h3>
          <p className="text-slate-300 mb-6">
            Our technicians are available 24/7 for urgent repairs. Call now for
            immediate assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="primary" asChild>
              <a href={`tel:${BUSINESS_INFO.phone}`}>
                <span className="text-lg">📞 {BUSINESS_INFO.phone}</span>
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white hover:text-slate-900"
              asChild
            >
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace(
                  /\s|\+/g,
                  ""
                )}?text=${encodeURIComponent("URGENT: My printing machine has broken down. Need immediate assistance!")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Emergency
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}