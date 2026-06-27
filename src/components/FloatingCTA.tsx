import { Phone, MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';

export function FloatingCTA() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919876543210?text=Hi,%20I%20need%20help%20with%20printing%20machine%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors hover:scale-110"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>

      {/* Sticky Bottom Bar (Mobile) */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-700 p-3 md:hidden z-40">
        <div className="flex gap-2">
          <a href="tel:+919876543210" className="flex-1">
            <Button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold">
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </Button>
          </a>
          <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="flex-1">
            <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold">
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
          </a>
        </div>
      </div>

      {/* Desktop Floating Contact Card */}
      <div className="hidden md:block fixed bottom-24 right-6 z-40">
        {isOpen && (
          <div className="bg-white rounded-xl shadow-2xl p-4 w-72 mb-4 animate-in fade-in slide-in-from-bottom-2">
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-bold text-slate-900">Need Help?</h4>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-slate-600 text-sm mb-4">
              Get expert help with your printing machine. We respond within 30 minutes!
            </p>
            <div className="space-y-2">
              <a href="tel:+919876543210" className="block">
                <Button variant="outline" className="w-full justify-start border-slate-200">
                  <Phone className="w-4 h-4 mr-2 text-amber-500" />
                  +91 98765 43210
                </Button>
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="block">
                <Button className="w-full justify-start bg-green-600 hover:bg-green-700">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat on WhatsApp
                </Button>
              </a>
            </div>
          </div>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center shadow-lg hover:bg-amber-600 transition-colors"
          aria-label="Toggle contact options"
        >
          <span className="text-slate-900 font-bold text-lg">?</span>
        </button>
      </div>
    </>
  );
}