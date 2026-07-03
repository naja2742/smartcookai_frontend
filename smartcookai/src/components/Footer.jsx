import {
  ChefHat,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowUpRight,
  Sparkles,
  Heart,
} from 'lucide-react';

export default function Footer({ setScreen }) {
  const quickLinks = [
    { title: 'Home', screen: 'landing' },
    { title: 'AI Chat', screen: 'chat' },
    { title: 'Store', screen: 'store' },
    { title: 'Community', screen: 'community' },
    { title: 'Dashboard', screen: 'dashboard' },
  ];

  const supportLinks = [
    'Help Center',
    'Privacy Policy',
    'Terms & Conditions',
    'Shipping Policy',
    'Refund Policy',
  ];

  return (
    <footer className="relative overflow-hidden bg-white text-gray-900 pt-24">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-red-500/10 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-300/10 blur-3xl rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <div className="bg-red-50 border border-red-100 rounded-[40px] p-8 md:p-14 mb-20 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-100 border border-red-200 text-red-600 text-sm font-bold">
                <Sparkles size={16} />
                SMARTCOOK Updates
              </div>

              <h2 className="text-4xl md:text-5xl font-black leading-tight text-gray-900">
                Join Our Food
                <span className="block text-red-600">Community Today</span>
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
                Get exclusive recipes, AI cooking tips, premium ingredient offers, and weekly culinary inspiration delivered directly to your inbox.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Mail
                    size={20}
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full bg-white border border-gray-200 rounded-2xl py-5 pl-14 pr-5 outline-none focus:border-red-500 transition-all"
                  />
                </div>

                <button className="px-8 py-5 rounded-2xl bg-red-600 text-white font-bold flex items-center justify-center gap-2 hover:bg-red-700 transition-all shadow-md">
                  Subscribe
                  <Send size={18} />
                </button>
              </div>

              <p className="text-sm text-gray-500">
                No spam. Only delicious updates and premium cooking inspiration.
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 pb-20 border-b border-gray-200">
          {/* Brand */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-red-600 flex items-center justify-center shadow-md text-white">
                <ChefHat size={30} />
              </div>

              <div>
                <h2 className="text-3xl font-black tracking-tight">
                  SMART<span className="text-red-600">COOK</span>
                </h2>
                <p className="text-xs uppercase tracking-[0.3em] text-gray-500 font-bold mt-1">
                  AI Cooking Platform
                </p>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed text-lg">
              Revolutionizing cooking with artificial intelligence, premium ingredients, and an engaging food community experience.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-4">
              <button className="w-12 h-12 rounded-2xl bg-white border border-gray-200 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all">
                <Facebook size={20} />
              </button>

              <button className="w-12 h-12 rounded-2xl bg-white border border-gray-200 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all">
                <Instagram size={20} />
              </button>

              <button className="w-12 h-12 rounded-2xl bg-white border border-gray-200 flex items-center justify-center hover:bg-red-400 hover:text-white transition-all">
                <Twitter size={20} />
              </button>

              <button className="w-12 h-12 rounded-2xl bg-white border border-gray-200 flex items-center justify-center hover:bg-red-700 hover:text-white transition-all">
                <Youtube size={20} />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Quick Links</h3>
            <div className="space-y-5">
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => setScreen(link.screen)}
                  className="flex items-center gap-3 text-gray-600 hover:text-red-600 transition-all group"
                >
                  <ArrowUpRight
                    size={16}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                  />
                  <span className="font-medium text-lg">{link.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Support</h3>
            <div className="space-y-5">
              {supportLinks.map((item, index) => (
                <button
                  key={index}
                  className="flex items-center gap-3 text-gray-600 hover:text-red-600 transition-all group"
                >
                  <ArrowUpRight
                    size={16}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                  />
                  <span className="font-medium text-lg">{item}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Contact Us</h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">Email</p>
                  <h4 className="font-semibold text-lg">
                    support@smartcook.ai
                  </h4>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">Phone</p>
                  <h4 className="font-semibold text-lg">
                    +91 98765 43210
                  </h4>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">Address</p>
                  <h4 className="font-semibold text-lg leading-relaxed">
                    Kochi, Kerala,<br />India
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-500 text-center md:text-left">
            © 2026 SMARTCOOK AI. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-gray-500">
            Made with
            <Heart size={16} className="text-red-600 fill-red-600" />
            for food lovers worldwide.
          </div>
        </div>
      </div>
    </footer>
  );
}