import { ImpactCharts } from '../components/ImpactCharts';

const kpis = [
  { value: '4', label: 'Years frontend experience' },
  { value: '10K+', label: 'Production active users' },
  { value: '35%', label: 'Faster page-load boost' },
  { value: '20%', label: 'Build effort saved' },
];

export function AboutAndMetrics() {
  return (
    <section id='about' className='section-shell'>
      <div className='grid gap-4 lg:grid-cols-[.72fr_1.28fr]'>
        <article className='card flex flex-col justify-between'>
          <div>
            <p className='eyebrow'>About</p>
            <h2 className='mt-2 text-3xl font-semibold'>
              Engineering systems that feel effortless.
            </h2>
            <p className='mt-5 leading-7 text-muted'>
              React.js developer with 4 years of experience building fast,
              responsive interfaces for production platforms. I specialize in
              TypeScript, reusable architecture, state management, performance
              tuning, and practical AI integration.
            </p>
          </div>
          <div className='mt-8 flex flex-wrap gap-2'>
            {['Pune, India', 'Agile / Scrum', 'Open to remote'].map((item) => (
              <span key={item} className='badge'>
                {item}
              </span>
            ))}
          </div>
        </article>
        <div className='grid grid-cols-2 gap-4'>
          {kpis.map((kpi) => (
            <article key={kpi.label} className='kpi-card'>
              <span className='gradient-text text-4xl font-bold sm:text-5xl'>
                {kpi.value}
              </span>
              <p className='mt-3 text-sm text-muted'>{kpi.label}</p>
            </article>
          ))}
        </div>
      </div>
      <div className='mt-4'>
        <ImpactCharts />
      </div>
    </section>
  );
}
