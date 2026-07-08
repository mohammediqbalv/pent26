const members = [
  { name: 'DILBAR SUHOOD M', role: 'Founder & CEO', image: 'dilbar.jpg' },
  { name: 'ANSHAD K', role: 'Lead Engineer', image: 'anshad.jpg' },
  { name: 'SHIBIN FARHAN K', role: 'Product Designer', image: 'shibin.jpg' },
  { name: 'FARZIN MOHAMMED', role: 'Frontend Engineer', image: 'farzin.jpg' },
  { name: 'MOHAMMED IQBAL V', role: 'QA & Support', image: 'iqbal.jpg' },
];

import Section from '../Layout/Section';

const Team = () => {
  return (
    <Section id="team">
      <div className="text-center mb-6">
        <div className="text-sm uppercase tracking-[0.3em] font-semibold text-cyan-400">OUR TEAM</div>
        <h2 className="text-5xl font-bold text-white mt-5">Meet the People Behind Pent26</h2>
        <p className="text-xl text-gray-400 leading-8 max-w-[700px] mx-auto mt-6">Our experienced team builds digital products that create business value.</p>
      </div>

      <div className="mt-8">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 items-stretch">
            {members.map((m) => (
              <div key={m.name} className="glass-card p-8 rounded-3xl text-center h-full flex flex-col items-center justify-start">
                {m.image ? (
                  <img
                    src={new URL(`../../assets/team/${m.image}`, import.meta.url).href}
                    alt={m.name}
                    className="w-28 h-28 rounded-full object-cover mb-4"
                  />
                ) : (
                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-600/20 mb-4 flex items-center justify-center text-white font-semibold text-2xl">{m.name.split(' ')[0][0]}</div>
                )}
                <h3 className="text-2xl font-semibold text-white">{m.name}</h3>
                <p className="text-base text-gray-400 mt-2">{m.role}</p>
              </div>
            ))}
          </div>
      </div>
    </Section>
  );
};

export default Team;
