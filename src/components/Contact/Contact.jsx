import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiMail as Mail, FiPhone as Phone, FiMapPin as MapPin, FiClock as Clock } from 'react-icons/fi';
import { FaGithub as Github, FaLinkedin as Linkedin, FaInstagram as Instagram } from 'react-icons/fa';
import Section from '../Layout/Section';

gsap.registerPlugin(ScrollTrigger);

const FAQ_ITEM = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`glass-card p-5 rounded-[24px] transition-shadow ${open ? 'shadow-2xl' : 'hover:shadow-lg'}`}>
      <button className="w-full text-left flex items-center justify-between gap-4" onClick={() => setOpen(!open)}>
        <div className="text-lg font-semibold text-white">{q}</div>
        <div className="text-cyan-400">{open ? '−' : '+'}</div>
      </button>
      {open && <div className="mt-3 text-gray-400">{a}</div>}
    </div>
  );
};

const Contact = () => {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelectorAll('.reveal'), {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%'
        }
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const projectOptions = ['Website', 'Mobile App', 'AI / Automation', 'Other'];
  const [project, setProject] = useState('Project Type');
  const [projectOpen, setProjectOpen] = useState(false);
  const projectRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (projectRef.current && !projectRef.current.contains(e.target)) setProjectOpen(false);
    }
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const sendMessage = () => {
    const name = document.getElementById('contact-name').value || 'N/A';
    const email = document.getElementById('contact-email').value || 'N/A';
    const phone = document.getElementById('contact-phone').value || 'N/A';
    const budget = document.getElementById('contact-budget').value || 'N/A';
    const message = document.getElementById('contact-message').value || 'N/A';

    const text = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nProject Type: ${project}\nBudget: ${budget}\n\nMessage:\n${message}`;
    const waNumber = '917736636608';
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <Section id="contact">
      <div ref={ref}>
        <div className="text-center mb-12">
          <div className="text-sm uppercase tracking-[0.3em] font-semibold text-cyan-400 reveal">CONTACT</div>
          <h2 className="text-5xl lg:text-6xl font-bold text-white mt-4 reveal">Let's Build Something Amazing Together</h2>
          <p className="text-xl text-gray-400 max-w-[700px] mx-auto mt-4 reveal">Have an idea? We'd love to hear about your project. Tell us what you're building and we'll get back to you within 24 hours.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          {/* LEFT: Form 60% */}
          <div className="md:w-[60%] reveal">
            <form onSubmit={(e) => e.preventDefault()} className="glass-card p-8 rounded-[24px] space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input id="contact-name" name="name" placeholder="Name" className="h-14 rounded-2xl px-4 bg-transparent border border-white/6 placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 outline-none" />
                <input id="contact-email" name="email" placeholder="Email" className="h-14 rounded-2xl px-4 bg-transparent border border-white/6 placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 outline-none" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input id="contact-phone" name="phone" placeholder="Phone Number" className="h-14 rounded-2xl px-4 bg-transparent border border-white/6 placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 outline-none" />
                <div className="relative" ref={projectRef}>
                  <button type="button" onClick={() => setProjectOpen(!projectOpen)} className="h-14 rounded-2xl px-4 bg-transparent border border-white/6 placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 outline-none w-full flex items-center justify-between">
                    <span className={`${project === 'Project Type' ? 'text-gray-400' : 'text-white'}`}>{project}</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-300">
                      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  {projectOpen && (
                    <ul className="absolute z-50 mt-2 w-full bg-[#071018] border border-white/6 rounded-2xl overflow-hidden shadow-lg">
                      {projectOptions.map((opt) => (
                        <li key={opt} onClick={() => { setProject(opt); setProjectOpen(false); }} className="px-4 py-3 hover:bg-white/5 cursor-pointer text-gray-200">{opt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div>
                <input id="contact-budget" name="budget" placeholder="Budget (optional)" className="h-14 rounded-2xl px-4 bg-transparent border border-white/6 placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 outline-none w-full" />
              </div>

              <div>
                <textarea id="contact-message" name="message" placeholder="Message" className="w-full rounded-2xl px-4 py-4 bg-transparent border border-white/6 placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 outline-none resize-none h-56" />
              </div>

              <div className="flex items-center gap-4">
                <button type="button" onClick={sendMessage} className="btn-primary px-8 py-4 rounded-2xl text-lg">Send Message</button>

                <button type="button" className="btn-ghost px-6 py-3 rounded-2xl" onClick={() => { window.location.href = 'tel:+917736636608'; }}>Let's Talk</button>
              </div>
            </form>
          </div>

          {/* RIGHT: Contact Card 40% */}
          <aside className="md:w-[40%] space-y-6 reveal">
            <div className="glass-card p-8 rounded-[24px] space-y-4 hover:shadow-2xl transition-shadow">
              <h3 className="text-2xl font-semibold text-white">Contact Information</h3>
              <div className="pt-2 space-y-3 text-gray-300">
                <div className="flex items-center gap-3"><Mail className="text-cyan-400" /> <div className="select-text">pent26codes@gmail.com</div></div>
                <div className="flex items-center gap-3"><Phone className="text-cyan-400" /> <div className="select-text">+91 7736636608</div></div>
                <div className="flex items-center gap-3"><MapPin className="text-cyan-400" /> <div>Kerala, India</div></div>
                <div className="flex items-center gap-3"><Clock className="text-cyan-400" /> <div>Mon – Sat, 9 AM – 6 PM</div></div>
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <a href="https://wa.me/917736636608" target="_blank" rel="noreferrer" className="bg-gradient-to-r from-cyan-500 to-purple-600 text-black font-semibold py-3 rounded-2xl text-center">WhatsApp — Book a Free Consultation</a>
                <a href="mailto:pent26codes@gmail.com?subject=Website%20Inquiry" className="btn-ghost py-3 rounded-2xl text-center">Send an Email</a>
              </div>
            </div>

            <div className="glass-card p-6 rounded-[24px] hover:shadow-2xl transition-shadow">
              <div className="flex items-center justify-between">
                <div className="text-lg font-semibold text-white">Follow</div>
                <div className="flex items-center gap-3 text-cyan-400">
                  <a href="#" className="hover:scale-110 transition-transform"><Github /></a>
                  <a href="#" className="hover:scale-110 transition-transform"><Linkedin /></a>
                  <a href="#" className="hover:scale-110 transition-transform"><Instagram /></a>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div>
              <div className="text-lg font-semibold text-white mb-4">Frequently Asked Questions</div>
              <div className="grid grid-cols-2 gap-4">
                <FAQ_ITEM q="How long does a project take?" a="Project timelines vary — small sites 2-6 weeks, larger apps months depending on scope." />
                <FAQ_ITEM q="Do you provide support?" a="Yes — we provide maintenance and support plans tailored to your needs." />
                <FAQ_ITEM q="Can you redesign existing websites?" a="Absolutely. We modernize, optimize and migrate sites with minimal downtime." />
                <FAQ_ITEM q="How do I get a quote?" a="Share your requirements via the contact form or WhatsApp and we'll follow up with an estimate." />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
