import Head from 'next/head';
import { useState, useEffect } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';

import About from '../components/About.jsx';
import Experience from '../components/Experience.jsx';
import Education from '../components/Education.jsx';
import Projects from '../components/Projects.jsx';

export default function Home() {
  const [fading, setFading] = useState('opacity-0 ease-in');

  useEffect(() => {
    setFading('opacity-100 ease-in');
  }, []);

  return (
    <>
      <Head>
        <title>Mouiz Ahmed</title>
        <meta
          name="description"
          content="Mouiz Ahmed, Software Engineer interested in AI agents, embedded systems, and distributed systems."
        />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM summary" />
        <link rel="icon" href="/header.png" />
      </Head>

      <main className="mx-auto flex w-full max-w-[704px] flex-col px-6 pt-12 pb-14 sm:px-8 sm:pt-14 sm:pb-16">
        <About fading={fading} />
        <hr
          className={`fade-reveal my-7 border-t border-[#e8e7ee] transition-opacity duration-600 dark:border-[#23212d] ${fading}`}
          style={{ transitionDelay: '730ms' }}
        />
        <Projects fading={fading} baseDelay={750} />
        <hr
          className={`fade-reveal my-7 border-t border-[#e8e7ee] transition-opacity duration-600 dark:border-[#23212d] ${fading}`}
          style={{ transitionDelay: '1080ms' }}
        />
        <Experience fading={fading} baseDelay={1100} />
        <hr
          className={`fade-reveal my-7 border-t border-[#e8e7ee] transition-opacity duration-600 dark:border-[#23212d] ${fading}`}
          style={{ transitionDelay: '1430ms' }}
        />
        <Education fading={fading} baseDelay={1450} />
        <footer
          className={`fade-reveal mt-7 flex items-center justify-between border-t border-[#e8e7ee] pt-5 text-[12px] text-[#737382] transition-opacity duration-600 dark:border-[#23212d] dark:text-[#867f9c] ${fading}`}
          style={{ transitionDelay: '1590ms' }}
        >
          <span>
            Not a human?{' '}
            <a href="/llms.txt" className="action-link text-[12px]">
              <span>llms.txt</span>
              <FiArrowUpRight className="action-link-icon h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </span>
        </footer>
      </main>
    </>
  );
}
