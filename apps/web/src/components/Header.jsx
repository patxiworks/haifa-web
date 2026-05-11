import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkSection, setIsDarkSection] = useState(true); // Default to true assuming home/hero is dark

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = ['home', 'about', 'research', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50;

      let currentSection = sections[0];
      let currentElement = document.getElementById(currentSection);

      if (isAtBottom) {
        currentSection = 'contact';
        currentElement = document.getElementById('contact');
      } else {
        for (const section of sections) {
          const element = document.getElementById(section);
          if (element) {
            const offsetTop = element.offsetTop;
            const offsetBottom = offsetTop + element.offsetHeight;
            
            if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
              currentSection = section;
              currentElement = element;
              break;
            }
          }
        }
      }

      setActiveSection(currentSection);

      // Brightness detection logic
      if (currentSection === 'contact') {
        setIsDarkSection(true); // Hardcoded override for contact/footer section
      } else if (currentElement) {
        const bgColor = window.getComputedStyle(currentElement).backgroundColor;
        const rgb = bgColor.match(/\d+/g);
        
        if (rgb && rgb.length >= 3) {
          // Calculate relative luminance
          const brightness = (parseInt(rgb[0]) * 299 + parseInt(rgb[1]) * 587 + parseInt(rgb[2]) * 114) / 1000;
          if (bgColor === 'rgba(0, 0, 0, 0)') {
            // If transparent, fallback to hero assumption
            setIsDarkSection(currentSection === 'home');
          } else {
            setIsDarkSection(brightness < 128);
          }
        } else {
          setIsDarkSection(currentSection === 'home');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check on mount
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Home', id: 'home' },
    { href: '#about', label: 'About', id: 'about' },
    { href: '#research', label: 'Research', id: 'research' },
    { href: '#contact', label: 'Contact', id: 'contact' }
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  // Dynamic Desktop Classes based on section brightness
  const desktopTextColor = isDarkSection 
    ? 'text-white hover:text-white/80' 
    : 'text-foreground/70 hover:text-foreground';
    
  // Always use primary color for active state to ensure consistent highlighting
  const desktopActiveText = 'text-primary';
  const desktopActiveIndicator = 'bg-primary';

  // Adapt header background appropriately based on scrolled state and underlying section brightness
  const headerBgClass = isScrolled
    ? (isDarkSection ? 'bg-black shadow-sm border-b border-white/10' : 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border')
    : 'bg-transparent border-b border-transparent';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a 
            href="#home" 
            onClick={e => handleNavClick(e, '#home')} 
            className="text-xl md:text-2xl font-bold transition-colors duration-300 text-primary hover:text-primary/90"
          >
            HAI <span className="for text-4xl">for</span> Africa
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a 
                key={link.id} 
                href={link.href} 
                onClick={e => handleNavClick(e, link.href)} 
                className={`text-sm font-medium transition-colors duration-300 relative ${activeSection === link.id ? desktopActiveText : desktopTextColor}`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className={`absolute -bottom-1 left-0 right-0 h-0.5 rounded-full ${desktopActiveIndicator}`} />
                )}
              </a>
            ))}
          </nav>

          {/* Mobile Navigation Sheet */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className={isDarkSection ? 'text-white hover:bg-white/10' : 'text-foreground hover:bg-muted'}>
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px]">
              <div className="flex flex-col gap-6 mt-8">
                <div className="text-xl font-bold text-primary mb-4">
                  HAI <span className="for text-4xl">for</span> Africa
                </div>
                {navLinks.map(link => (
                  <a 
                    key={link.id} 
                    href={link.href} 
                    onClick={e => handleNavClick(e, link.href)} 
                    // Mobile navigation remains consistently styled with dark text regardless of scroll position
                    className={`text-lg font-medium transition-colors duration-200 ${
                      activeSection === link.id ? 'text-primary' : 'text-foreground/70 hover:text-foreground'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;