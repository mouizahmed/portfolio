import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { FiArrowUpRight, FiChevronDown } from 'react-icons/fi';

const Project = ({
  id,
  name,
  subtitle,
  period,
  kind,
  projectLink,
  projectLinkLabel,
  tags,
  description,
  videoSrc = '',
  videoPoster = '',
  videoSrcLight = '',
  videoPosterLight = '',
  imageSrc = '',
  imageAlt = '',
  imageWidth = 1280,
  imageHeight = 720,
  open = false,
  onToggle,
}) => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const videoRef = useRef(null);
  const panelId = `project-panel-${id}`;

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && resolvedTheme === 'light';
  const activeVideoSrc = isLight && videoSrcLight ? videoSrcLight : videoSrc;
  const activeVideoPoster = isLight && videoPosterLight ? videoPosterLight : videoPoster;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !activeVideoSrc) return;
    if (open) {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        video.play().catch(() => {});
      }
    } else {
      video.pause();
    }
  }, [open, activeVideoSrc]);

  const handleItemClick = ev => {
    if (ev.target.closest('a, button')) return;
    if (typeof window !== 'undefined' && window.getSelection()?.toString()) return;
    onToggle();
  };

  return (
    <article className="xp-item-interactive" onClick={handleItemClick}>
      <button
        type="button"
        className="proj-head"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="flex items-center justify-between gap-3">
          <span className="type-item-title min-w-0">{name}</span>
          <span className="inline-flex shrink-0 items-center gap-2.5">
            <span className="type-item-meta hidden text-[12px] leading-none whitespace-nowrap tabular-nums sm:inline">
              {period}
            </span>
            <span className="xp-chev" data-open={open}>
              <FiChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </span>
        </span>
        <span className="mt-0.5 block text-[12.5px] text-[#525260] dark:text-[#b4abc9]">
          {subtitle}
        </span>
        <span className="type-item-meta mt-0.5 block text-[11.5px] tabular-nums sm:hidden">
          {period}
        </span>
      </button>

      <div id={panelId} className="xp-body" data-open={open}>
        <div className="xp-body-inner">
          <div className="px-3 pb-3.5 pt-1">
            <p className="type-body">{description}</p>

            <div className="mt-3">
              {activeVideoSrc ? (
                <div className="demo-frame">
                  <video
                    key={activeVideoSrc}
                    ref={videoRef}
                    src={open ? activeVideoSrc : undefined}
                    poster={activeVideoPoster || undefined}
                    playsInline
                    muted
                    loop
                    preload="metadata"
                    className="block h-full w-full object-cover"
                  />
                </div>
              ) : imageSrc ? (
                <div className="w-full overflow-hidden border border-[#e6e5ef] bg-[#f8f8fb] dark:border-[#252331] dark:bg-[#16151d]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageSrc}
                    alt={imageAlt || `${name} preview`}
                    width={imageWidth}
                    height={imageHeight}
                    loading="lazy"
                    className="block h-auto w-full"
                  />
                </div>
              ) : (
                <div className="demo-frame">
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[12px] text-[#7c7c8c] dark:text-[#7c7591]">
                    <span>Demo video placeholder</span>
                    <span className="text-[11px] text-[#9b9bab] dark:text-[#5d5770]">16:9</span>
                  </div>
                </div>
              )}
            </div>

            {tags.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {tags.map(tag => (
                  <span key={tag} className="xp-skill">
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#737382] dark:text-[#867f9c]">
              <span>{kind}</span>
              {projectLink ? (
                <Link
                  href={projectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-link ml-auto text-[12px]"
                  onClick={ev => ev.stopPropagation()}
                >
                  <span>{projectLinkLabel}</span>
                  <FiArrowUpRight className="action-link-icon h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default Project;
