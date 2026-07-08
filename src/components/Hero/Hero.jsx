import { useRef, useEffect } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // subtitle — comes from left with slight rotation
      tl.from('.hero-subtitle', {
        x: -120,
        rotation: -18,
        opacity: 0,
        duration: 0.9,
        ease: 'back.out(1.2)'
      });

      // title — comes from top-right with rotation and scale, overlaps slightly
      tl.from('.hero-title', {
        x: 80,
        y: -80,
        rotation: 12,
        scale: 0.9,
        opacity: 0,
        duration: 1.1,
        ease: 'back.out(1.4)'
      }, '-=0.5');

      // paragraph — comes from right with small rotation and fade
      tl.from('.hero-text', {
        x: 120,
        rotation: -8,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out'
      }, '-=0.6');

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative h-screen flex flex-col"
    >
      {/* faded background logo */}
      <img src={new URL('../../assets/logo.png', import.meta.url).href} alt="logo-bg" className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 md:w-2/3 lg:w-1/2 opacity-30 blur-none pointer-events-none z-0" />

      {/* keep space for fixed navbar (80px) but keep total height = 100vh */}
      <div className="pt-20 flex-1 flex items-center justify-center relative z-10">
        <div className="max-w-5xl mx-auto px-6 w-full flex flex-col items-center justify-center text-center">
          <p className="hero-subtitle text-cyan-400 tracking-[8px] uppercase mb-6">Welcome To</p>

          <h1 className="hero-title font-black text-white text-6xl md:text-7xl lg:text-8xl xl:text-[9rem] leading-none mb-8">PENT26</h1>

          <p className="hero-text text-lg md:text-xl leading-relaxed text-gray-300 max-w-3xl mx-auto mb-10">We build premium websites, AI solutions and mobile applications for ambitious businesses worldwide.</p>

          {/* CTAs removed per request */}

          {/* scroll indicator removed */}
        </div>
      </div>
    </section>
  );
};

export default Hero;
