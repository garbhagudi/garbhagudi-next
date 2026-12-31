import React from 'react';
import Link from 'next/link';
import Paripoorna from 'sections/home/paripoorna';

const column = 'lg:row-start-1 lg:flex lg:flex-col';
const cta =
  'rounded-md bg-gg-500 px-3 py-2 text-sm font-bold text-white hover:bg-gg-600 dark:bg-gg-400 dark:text-gray-800 dark:hover:bg-gg-500';

const Hero = () => {
  return (
    <main className='my-8 bg-white dark:bg-gray-800 sm:mt-8'>
      {/* Mobile: Paripoorna first, stacked. Desktop: Experience the Joy left, Paripoorna right. */}
      <div className='mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2'>
        <Paripoorna className={`${column} lg:col-start-2`} />
        <div className={`${column} text-center lg:col-start-1 lg:text-left`}>
          <div>
            <div className='font-heading text-4xl font-extrabold tracking-tight text-gray-800 dark:text-gray-200 max-sm:text-3xl sm:leading-none lg:text-5xl'>
              <span className='md:block'>Your IVF plan and cost,</span>{' '}
              <span className='text-gg-500 dark:text-gg-400 md:mt-2 md:block'>
                explained in full before you begin.
              </span>
            </div>
            <div className='text-md mt-2 text-right font-content font-bold text-gray-800 dark:text-gray-200'>
              ...with the{' '}
              <h1 className='inline-block'>IVF and Fertility Care in Bangalore, Since 2011</h1>
            </div>
          </div>
          <div className='mt-6'>
            Founded in 2011 by Dr Asha S Vijay (MBBS, DNB (OBG), DGO, PGD-RM&E) and a team of
            healthcare entrepreneurs, GarbhaGudi IVF Centre brings fertility specialists,
            embryologists, andrologists, yoga therapists and a psychiatric consultant under one
            roof, so every part of your care is planned together.
            <h2 className='mt-5 font-content text-base font-semibold text-gray-800 dark:text-gray-200'>
              Recognition for GarbhaGudi IVF Centre
            </h2>
          </div>
          <div className='flex flex-wrap items-start justify-center gap-3 pt-6 lg:mt-auto lg:justify-start'>
            <Link href={'/about/awards-and-accolades'} className={cta}>
              View Awards and Accolades
            </Link>
            <Link href={'/gg-care'} className={cta}>
              Connect Now
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Hero;
