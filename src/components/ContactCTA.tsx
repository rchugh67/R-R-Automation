import { Phone, MessageCircle, MapPin, Clock, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { useState } from 'react';
import { BUSINESS_INFO } from "../data/constants";

export function ContactCTA() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailSubject = `New service enquiry: ${formData.service}`;
    const emailBody =
      `Name: ${formData.name}\n` +
      `Phone: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Service: ${formData.service}\n\n` +
      `Message:\n${formData.message || "N/A"}`;

    window.location.href = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(emailBody)}`;

    setStatusMessage("Your email app has been opened with the enquiry details.");
  };

  return (
    <section id="contact" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Get a Free Quote</h3>
              <p className="text-slate-600 mb-6">Fill the form and we'll contact you within 30 minutes.</p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Your Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="service">Service Required</Label>
                  <select
                    id="service"
                    className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="Heidelberg Repair">Heidelberg Machine Repair</option>
                    <option value="Offset Repair">Offset Machine Repair</option>
                    <option value="Installation">Machine Installation</option>
                    <option value="Spare Parts">Spare Parts Enquiry</option>
                    <option value="Buy/Sell">Buy/Sell Machine</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="message">Message (Optional)</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your requirement..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button type="submit" className="flex-1 bg-slate-900 hover:bg-slate-800 text-white">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Email Enquiry
                  </Button>
                  <Button type="button" variant="outline" className="flex-1" asChild>
                    <a href={`tel:${BUSINESS_INFO.phone}`}>
                    <Phone className="w-4 h-4 mr-2" />
                    Request Callback
                    </a>
                  </Button>
                </div>
                {statusMessage && (
                  <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded p-2">
                    {statusMessage}
                  </p>
                )}
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="text-white">
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-slate-900" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Call Us</h4>
                  <a href={`tel:${BUSINESS_INFO.phone}`} className="text-amber-400 text-lg hover:underline">{BUSINESS_INFO.phone}</a>
                  <p className="text-slate-400 text-sm">Available 24/7 for emergencies</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">WhatsApp</h4>
                  <a href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace(/\s|\+/g, "")}`} target="_blank" rel="noopener noreferrer" className="text-green-400 text-lg hover:underline">{BUSINESS_INFO.whatsapp}</a>
                  <p className="text-slate-400 text-sm">Quick response guaranteed</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Location</h4>
                  <p className="text-slate-300">Industrial Area, Sector 18</p>
                  <p className="text-slate-300">Delhi NCR, India - 110019</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Working Hours</h4>
                  <p className="text-slate-300">Mon - Sat: 9:00 AM - 7:00 PM</p>
                  <p className="text-slate-300">Sunday: Emergency Only</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Email</h4>
                  <a href={`mailto:${BUSINESS_INFO.email}`} className="text-amber-400 hover:underline">{BUSINESS_INFO.email}</a>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-slate-800 rounded-xl h-48 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                <p className="text-slate-400">Google Maps Integration</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}