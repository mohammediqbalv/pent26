const sampleProjects = [
  { title: 'Analytics Dashboard', tag: 'AI / Web' },
  { title: 'E‑commerce Platform', tag: 'Web' },
  { title: 'Mobile Marketplace', tag: 'Mobile' },
  { title: 'Internal Tools Suite', tag: 'SaaS' },
];

import Section from '../Layout/Section';

const Projects = () => {
  return (
    <Section id="projects">
      <div className="text-center mb-8">
        <h2 className="text-5xl font-bold text-white">Selected Projects</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {sampleProjects.map((p) => (
          <article key={p.title} className="rounded-3xl overflow-hidden glass-card p-6 flex items-center gap-6 h-full">
            <div className="w-28 h-20 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm">Preview</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">{p.title}</h3>
              <p className="text-sm text-gray-300">{p.tag}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
