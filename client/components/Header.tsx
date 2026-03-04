import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu, X, ArrowRight } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

export const Header: React.FC = () => {
  const { totalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Shop All', path: '/shop' },
    { name: 'Collections', path: '/collections' },
    { name: 'Essentials', path: '/essentials' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isSearchOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-none h-10 w-10 hover:bg-muted"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <Link to="/" className="flex items-center space-x-2">
              <span className="font-display text-2xl font-bold tracking-tighter uppercase italic leading-none">
                UA <span className="hidden sm:inline">Underground Apparel</span>
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-10 text-[10px] font-bold uppercase tracking-[0.3em]">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "relative py-2 transition-colors hover:text-primary",
                  location.pathname === link.path ? "text-primary" : "text-muted-foreground"
                )}
              >
                {link.name}
                {location.pathname === link.path && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary animate-in fade-in slide-in-from-left duration-300" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-none h-10 w-10 hover:bg-muted"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search className="h-5 w-5" />
            </Button>
            <Link to="/login">
              <Button variant="ghost" size="icon" className="rounded-none h-10 w-10 hover:bg-muted">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/cart">
              <Button variant="ghost" size="icon" className="relative rounded-none h-10 w-10 hover:bg-muted">
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-none bg-primary text-[10px] font-bold text-primary-foreground italic">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden fixed inset-0 z-[100] bg-background animate-in slide-in-from-left duration-300">
            <div className="container py-8 h-full flex flex-col">
              <div className="flex items-center justify-between mb-12">
                <Link to="/" onClick={() => setIsMenuOpen(false)} className="font-display text-2xl font-bold uppercase tracking-tighter italic">UA Underground</Link>
                <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <nav className="flex flex-col space-y-8 text-4xl font-display font-bold uppercase italic tracking-tighter">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="hover:translate-x-4 transition-transform flex items-center group"
                  >
                    {link.name} <ArrowRight className="ml-4 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </nav>
              <div className="mt-auto pt-8 border-t border-primary/10">
                <Link to="/login" onClick={() => setIsMenuOpen(false)} className="text-sm font-bold uppercase tracking-[0.3em] flex items-center py-4">
                  Account <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[100] bg-background animate-in fade-in duration-300 flex flex-col">
          <div className="container py-8">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-2xl font-display font-bold uppercase italic tracking-tighter">Quick Search</h2>
              <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            <form onSubmit={handleSearch} className="space-y-12">
              <div className="relative group">
                <Input
                  autoFocus
                  placeholder="WHAT ARE YOU LOOKING FOR?..."
                  className="h-24 sm:h-32 text-4xl sm:text-6xl font-display font-bold uppercase italic tracking-tighter border-none bg-transparent px-0 focus-visible:ring-0 placeholder:opacity-20"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="absolute bottom-0 left-0 h-1 w-full bg-primary/10 transition-all group-hover:h-2 group-focus-within:h-2 group-focus-within:bg-primary" />
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.4em] text-muted-foreground">Trending Now</h3>
                <div className="flex flex-wrap gap-4">
                  {['Cyberpunk', 'Hoodies', 'Limited Drop', 'Cargo Pants'].map(tag => (
                    <Button
                      key={tag}
                      variant="outline"
                      className="rounded-none border-primary/20 text-[10px] font-bold uppercase tracking-[0.2em] italic h-10 px-6 hover:bg-primary hover:text-primary-foreground transition-all"
                      onClick={() => {
                        setSearchQuery(tag);
                        navigate(`/shop?q=${tag}`);
                        setIsSearchOpen(false);
                      }}
                    >
                      {tag}
                    </Button>
                  ))}
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
