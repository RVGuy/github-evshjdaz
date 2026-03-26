import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

interface NavButtonProps {
  to: string;
  label: string;
  bgColor: string;
  hoverColor: string;
  shadowColor: string;
  isActive: boolean;
  centered?: boolean;
  onClick?: () => void;
}

const NavButton = ({ to, label, bgColor, hoverColor, shadowColor, isActive, centered, onClick }: NavButtonProps) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`
        px-4 py-2 rounded-lg font-semibold text-white text-sm
        transform transition-all duration-150 ease-out
        ${bgColor} ${hoverColor}
        shadow-[0_4px_0_0] ${shadowColor}
        hover:translate-y-[2px] hover:shadow-[0_2px_0_0]
        active:translate-y-[4px] active:shadow-none
        ${isActive ? 'translate-y-[2px] shadow-[0_2px_0_0]' : ''}
        ${centered ? 'text-center justify-center flex items-center' : ''}
      `}
    >
      {label}
    </Link>
  );
};

const navItems = [
  { path: '/', label: 'Home', bgColor: 'bg-blue-500', hoverColor: 'hover:bg-blue-600', shadowColor: 'shadow-blue-700' },
  { path: '/about', label: 'About', bgColor: 'bg-teal-500', hoverColor: 'hover:bg-teal-600', shadowColor: 'shadow-teal-700' },
  { path: '/services', label: 'Services', bgColor: 'bg-emerald-500', hoverColor: 'hover:bg-emerald-600', shadowColor: 'shadow-emerald-700' },
  { path: '/how-it-works', label: 'Basic Process', bgColor: 'bg-cyan-500', hoverColor: 'hover:bg-cyan-600', shadowColor: 'shadow-cyan-700', centered: true },
  { path: '/request-quote', label: 'Request Quote', bgColor: 'bg-orange-500', hoverColor: 'hover:bg-orange-600', shadowColor: 'shadow-orange-700', centered: true },
  { path: '/faq', label: 'FAQ', bgColor: 'bg-amber-500', hoverColor: 'hover:bg-amber-600', shadowColor: 'shadow-amber-700' },
  { path: '/photos', label: 'Photos', bgColor: 'bg-sky-500', hoverColor: 'hover:bg-sky-600', shadowColor: 'shadow-sky-700' },
  { path: '/contact', label: 'Contact', bgColor: 'bg-rose-500', hoverColor: 'hover:bg-rose-600', shadowColor: 'shadow-rose-700' },
];

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <div className="h-12 w-auto relative">
                <OptimizedImage
                  src="https://i.ibb.co/jkSs3yBJ/New-Logo11-AAA.jpg"
                  alt="RV HAULING Logo"
                  className="h-full w-auto object-contain"
                />
              </div>
              <span className="ml-2 text-xl font-bold text-gray-900 block">RV HAULING</span>
            </Link>
          </div>

          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-700 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Close main menu' : 'Open main menu'}
            >
              <span className="sr-only">{isMenuOpen ? 'Close main menu' : 'Open main menu'}</span>
              {isMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-3">
            {navItems.map((item) => (
              <NavButton
                key={item.path}
                to={item.path}
                label={item.label}
                bgColor={item.bgColor}
                hoverColor={item.hoverColor}
                shadowColor={item.shadowColor}
                isActive={location.pathname === item.path}
                centered={'centered' in item ? item.centered : false}
              />
            ))}
          </div>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden max-h-[calc(100vh-5rem)] overflow-y-auto`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="px-4 pt-2 pb-4 grid grid-cols-2 gap-2 landscape:grid-cols-4">
          {navItems.map((item) => (
            <NavButton
              key={item.path}
              to={item.path}
              label={item.label}
              bgColor={item.bgColor}
              hoverColor={item.hoverColor}
              shadowColor={item.shadowColor}
              isActive={location.pathname === item.path}
              centered={true}
              onClick={closeMenu}
            />
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
