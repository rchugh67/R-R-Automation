import { Package, Truck, Shield, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Link } from "react-router-dom";

const products = [
  {
    name: 'Heidelberg Cylinder',
    category: 'Heidelberg Parts',
    price: 'Request Price',
    image: 'HC',
  },
  {
    name: 'Offset Roller Set',
    category: 'Rollers',
    price: 'Request Price',
    image: 'OR',
  },
  {
    name: 'Feeder Gripper',
    category: 'Feeder Parts',
    price: 'Request Price',
    image: 'FG',
  },
  {
    name: 'Electrical Panel',
    category: 'Electrical',
    price: 'Request Price',
    image: 'EP',
  },
];

export function SparePartsPreview() {
  return (
    <section id="parts" className="py-20 bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Spare Parts</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4">
            Quality Spare Parts for All Machines
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Genuine and high-quality spare parts with nationwide delivery. 
            Enquire on WhatsApp for pricing and availability.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {products.map((product, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                {/* Product Image */}
                <div className="aspect-square bg-slate-200 flex items-center justify-center relative overflow-hidden">
                  <div className="w-20 h-20 bg-slate-300 rounded-lg flex items-center justify-center">
                    <Package className="w-10 h-10 text-slate-500" />
                  </div>
                  <div className="absolute top-2 right-2 bg-amber-500 text-white text-xs px-2 py-1 rounded">
                    {product.category}
                  </div>
                </div>
                {/* Product Info */}
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 mb-1">{product.name}</h3>
                  <p className="text-amber-600 font-semibold mb-3">{product.price}</p>
                  <a 
                    href={`https://wa.me/919876543210?text=Hi,%20I%20want%20to%20enquire%20about%20${encodeURIComponent(product.name)}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-500 hover:text-white">
                      Enquire on WhatsApp
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Truck, title: 'Nationwide Delivery', desc: 'Fast shipping across India' },
            { icon: Shield, title: 'Quality Assured', desc: 'Genuine and tested parts' },
            { icon: Package, title: 'Bulk Orders', desc: 'Special pricing for bulk' },
          ].map((feature, index) => (
            <div key={index} className="flex items-center gap-4 bg-white rounded-xl p-4">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <feature.icon className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">{feature.title}</h4>
                <p className="text-slate-600 text-sm">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center">
          <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white" asChild>
            <Link to="/spare-parts">
              View All Spare Parts
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}