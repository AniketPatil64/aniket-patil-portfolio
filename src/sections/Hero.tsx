import { ArrowDownRight, Download, FolderKanban } from 'lucide-react';

export function Hero() {
  return (
    <section
      id='top'
      className='hero-section relative min-h-[680px] overflow-hidden pt-28 lg:min-h-[640px]'
    >
      <div className='hero-grid' aria-hidden='true' />
      <div className='react-orbit react-orbit-one' aria-hidden='true'>
        <span>React</span>
      </div>
      <div className='react-orbit react-orbit-two' aria-hidden='true'>
        <span>TS</span>
      </div>
      <div className='react-orbit react-orbit-three' aria-hidden='true'>
        <span>UI</span>
      </div>
      <div className='mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-[1fr_320px]'>
        <div className='relative z-10'>
          <div className='status-pill'>
            <span className='status-dot' /> Open to Frontend, React.js &
            AI-enabled roles
          </div>
          <p className='mt-7 font-mono text-sm text-cyan-400'>
            Hello, I'm Aniket.
          </p>
          <h1 className='mt-4 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-[68px]'>
            React.js & TypeScript{' '}
            <span className='gradient-text'>Frontend Engineer</span>
          </h1>
          <p className='mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8'>
            I build responsive React and TypeScript interfaces, and integrate
            AI features using LLMs, prompt engineering, and RAG. Most recently,
            I brought AI-powered product discovery to an e-commerce marketplace.
          </p>
          <div className='mt-8 flex flex-wrap gap-3'>
            <a href='#projects' className='primary-button'>
              <FolderKanban size={17} /> View projects
            </a>
            <a href='#contact' className='secondary-button'>
              Contact me <ArrowDownRight size={17} />
            </a>
            <a
              href='/resume/Aniket_Patil_Resume.pdf'
              download
              className='secondary-button'
            >
              <Download size={17} /> Download resume
            </a>
          </div>
        </div>
        <div className='relative mx-auto w-full max-w-[300px] sm:max-w-[320px]'>
          <div className='portrait-glow' />
          <div className='portrait-frame'>
            <img
              src='/profile/Aniket-Patil.jpeg'
              alt='Aniket Patil'
              className='h-full w-full object-cover object-top'
            />
          </div>
          <div className='experience-chip'>
            <strong>4</strong>
            <span>
              Years of
              <br />
              experience
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
