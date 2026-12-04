import React from 'react';

const schools = [
  {
    id: 'york-university-beng',
    degree: 'B.Eng. Software Engineering',
    school: 'York University',
    logo: '/yorku.png',
    logoClassName: 'h-full w-full object-cover',
    period: 'Sep 2020 – Oct 2026',
  },
];

const Education = ({ fading = 'opacity-100 ease-in', baseDelay = 1100 }) => {
  return (
    <section id="education" aria-labelledby="education-heading">
      <h2
        id="education-heading"
        className={`fade-reveal type-section mb-3 transition-opacity duration-600 ${fading}`}
        style={{ transitionDelay: `${baseDelay}ms` }}
      >
        Education
      </h2>
      <ol className="xp-list">
        {schools.map((item, index) => (
          <li
            key={item.id}
            className={`xp-item fade-reveal transition-opacity duration-600 ${fading}`}
            style={{ transitionDelay: `${baseDelay + (index + 1) * 70}ms` }}
          >
            <div className="grid grid-cols-[36px_1fr] items-start gap-[14px] px-3 py-2.5 sm:items-center">
              <span className="xp-logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.logo}
                  alt={`${item.school} logo`}
                  width={36}
                  height={36}
                  loading="lazy"
                  className={item.logoClassName}
                />
              </span>

              <div className="min-w-0">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="type-item-title min-w-0">{item.degree}</h3>
                  <span className="type-item-meta hidden shrink-0 text-[12px] leading-none whitespace-nowrap tabular-nums sm:inline">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 text-[12.5px] text-[#525260] dark:text-[#b4abc9]">
                  {item.school}
                </p>
                <p className="type-item-meta mt-0.5 text-[11.5px] tabular-nums sm:hidden">
                  {item.period}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Education;
