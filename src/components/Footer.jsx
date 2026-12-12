
import { Link } from "react-router-dom";

import logo from "../assets/logo-xl.png";
import facebook from "../assets/facebook.png";
import instagram from "../assets/instagram.png";
import twitter from "../assets/twitter.png";

const Footer = () => {
  return (
    <footer className="bg-[#244D3F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">

        {/* Brand Logo */}
        <div className="w-full max-w-[412px] min-h-[61px] mx-auto flex items-center justify-center">
          <Link to="/" aria-label="KeenKeeper Home">
            <img
              src={logo}
              alt="KeenKeeper"
              className="w-full max-w-[412px] h-[61px] object-contain"
            />
          </Link>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base text-gray-200 text-center max-w-xl mx-auto mt-5 leading-relaxed">
          Your personal shelf of meaningful connections. Browse, tend, and
          nurture the relationships that matter most.
        </p>

        {/* Social Links */}
        <div className="mt-6 text-center">
          <h3 className="text-xl font-semibold text-white">
            Social Links
          </h3>

          <div className="flex items-center justify-center gap-5 mt-5">

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <img
                src={instagram}
                alt="Instagram"
                className="w-8 h-8 object-contain hover:scale-110 transition"
              />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <img
                src={facebook}
                alt="Facebook"
                className="w-8 h-8 object-contain hover:scale-110 transition"
              />
            </a>

            <a
              href="https://x.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
            >
              <img
                src={twitter}
                alt="X (Twitter)"
                className="w-8 h-8 object-contain hover:scale-110 transition"
              />
            </a>

          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-white/20 mt-12 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">

            {/* Copyright Text */}
            <p className="text-sm text-gray-300 text-center">
              © 2026 KeenKeeper. All rights reserved.
            </p>

            {/* Policy Links */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-300">
              <a href="#privacy" className="hover:text-white transition">
                Privacy Policy
              </a>

              <a href="#terms" className="hover:text-white transition">
                Terms of Service
              </a>

              <a href="#cookies" className="hover:text-white transition">
                Cookies
              </a>
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
