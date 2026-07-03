import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: '사업처 소개', path: '/about' },
    { name: '체코원전사업 안내', path: '/project' },
    { name: '우리 사업단 앨범방', path: '/album' },
    { name: '현지 협력', path: '/csr' },
    { name: '홍보 및 소식', path: '/pr' },
    { name: '게시판', path: '/board' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-[#152238] border-b border-white/10 px-4 md:px-16 py-6 flex justify-between items-center shadow-md">
      <div className="font-display font-bold text-xl uppercase tracking-tighter leading-none">
        <Link to="/" className="text-white hover:text-khnp-accent transition-colors flex items-center gap-2">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Korea_Hydro_%26_Nuclear_Power_logo.svg/512px-Korea_Hydro_%26_Nuclear_Power_logo.svg.png" alt="KHNP Logo" className="h-8 w-auto brightness-0 invert" />
          <span className="hidden sm:inline-block">KHNP<br/>Czech Office</span>
        </Link>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-8">
        <nav className="flex space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "font-sans text-sm font-semibold transition-colors",
                isActive(item.path)
                  ? "text-khnp-accent"
                  : "text-gray-300 hover:text-white"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Menu Button */}
      <div className="flex items-center gap-4 md:hidden">
        <button
          type="button"
          className="text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="block h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="block h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#152238] border-b border-white/10 md:hidden shadow-xl">
          <div className="px-4 py-4 space-y-4 flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "font-sans text-base font-semibold",
                  isActive(item.path)
                    ? "text-khnp-accent"
                    : "text-gray-300 hover:text-white"
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
