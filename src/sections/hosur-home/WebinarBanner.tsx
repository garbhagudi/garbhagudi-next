import { getImageProps } from 'next/image';
import { useEffect, useRef } from 'react';
import WebinarForm from './WebinarForm';

const BANNER_ALT = 'Pregnancy Planning: The Science Behind Fertility - Online Awareness Session';

const LANDSCAPE = {
  src: 'https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cmx77upnd156107png66ac909',
  width: 3556,
  height: 1862,
};

const PORTRAIT = {
  src: 'https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cmx5ri8592i2b06pfs9kagwfg',
  width: 1601,
  height: 2000,
};

const WebinarBannerImage = () => {
  const common = { alt: BANNER_ALT, priority: true, quality: 85, fetchPriority: 'high' as const };
  const { props: landscape } = getImageProps({
    ...common,
    ...LANDSCAPE,
    sizes:
      '(min-width: 1280px) calc(100vw - 440px), (min-width: 1024px) calc(100vw - 400px), 100vw',
  });
  const { props: portrait } = getImageProps({ ...common, ...PORTRAIT, sizes: '100vw' });

  return (
    <picture className='w-full'>
      <source
        media='(min-width: 768px)'
        srcSet={landscape.srcSet}
        sizes={landscape.sizes}
        width={landscape.width}
        height={landscape.height}
      />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...portrait} className='block h-auto w-full' />
    </picture>
  );
};

const WebinarBanner = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const sync = () =>
      el.style.setProperty(
        '--header-h',
        `${Math.round(el.getBoundingClientRect().top + window.scrollY)}px`
      );
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(document.body);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className='grid min-h-[calc(100svh-var(--header-h,84px))] grid-cols-1 grid-rows-[auto_1fr] lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_400px] lg:grid-rows-[auto] xl:grid-cols-[minmax(0,1fr)_440px]'
    >
      <div className='flex items-center bg-white'>
        <WebinarBannerImage />
      </div>
      <div
        id='leadForm'
        className='flex scroll-mt-24 flex-col items-center justify-center bg-[#005e7e] px-2 py-8 lg:py-6'
      >
        <WebinarForm variant='banner' title='Register for the Webinar' />
      </div>
    </div>
  );
};

export default WebinarBanner;
