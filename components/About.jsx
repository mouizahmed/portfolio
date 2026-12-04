import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi';
import Navbar from './Navbar';

const EMAIL = 'mouizahmed1@gmail.com';

const links = [
  { href: 'https://github.com/mouizahmed', label: 'github' },
  { href: 'https://www.linkedin.com/in/mouizahmed/', label: 'linkedin' },
  { href: 'https://www.instagram.com/mza.vii/', label: 'instagram' },
];

const About = ({ fading = 'opacity-100 ease-in' }) => {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h1
            id="about-heading"
            className={`fade-reveal type-display transition-opacity duration-600 ${fading}`}
          >
            Mouiz Ahmed
          </h1>
          <p
            className={`fade-reveal type-subtitle mt-2 font-mono transition-opacity duration-600 delay-600 ${fading}`}
          >
            /mo-ēz/
          </p>
        </div>
        <div className={`fade-reveal pt-0.5 transition-opacity duration-600 delay-700 ${fading}`}>
          <Navbar />
        </div>
      </div>

      <div className={`fade-reveal mt-4 space-y-3 transition-opacity duration-600 delay-700 ${fading}`}>
        <p className="type-body">
          Computers used to feel like magic. As software ships faster than ever, care and craft often get left
          behind in the rush for velocity. I try to bring a bit of that feeling back by building thoughtful,
          reliable software across AI agents, embedded systems, and distributed systems.
        </p>
        <p className="type-body">
          I grew up in Toronto and recently finished Software Engineering at{' '}
          <Link href="https://www.yorku.ca/" target="_blank" rel="noopener noreferrer" className="accent-link">
            York University
          </Link>
          , after interning at{' '}
          <Link href="https://www.ericsson.com/" target="_blank" rel="noopener noreferrer" className="accent-link">
            Ericsson
          </Link>{' '}
          and{' '}
          <Link href="https://www.chatbase.co/" target="_blank" rel="noopener noreferrer" className="accent-link">
            Chatbase
          </Link>
          . When I&apos;m not building, I&apos;m usually trying new food, capturing random moments through
          photography, reading, watching films, maximizing gains through science-based lifting, or playing
          badminton and volleyball.
        </p>
        <p className="type-body">
          Currently open to full-time new grad software engineering roles. Feel free to reach out.
        </p>
      </div>

      <div
        className={`fade-reveal mt-5 flex flex-col items-start gap-3 transition-opacity duration-600 delay-700 sm:flex-row sm:items-center sm:gap-x-5 ${fading}`}
      >
        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label={copied ? 'Email copied to clipboard' : `Copy ${EMAIL}`}
          title={copied ? 'Copied' : 'Click to copy email'}
          className="email-box"
        >
          <span>{EMAIL}</span>
          {copied ? (
            <FiCheck className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <FiCopy className="h-3 w-3 opacity-75" aria-hidden="true" />
          )}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? 'Email copied to clipboard' : ''}
        </span>

        <ul aria-label="Social links" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {links.map(link => (
            <li key={link.label}>
              <Link
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="action-link"
              >
                <span>{link.label}</span>
                <FiArrowUpRight className="action-link-icon h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
