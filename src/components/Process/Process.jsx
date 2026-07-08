import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: 1,
    title: 'Discovery',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    desc: 'We understand your business goals, audience, and project requirements.'
  },
  {
    id: 2,
    title: 'Planning',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 3H5a2 2 0 0 0-2 2v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 21h6a2 2 0 0 0 2-2v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 7v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    desc: 'We define the roadmap, architecture, timeline, and technology stack.'
  },
  {
    id: 3,
    title: 'UI/UX Design',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 21l18-9L3 3v7l12 2-12 2v7z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    desc: 'We design intuitive, beautiful, and user-friendly experiences.'
  },
  {
    id: 4,
    title: 'Development',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 18l6-6-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    desc: 'Our engineers build scalable, secure, and high-performance applications.'
  },
  {
    id: 5,
    title: 'Testing & QA',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    desc: 'We test functionality, security, performance, and usability before launch.'
  },
  {
    id: 6,
    title: 'Launch & Support',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7l3-7z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    desc: 'We deploy your product and provide continuous maintenance and improvements.'
  }
];

import Section from '../Layout/Section';

const Process = () => {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // reveal cards with gentle upward motion
      gsap.utils.toArray(ref.current.querySelectorAll('.process-card')).forEach((card, i) => {
        gsap.from(card, {
          y: 18,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.06,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 85%' }
        });
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="process">
      <div ref={ref}>
        <div className="text-center">
          <div className="text-sm uppercase tracking-[0.3em] font-semibold text-cyan-400 mb-5">OUR PROCESS</div>
          <h2 className="text-5xl font-bold leading-tight tracking-tight text-white mb-6">From Idea to Digital Success</h2>
          <p className="text-xl text-gray-400 leading-8 max-w-[700px] mx-auto">We follow a proven development process to transform your ideas into scalable digital products.</p>
        </div>

        <div className="mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch text-center">
            {steps.map((s) => (
              <div key={s.id} className="process-card glass-card rounded-3xl p-8 min-h-[230px] h-full flex flex-col items-center text-center hover:translate-y-[-6px] transition-transform">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500/10 to-purple-600/10 flex items-center justify-center text-cyan-400 text-xl mb-4">
                  {s.icon}
                </div>
                <div>
                  <div className="text-cyan-300 font-bold text-sm opacity-80">{String(s.id).padStart(2, '0')}</div>
                  <h3 className="text-2xl font-semibold text-white mt-2">{s.title}</h3>
                </div>

                <p className="text-gray-300 mt-6 leading-7">{s.desc}</p>

                <div className="mt-auto">
                  <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mx-auto" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Process;
