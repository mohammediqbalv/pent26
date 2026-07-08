import { useEffect, useRef } from 'react';
import Section from '../Layout/Section';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  'Custom Software Development',
  'Modern UI/UX Design',
  'AI & Automation Solutions',
  'Responsive Web Applications',
  'SEO Optimized Websites',
  'Ongoing Support & Maintenance',
];

const stats = [
  { value: '20+', label: 'Projects Delivered' },
  { value: '100%', label: 'Client Satisfaction' },
  { value: '5+', label: 'Team Members' },
  { value: '24/7', label: 'Support' },
];

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading, subheading, description
      gsap.from('.about-heading', { y: 20, opacity: 0, duration: 0.7, ease: 'power3.out' });
      gsap.from('.about-subheading', { y: 24, opacity: 0, duration: 0.9, delay: 0.08, ease: 'power3.out' });
      gsap.from('.about-desc', { y: 20, opacity: 0, duration: 0.8, delay: 0.16, ease: 'power3.out' });

      // features
      gsap.from('.about-feature', {
        y: 18,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' }
      });

      // stats
      gsap.from('.about-stat', {
        y: 20,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        delay: 0.3,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' }
      });

      // counters inside stats
      const counters = sectionRef.current.querySelectorAll('.count');
      counters.forEach((el) => {
        const end = parseInt(el.dataset.end || '0', 10);
        const suffix = el.dataset.suffix || '';
        const obj = { val: 0 };
        gsap.to(obj, {
          val: end,
          duration: 1.6,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none'
          },
          onUpdate: () => {
            el.textContent = Math.floor(obj.val) + suffix;
          }
        });
      });

      // mission
      gsap.from('.about-mission', {
        y: 18,
        opacity: 0,
        duration: 0.9,
        delay: 0.4,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' }
      });

      // removed hero scroll indicator control (indicator removed)
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="about" className="!py-32">
      <div ref={sectionRef} className="w-full">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16 items-start">

            {/* Left: Heading, description, features, CTAs */}
            <div className="w-full md:w-7/12 flex flex-col items-center md:items-center text-center gap-8">
              <h2 className="about-heading text-5xl md:text-6xl font-black leading-tight text-white max-w-[900px] text-center">
                ABOUT PENT26
              </h2>

              <h3 className="about-subheading text-xl md:text-2xl font-semibold text-white/90 max-w-[900px]">
                Building Innovative Digital Solutions
                <br />
                for Modern Businesses
              </h3>

              <p className="about-desc text-gray-400 max-w-[700px] leading-relaxed">
                We help startups, restaurants, education providers and enterprises transform ideas into scalable digital products through design, engineering and strategy.
              </p>

              <div className="w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-4 w-full">
                  {features.map((f) => (
                    <div key={f} className="about-feature glass-card rounded-3xl p-5 flex items-start gap-4 hover:shadow-lg transition-transform transform hover:-translate-y-1">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 font-semibold">✓</div>
                      <div className="text-white text-base">{f}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Stats + Mission */}
            <div className="w-full md:w-5/12 flex flex-col gap-6">
              <div className="grid grid-cols-2 gap-6 auto-rows-fr">
                {stats.map((s, i) => (
                  <div key={s.label} className="about-stat glass-card rounded-3xl p-6 flex flex-col items-center justify-center text-center hover:shadow-xl transition-transform transform hover:-translate-y-1">
                    <div className="text-5xl font-bold text-white count" data-end={s.value.replace(/[^0-9]/g,'') || s.value} data-suffix={s.value.match(/\D+$/) ? s.value.match(/\D+$/)[0] : ''}>{typeof s.value === 'string' && s.value.match(/\d+/) ? 0 : s.value}</div>
                    <div className="text-gray-400 mt-2">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="about-mission glass-card rounded-3xl p-6">
                <h4 className="text-2xl font-semibold text-white">Our Mission</h4>
                <p className="text-base text-gray-400 leading-7 mt-2">We create modern digital products that combine beautiful design, innovative technology, and business strategy to help companies grow.</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
