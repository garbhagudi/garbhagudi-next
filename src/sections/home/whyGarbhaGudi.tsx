import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const WhyGG = () => {
  return (
    <div className='bg-gradient-to-br from-brandPink5 via-gray-100 to-brandPink5 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800'>
      <div className='container mx-auto px-6 pb-1 pt-10 lg:pb-10 lg:pt-16'>
        <section className='mb-16 text-gray-800'>
          <div className='shadow-3xl block rounded-lg bg-white drop-shadow-2xl dark:bg-gray-800'>
            <div className='flex flex-wrap items-center'>
              <div className='flex lg:w-6/12 xl:w-4/12'>
                <Image
                  quality={85}
                  width={500}
                  height={500}
                  src='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms7ai6ni08vi08pkegct0cz2'
                  alt='Why choose garbhagudi as the Best IVF Centre in Bangalore'
                  className='w-full rounded-t-lg lg:rounded-bl-lg lg:rounded-tr-none'
                />
              </div>
              <div className='w-full shrink-0 grow-0 basis-auto lg:w-6/12 xl:w-8/12'>
                <div className='px-6 py-12 md:px-12'>
                  <h2 className='mb-4 text-left font-heading text-2xl font-bold text-gray-800 dark:text-gray-200 lg:text-center'>
                    Why Couples Choose GarbhaGudi IVF Centre
                  </h2>
                  <p className='mb-6 font-content text-gray-800 dark:text-gray-200'>
                    Couples in Bangalore have come to{' '}
                    <Link href={'/'} className='text-gg-500 hover:underline dark:text-gg-400'>
                      GarbhaGudi IVF Centre
                    </Link>{' '}
                    since 2011 for fertility care that is detailed and personal. You get a dedicated
                    team of fertility specialists, fees explained upfront, and support for your mind
                    as well as your body, with nutrition counselling and stress management alongside
                    medical treatment. .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default WhyGG;
