import React, { useState } from 'react';
import Link from 'next/link';
import { FiArrowUpRight, FiChevronDown } from 'react-icons/fi';

const jobs = [
  {
    id: 'yu-blueprint',
    role: 'Lead Software Engineer',
    org: 'YU Blueprint',
    logo: '/blueprint.jpg',
    logoClassName: 'h-full w-full object-cover',
    period: 'Sep 2025 – Apr 2026',
    duration: '8 mos',
    location: 'Toronto, ON',
    type: 'Contract Part-time',
    summary:
      'Led a 9-person student team building a WCAG 2.1 AA-compliant fraud prevention platform for the Gal Senior Care Foundation.',
    bullets: [
      'Architected and delivered the full-stack React, TypeScript, and NoSQL platform supporting 100+ concurrent users',
      'Standardized GitHub Actions CI/CD, automated Jest testing, and code review gates, cutting regression defects by 40%',
      'Translated stakeholder needs into PRDs, API specs, and data models, shipping 25+ features across 12 Agile sprints',
    ],
    skills: ['React', 'TypeScript', 'Node.js', 'NoSQL', 'GitHub Actions', 'Jest'],
    href: 'https://gsc-foundation.org/',
  },
  {
    id: 'ericsson',
    role: 'Software Engineer Intern',
    org: 'Ericsson',
    logo: '/ericsson.png',
    logoClassName: 'h-full w-full object-cover dark:invert',
    period: 'Sep 2023 – Aug 2024',
    duration: '1 yr',
    location: 'Ottawa, ON',
    type: 'Internship',
    summary:
      '5G radio software team: built automation, test infrastructure, and observability tooling for network nodes.',
    bullets: [
      'Automated off-peak cell and sector power management in Python, reducing radio energy use by 30%',
      'Built a Grafana, Prometheus, and Loki diagnostics platform automating 12+ CLI workflows across 200+ nodes, cutting fault diagnosis from 45 to 15 minutes for 30 engineers',
      'Re-engineered legacy Java verification tests into reusable abstractions, cutting test runtime by ~25%',
      'Onboarded and mentored a new intern across day-to-day workflows and code reviews',
    ],
    skills: ['Python', 'Java', 'Grafana', 'Prometheus', 'Loki', '5G'],
    href: 'https://www.ericsson.com/',
  },
  {
    id: 'chatbase',
    role: 'Software Engineer Intern',
    org: 'Chatbase',
    logo: '/chatbase.png',
    logoTileClassName: '!bg-[#09060f]',
    logoClassName: 'h-full w-full scale-[1.15] object-cover',
    period: 'May 2023 – Aug 2023',
    duration: '4 mos',
    location: 'Toronto, ON',
    type: 'Internship',
    summary:
      'Early engineering team: built integrations, data tooling, and support infrastructure for an AI chatbot platform.',
    bullets: [
      'Shipped production chatbot integrations for Shopify, Messenger, and Slack, connecting AI agents to store data, customer inboxes, and team workspaces',
      'Built automated CSV and JSON conversation exports with TypeScript and PostgreSQL, cutting customer reporting overhead by 30%',
      'Developed a React support portal integrated with the Zendesk API, reducing ticket resolution time by 50%',
    ],
    skills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Data Transformation'],
    href: 'https://www.chatbase.co/',
  },
  {
    id: 'york-university',
    role: 'Teaching Assistant',
    org: 'York University',
    logo: '/yorku.png',
    logoClassName: 'h-full w-full object-cover',
    period: 'Sep 2021 – Dec 2021',
    duration: '4 mos',
    location: 'Toronto, ON',
    type: 'Teaching',
    summary: 'ENG 1101: Renaissance Engineer 1 (Ethics, Communication & Problem Solving).',
    bullets: [
      'Led weekly tutorials and student pod discussions guiding first-year engineers through problem definition and open-ended design scenarios',
      'Evaluated ethics case studies, technical communication deliverables, and final projects under a competency-based specification grading model',
      'Mentored students on turning complex technical concepts into structured oral presentations and written reports',
    ],
    skills: ['ENG 1101', 'Specification Grading', 'Technical Communication'],
    href: 'https://www.yorku.ca/',
  },
];

