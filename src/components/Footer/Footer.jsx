import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaGithub as Github, FaLinkedin as Linkedin, FaInstagram as Instagram, FaWhatsapp as Whatsapp } from 'react-icons/fa';
import Container from '../Layout/Container';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelectorAll('.ft-reveal'), {
        y: 18,
        opacity: 0,
        duration: 0.9,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 95%'
        }
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={ref} className="w-full bg-transparent mt-12">
      <Container>
        <div className="glass-card rounded-3xl p-10 lg:p-12 mt-8 border-white/6 border">
          <div className="mx-auto max-w-[1100px] w-full">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center items-center justify-items-center">
            <div className="ft-reveal">
              <div className="text-2xl font-bold text-white">Pent26</div>
              <p className="mt-3 text-gray-300 max-w-[360px] mx-auto">Building Future-Ready Digital Experiences through Web, Mobile & AI Solutions.</p>
              <div className="flex items-center gap-4 mt-5 text-cyan-400 justify-center md:justify-start">
                <a href="#" aria-label="Github" className="hover:scale-105 transition-transform text-xl"><Github /></a>
                <a href="#" aria-label="LinkedIn" className="hover:scale-105 transition-transform text-xl"><Linkedin /></a>
                <a href="#" aria-label="Instagram" className="hover:scale-105 transition-transform text-xl"><Instagram /></a>
                <a href="#" aria-label="WhatsApp" className="hover:scale-105 transition-transform text-xl"><Whatsapp /></a>
              </div>
            </div>

            <div className="ft-reveal">
              <div className="font-semibold text-white mb-3">Quick Links</div>
              <ul className="space-y-2 text-gray-300">
                <li className="hover:underline"><a href="#">Home</a></li>
                <li className="hover:underline"><a href="#about">About</a></li>
                <li className="hover:underline"><a href="#services">Services</a></li>
                <li className="hover:underline"><a href="#projects">Projects</a></li>
                <li className="hover:underline"><a href="#team">Team</a></li>
                <li className="hover:underline"><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div className="ft-reveal">
              <div className="font-semibold text-white mb-3">Services</div>
              <ul className="space-y-2 text-gray-300">
                <li className="hover:underline">Website Development</li>
                <li className="hover:underline">Mobile Apps</li>
                <li className="hover:underline">AI Solutions</li>
                <li className="hover:underline">UI/UX Design</li>
                <li className="hover:underline">SEO Optimization</li>
              </ul>
            </div>

            <div className="ft-reveal">
              <div className="font-semibold text-white mb-3">Contact</div>
              <div className="text-gray-300 space-y-2">
                <a href="mailto:pent26codes@gmail.com" className="block hover:underline">pent26codes@gmail.com</a>
                <a href="tel:+917736636608" className="block hover:underline">+91 7736636608</a>
                <div>Kerala, India</div>
                <div>Mon – Sat, 9 AM – 6 PM</div>
              </div>
            </div>
            </div>
          </div>

          <div className="border-t border-white/6 mt-8 pt-6 flex flex-col items-center text-sm text-gray-300">
            <div className="ft-reveal mb-3">© 2026 Pent26. All Rights Reserved.</div>
            <div className="flex flex-wrap items-center gap-4 justify-center">
              <a href="#" className="hover:underline">Privacy Policy</a>
              <a href="#" className="hover:underline">Terms of Service</a>
              <div>Made with b y Pent26</div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
