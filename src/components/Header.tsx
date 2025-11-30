import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import LoginModal from "./Login";
import RegisterModal from "./Register";
import logo from "../assets/logo.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isOpenLogin, setLoginOpen] = useState(false);
  const [isOpenRegister, setRegisterOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white"
      }`}
    >
      <div className="max-w-container mx-auto px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center  gap-3 group">
            <motion.img
              src={logo}
              alt="Avyaas Logo"
              className="h-15 w-auto"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 text-[16px] font-medium rounded-lg transition-all ${
                  location.pathname === link.path
                    ? "text-primary bg-primary/5"
                    : "text-foreground hover:text-primary hover:bg-muted"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <LoginModal
              isOpen={isOpenLogin}
              onClose={() => setLoginOpen(false)}
              setOpen={() => setLoginOpen(true)}
              onSwitchToRegister={() => {
                setLoginOpen(false);
                setRegisterOpen(true);
              }}
            />
            <RegisterModal
              setOpen={setRegisterOpen}
              isOpen={isOpenRegister}
              onClose={() => setRegisterOpen(false)}
              onSwitchToLogin={() => {
                setLoginOpen(true);
                setRegisterOpen(false);
              }}
            />
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden py-6 animate-fade-in border-t">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 text-[16px] font-medium rounded-lg transition-all ${
                    location.pathname === link.path
                      ? "text-primary bg-primary/5"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col gap-2 pt-4 mt-4 border-t">
                <LoginModal
                  isOpen={isOpenLogin}
                  onClose={() => setLoginOpen(false)}
                  onSwitchToRegister={() => setRegisterOpen(false)}
                />{" "}
                <RegisterModal
                  isOpen={isOpenRegister}
                  onClose={() => setRegisterOpen(false)}
                  onSwitchToLogin={() => setLoginOpen(false)}
                />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
