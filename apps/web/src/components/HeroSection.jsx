import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
const HeroSection = () => {
  const handleCTAClick = e => {
    e.preventDefault();
    const element = document.querySelector('#about');
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };
  return <>
      <Helmet>
        <title>HAIfA - Human-centred Artificial Intelligence for Africa</title>
        <meta name="description" content="Advancing AI innovation that serves humanity and strengthens African communities through interdisciplinary research and ethical frameworks." />
      </Helmet>

      <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0" style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1634936016780-65f6a77ebdd4)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}>
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/85 to-slate-950/90" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }}>
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary-foreground border border-primary/30 text-sm font-medium tracking-wider uppercase mb-6">
              A Research Initiative
            </span>
            <h1 className="herotext text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Human-centred Artificial Intelligence for Africa
              <p className="pt-2 sm:text-5xl">(HAI<span className="f">f</span>A)</p>
            </h1>
          </motion.div>

          <motion.p initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.4
        }} className="text-xl md:text-2xl text-slate-200 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            Advancing interdisciplinary AI research for human dignity and the common good in Africa.
          </motion.p>

          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.6
        }}>
            <Button size="lg" onClick={handleCTAClick} className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 active:scale-[0.98]">
              Read more
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>
    </>;
};
export default HeroSection;