import { Facebook, Instagram, Music } from 'lucide-react';

export default function Footer() {
  const facebookUrl = import.meta.env.VITE_FACEBOOK_URL || 'https://facebook.com';
  const instagramUrl = import.meta.env.VITE_INSTAGRAM_URL || 'https://instagram.com';
  const tiktokUrl = import.meta.env.VITE_TIKTOK_URL || 'https://tiktok.com';

  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">LUXE STORE</h3>
            <p className="text-gray-400 text-sm">
              Premium watches, glasses, and AirPods. Experience luxury at its finest.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#products" className="text-gray-400 hover:text-amber-500 transition-colors text-sm">
                  Products
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-amber-500 transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-amber-500 p-3 rounded-full transition-all duration-300 group"
              >
                <Facebook className="h-5 w-5 text-gray-400 group-hover:text-black transition-colors" />
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-amber-500 p-3 rounded-full transition-all duration-300 group"
              >
                <Instagram className="h-5 w-5 text-gray-400 group-hover:text-black transition-colors" />
              </a>
              <a
                href={tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-amber-500 p-3 rounded-full transition-all duration-300 group"
              >
                <Music className="h-5 w-5 text-gray-400 group-hover:text-black transition-colors" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} LUXE STORE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
