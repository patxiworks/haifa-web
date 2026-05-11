import React from 'react';
import { Mail, Phone, Twitter, Linkedin, Facebook } from 'lucide-react';
const Footer = () => {
  const handleNavClick = (e, href) => {
    e.preventDefault();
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
  const quickLinks = [{
    href: '#home',
    label: 'Home'
  }, {
    href: '#about',
    label: 'About'
  }, {
    href: '#research',
    label: 'Research'
  }, {
    href: '#contact',
    label: 'Contact'
  }];
  const socialLinks = [{
    icon: Twitter,
    href: '#',
    label: 'Twitter'
  }, {
    icon: Linkedin,
    href: '#',
    label: 'LinkedIn'
  }, {
    icon: Facebook,
    href: '#',
    label: 'Facebook'
  }];
  return <footer id="contact" className="bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <span className="text-2xl font-bold text-primary mb-4 block">
              HAI <span className="for text-4xl">for</span> Africa
            </span>
            <p className="text-slate-300 leading-relaxed mb-6">
              Human-centred Artificial Intelligence for Africa
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              Advancing interdisciplinary AI research for human dignity and the common good in Africa.
            </p>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Quick links</span>
            <nav className="flex flex-col gap-3">
              {quickLinks.map(link => <a key={link.label} href={link.href} onClick={e => handleNavClick(e, link.href)} className="text-slate-300 hover:text-primary transition-colors duration-200">
                  {link.label}
                </a>)}
            </nav>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Contact us</span>
            <div className="flex flex-col gap-4">
              <a href="mailto:research@hai-africa.org" className="flex items-center gap-3 text-slate-300 hover:text-primary transition-colors duration-200">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>research@hai-africa.org</span>
              </a>
              {/*<div className="flex items-center gap-3 text-slate-300">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>+27 (0) 10 XXX XXXX</span>
               </div>*/}
            </div>

            <div className="mt-6">
              {/*
               <span className="text-sm font-medium mb-3 block">Follow us</span>
               <div className="flex gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-primary transition-all duration-200 active:scale-[0.98]"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
               </div>
               */}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} Human-centred Artificial Intelligence for Africa. All rights reserved.
            </p>
            {/*
             <div className="flex gap-6">
              <a
                href="#"
                className="text-slate-400 hover:text-primary text-sm transition-colors duration-200"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-primary text-sm transition-colors duration-200"
              >
                Terms of Service
              </a>
             </div>
             */}
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;