const ExperienceRow = ({ job, open, onToggle, fading, delayMs }) => {
  const panelId = `xp-panel-${job.id}`;

  const handleItemClick = ev => {
    if (ev.target.closest('a, button, video')) return;
    if (typeof window !== 'undefined' && window.getSelection()?.toString()) return;
    onToggle();
  };

  return (
    <li
      className={`xp-item xp-item-interactive fade-reveal transition-opacity duration-600 ${fading}`}
      style={{ transitionDelay: `${delayMs}ms` }}
      onClick={handleItemClick}
    >
      <button
        type="button"
        className="xp-head"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className={`xp-logo ${job.logoTileClassName || ''}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={job.logo}
            alt={`${job.org} logo`}
            width={36}
            height={36}
            loading="lazy"
            className={job.logoClassName}
          />
        </span>

        <span className="min-w-0">
          <span className="flex items-center justify-between gap-3">
            <span className="type-item-title min-w-0">{job.role}</span>
            <span className="inline-flex shrink-0 items-center gap-2.5">
              <span className="type-item-meta hidden text-[12px] leading-none whitespace-nowrap tabular-nums sm:inline">
                {job.period}
              </span>
              <span className="xp-chev" data-open={open}>
                <FiChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </span>
          </span>
          <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[12.5px]">
            <span className="text-[#525260] dark:text-[#b4abc9]">{job.org}</span>
            <span className="text-[#8a8a99] dark:text-[#7c7591] tabular-nums">{job.duration}</span>
          </span>
          <span className="type-item-meta mt-0.5 block text-[11.5px] tabular-nums sm:hidden">
            {job.period}
          </span>
        </span>
      </button>

      <div id={panelId} className="xp-body" data-open={open}>
        <div className="xp-body-inner">
          <div className="pb-3.5 pl-3 pr-3 pt-1 sm:pl-[62px]">
            <p className="type-body">{job.summary}</p>
            {job.bullets?.length > 0 ? (
              <ul className="mt-2 space-y-1.5">
                {job.bullets.map(bullet => (
                  <li key={bullet} className="type-body flex gap-2">
                    <span
                      aria-hidden="true"
                      className="select-none text-[#8a8a99] dark:text-[#6f6885]"
                    >
                      •
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {job.skills.length > 0 ? (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {job.skills.map(skill => (
                  <span key={skill} className="xp-skill">
                    {skill}
                  </span>
                ))}
              </div>
            ) : null}
            <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#737382] dark:text-[#867f9c]">
              <span>{job.location}</span>
              <span aria-hidden="true">·</span>
              <span>{job.type}</span>
              {job.href ? (
                <Link
                  href={job.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-link ml-auto text-[12px]"
                  onClick={ev => ev.stopPropagation()}
                >
                  <span>Visit</span>
                  <FiArrowUpRight className="action-link-icon h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};

const Experience = ({ fading = 'opacity-100 ease-in', baseDelay = 750 }) => {
  const [openRows, setOpenRows] = useState({});

  const toggleRow = id => {
    setOpenRows(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" aria-labelledby="experience-heading">
      <h2
        id="experience-heading"
        className={`fade-reveal type-section mb-3 transition-opacity duration-600 ${fading}`}
        style={{ transitionDelay: `${baseDelay}ms` }}
      >
        Experience
      </h2>
      <ol className="xp-list">
        {jobs.map((job, index) => (
          <ExperienceRow
            key={job.id}
            job={job}
            open={!!openRows[job.id]}
            onToggle={() => toggleRow(job.id)}
            fading={fading}
            delayMs={baseDelay + (index + 1) * 70}
          />
        ))}
      </ol>
    </section>
  );
};

export default Experience;
