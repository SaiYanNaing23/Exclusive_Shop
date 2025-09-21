import {
  SendHorizontal,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="min-w-[320px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Column 1: Exclusive */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Exclusive</h2>
            <div className="space-y-4 mt-6">
              <p className="text-base">Subscribe</p>
              <p className="text-base">Get 10% off your first order</p>
              <div className="relative flex items-center mt-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full h-12 px-4 text-sm bg-transparent border border-gray-600 rounded-md focus:outline-none focus:border-white pr-12"
                />
                <button
                  type="submit"
                  className="absolute right-2 h-8 w-8 flex items-center justify-center"
                  aria-label="Subscribe"
                >
                  <SendHorizontal className="h-4 w-4 text-white" />
                </button>
              </div>
            </div>
          </div>

          {/* Column 2: Support */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Support</h2>
            <div className="space-y-4 mt-6">
              <address className="not-italic text-base">
                111 Bijoy sarani, Dhaka,
                <br />
                DH 1515, Bangladesh.
              </address>
              <p className="text-base">exclusive@gmail.com</p>
              <p className="text-base">+88015-88888-9999</p>
            </div>
          </div>

          {/* Column 3: Account */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Account</h2>
            <nav className="mt-6">
              <ul className="space-y-4">
                <li>
                  <a href="#" className="text-base hover:underline">
                    My Account
                  </a>
                </li>
                <li>
                  <a href="#" className="text-base hover:underline">
                    Login / Register
                  </a>
                </li>
                <li>
                  <a href="#" className="text-base hover:underline">
                    Cart
                  </a>
                </li>
                <li>
                  <a href="#" className="text-base hover:underline">
                    Wishlist
                  </a>
                </li>
                <li>
                  <a href="#" className="text-base hover:underline">
                    Shop
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Column 4: Quick Link */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Quick Link</h2>
            <nav className="mt-6">
              <ul className="space-y-4">
                <li>
                  <a href="#" className="text-base hover:underline">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-base hover:underline">
                    Terms Of Use
                  </a>
                </li>
                <li>
                  <a href="#" className="text-base hover:underline">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="text-base hover:underline">
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          {/* Download App Section */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Download App</h2>
            <p className="text-sm text-gray-300 mt-4">
              Save $3 with App New User Only
            </p>

            <div className="flex items-center gap-4 mt-3">
              <div className="border border-white/30 rounded-md p-2">
                <div className="w-20 h-20 flex items-center justify-center">
                  <div className="w-full h-full flex items-center justify-center text-xl font-bold">
                    QR
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <a href="#" className="block">
                  <div className="border border-white/30 rounded-md p-1 px-2 flex items-center gap-2">
                    <div className="w-6 h-6 flex items-center justify-center">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                        <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                      </svg>
                    </div>
                    <div className="text-xs">
                      <div>GET IT ON</div>
                      <div className="font-semibold">Google Play</div>
                    </div>
                  </div>
                </a>
                <a href="#" className="block">
                  <div className="border border-white/30 rounded-md p-1 px-2 flex items-center gap-2">
                    <div className="w-6 h-6 flex items-center justify-center">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                        <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
                      </svg>
                    </div>
                    <div className="text-xs">
                      <div>Download on the</div>
                      <div className="font-semibold">App Store</div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
            {/* Social Media Links */}
            <div className="flex gap-6 mt-8">
              <a href="#" className="hover:text-gray-300">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-gray-300">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-gray-300">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-gray-300">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-16 pt-8 border-t border-white/10 text-center text-sm text-gray-400">
          © Copyright Rimel 2022. All right reserved
        </div>
      </div>
    </footer>
  );
}
