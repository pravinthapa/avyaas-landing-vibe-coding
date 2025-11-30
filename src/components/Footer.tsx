import {
  
  TwitterIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
  Facebook,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-16 px-8">
      <div className="max-w-container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-h3 font-bold mb-4">EduLearn</h3>
            <p className="text-body mb-6 leading-relaxed opacity-90">
              Empowering learners worldwide with quality education and expert
              guidance to achieve their goals.
            </p>
            <div className="flex gap-4">
              <button className="bg-primary-foreground/10 text-primary-foreground px-4 py-2 rounded-md hover:bg-primary-foreground/20 transition-colors text-caption">
                App Store
              </button>
              <button className="bg-primary-foreground/10 text-primary-foreground px-4 py-2 rounded-md hover:bg-primary-foreground/20 transition-colors text-caption">
                Google Play
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-h4 font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-body opacity-90 hover:opacity-100 hover:text-secondary transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-body opacity-90 hover:opacity-100 hover:text-secondary transition-colors"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-body opacity-90 hover:opacity-100 hover:text-secondary transition-colors"
                >
                  Press
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-body opacity-90 hover:opacity-100 hover:text-secondary transition-colors"
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-h4 font-semibold mb-4">Help</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-body opacity-90 hover:opacity-100 hover:text-secondary transition-colors"
                >
                  Support
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-body opacity-90 hover:opacity-100 hover:text-secondary transition-colors"
                >
                  FAQs
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-body opacity-90 hover:opacity-100 hover:text-secondary transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-body opacity-90 hover:opacity-100 hover:text-secondary transition-colors"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-h4 font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="text-body opacity-90">
                <span className="block">Email:</span>
                <a
                  href="mailto:support@edulearn.com"
                  className="hover:text-secondary transition-colors"
                >
                  support@edulearn.com
                </a>
              </li>
              <li className="text-body opacity-90">
                <span className="block">Phone:</span>
                <a
                  href="tel:+911234567890"
                  className="hover:text-secondary transition-colors"
                >
                  +977 9744337622
                </a>
              </li>
              <li className="text-body opacity-90">
                <span className="block">Address:</span>
                <span>New Baneshwor</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-body opacity-90">
              © 2024 EduLearn. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-primary-foreground hover:text-secondary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="text-primary-foreground hover:text-secondary transition-colors"
                aria-label="Twitter"
              >
                <TwitterIcon size={24} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="text-primary-foreground hover:text-secondary transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon size={24} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="text-primary-foreground hover:text-secondary transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={24} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="text-primary-foreground hover:text-secondary transition-colors"
                aria-label="YouTube"
              >
                <YoutubeIcon size={24} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
