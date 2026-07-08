import { useState } from 'react';

const services = [
  { id: 'product', title: 'Product Design', desc: 'UI/UX, prototyping, and design systems.', details: 'We create design systems, interactive prototypes, and pixel-perfect interfaces that scale across platforms.' },
  { id: 'web', title: 'Web Development', desc: 'React, Node, and scalable front/back solutions.', details: 'Modern web apps using React, performant APIs, and cloud deployments with CI/CD.' },
  { id: 'mobile', title: 'Mobile Apps', desc: 'iOS & Android apps with native performance.', details: 'Native and cross-platform apps with smooth UX and native features.' },
  { id: 'ai', title: 'AI Solutions', desc: 'ML models, analytics and automation.', details: 'Data pipelines, ML models, and automation to derive insights and power new features.' },
];

import Section from '../Layout/Section';

const Services = () => {
  const [active, setActive] = useState(null);

  return (
    <>
      <Section id="services" className="pt-24 pb-32">
        <div className="text-center mb-8">
          <h2 className="text-5xl font-bold text-white">Services</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {services.map((s) => (
            <div key={s.id} className="glass-card p-8 rounded-3xl glass-preview h-full flex flex-col">
              <h3 className="text-xl font-semibold text-white mb-2">{s.title}</h3>
              <p className="text-gray-300">{s.desc}</p>
              <div className="mt-4">
                <button className="btn-ghost" onClick={() => setActive(s)}>Learn More</button>
              </div>
            </div>
          ))}
        </div>
      </Section>


      {active && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-60 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setActive(null)} />

          <div className="relative max-w-2xl w-full mx-6 glass-card p-6 rounded-2xl z-10">
            <button className="absolute top-4 right-4 text-gray-300" onClick={() => setActive(null)}>✕</button>
            <h3 className="text-2xl text-white font-semibold">{active.title}</h3>
            <p className="text-gray-300 mt-3">{active.details}</p>
            <div className="mt-6 flex gap-3">
              <button className="btn-primary">Get a Quote</button>
              <button className="btn-ghost" onClick={() => setActive(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Services;
