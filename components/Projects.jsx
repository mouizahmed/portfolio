import React, { useState } from 'react';
import Project from './Project';

const projects = [
  {
    id: 'workframe',
    name: 'Workframe',
    subtitle: 'Truthful AI Resume Tailoring',
    period: 'Nov 2026 – Present',
    kind: 'SaaS',
    projectLink: 'https://getworkframe.com',
    projectLinkLabel: 'getworkframe.com',
    tags: ['TypeScript', 'Next.js', 'PostgreSQL', 'pg-boss', 'Stripe', 'Docker'],
    description:
      'Tailors resumes to job postings without making anything up, pairing a live PDF editor and keyword-match scoring with a job board indexing 1.2M+ active roles across 28k+ companies. Every suggested edit is checked against the original resume with rule-based guards and a second reviewer model, backed by a synthetic eval suite hitting 99% fabrication detection and 100% extraction recall.',
    videoSrc: '/workframe-hero.mp4',
    videoPoster: '/workframe-poster.png',
    videoSrcLight: '/workframe-hero-light.mp4',
    videoPosterLight: '/workframe-poster-light.png',
  },
  {
    id: 'hutch',
    name: 'Hutch',
    subtitle: 'Isolated Computers for Coding Agents',
    period: 'Oct 2026 – Present',
    kind: 'Open Source',
    projectLink: 'https://usehutch.dev',
    projectLinkLabel: 'usehutch.dev',
    tags: ['Go', 'Firecracker', 'gVisor', 'KVM', 'S3', 'SQLite', 'mTLS'],
    description:
      'Gives every coding agent its own Firecracker microVM or gVisor sandbox on Linux machines you control, managed over mTLS from a CLI and terminal UI. Boxes fork copy-on-write from warm memory and disk snapshots, restoring 10 clones in 272 ms and packing 45 idle agents onto 4 vCPU and 8 GB of RAM, while keeping credentials behind a host proxy and backing up incrementally to S3.',
    videoSrc: '',
    videoPoster: '',
    imageSrc: '/hutch-tui.png',
    imageAlt: 'Hutch terminal UI managing coding agent boxes across machines',
    imageWidth: 3200,
    imageHeight: 1920,
  },
  {
    id: 'continuumfs',
    name: 'ContinuumFS',
    subtitle: 'Branchable Cloud Filesystem',
    period: 'Sep 2026 – Present',
    kind: 'Open Source',
    projectLink: 'https://github.com/mouizahmed/continuumFS',
    projectLinkLabel: 'continuumFS',
    tags: ['Rust', 'FUSE', 'S3', 'Cloudflare R2'],
    description:
      'A Linux FUSE filesystem that gives entire workspaces Git-style branches backed directly by S3-compatible object storage, with no metadata server or database. Content-defined chunking and batched uploads make a 1 MB edit to a 10 GB file 260x faster than Git LFS, cut commit times 7x from 110s to 15s, and let online garbage collection reclaim 90% of storage while mounts coordinate via S3 conditional writes.',
    videoSrc: '/ctm-demo.mp4',
    videoPoster: '/ctm-poster.png',
    videoSrcLight: '/ctm-demo-light.mp4',
    videoPosterLight: '/ctm-poster-light.png',
  },
  {
    id: 'ratethatclass',
    name: 'RateThatClass',
    subtitle: 'Course Reviews Web Application',
    period: 'Feb 2025 – Jun 2025',
    kind: 'Web Application',
    projectLink: 'https://github.com/mouizahmed/ratethatclass',
    projectLinkLabel: 'ratethatclass.com',
    tags: ['Next.js', 'React', 'Node.js', 'Express', 'Python', 'PostgreSQL', 'Docker'],
    description:
      'An anonymous university course review platform with instant search, structured ratings, community voting, and moderation, reaching 200+ users and 100+ reviews at peak usage. Powered by 11 custom university scrapers that normalized 60,038 courses into a single PostgreSQL catalog.',
    videoSrc: '',
    videoPoster: '',
    imageSrc: '/ratethatclass-home.png',
    imageAlt: 'RateThatClass homepage',
    imageWidth: 1920,
    imageHeight: 1080,
  },
];

const Projects = ({ fading = 'opacity-100 ease-in', baseDelay = 1240 }) => {
  const [openRows, setOpenRows] = useState({ workframe: true });

  const toggleRow = id => {
    setOpenRows(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <h2
        id="projects-heading"
        className={`fade-reveal type-section mb-3 transition-opacity duration-600 ${fading}`}
        style={{ transitionDelay: `${baseDelay}ms` }}
      >
        Projects
      </h2>
      <ol className="xp-list">
        {projects.map((project, index) => (
          <li
            key={project.id}
            className={`fade-reveal transition-opacity duration-600 ${fading}`}
            style={{ transitionDelay: `${baseDelay + (index + 1) * 70}ms` }}
          >
            <Project
              {...project}
              open={!!openRows[project.id]}
              onToggle={() => toggleRow(project.id)}
            />
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Projects;
