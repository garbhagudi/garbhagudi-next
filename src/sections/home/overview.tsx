import React from 'react';
import Image from 'next/image';
// import Link from 'next/link';

const Overview = () => {
  return (
    <div className='relative bg-white dark:bg-gray-800'>
      <div className='mt-10 md:mt-0 lg:mx-auto lg:grid lg:max-w-7xl lg:grid-cols-2 lg:items-start lg:gap-24 lg:px-8'>
        <div className='relative sm:py-16 lg:py-0'>
          <div
            aria-hidden='true'
            className='hidden lg:absolute lg:inset-y-0 lg:right-0 lg:block lg:w-screen'
          >
            <div className='absolute inset-y-0 right-1/2 w-full rounded-r-3xl bg-gray-50 dark:bg-gray-700 lg:right-72' />
            <svg
              className='absolute left-1/2 top-8 -ml-3 lg:-right-8 lg:left-auto lg:top-12'
              width={404}
              height={392}
              fill='none'
              viewBox='0 0 404 392'
            >
              <defs>
                <pattern
                  id='02f20b47-fd69-4224-a62a-4c9de5c763f7'
                  x={0}
                  y={0}
                  width={20}
                  height={20}
                  patternUnits='userSpaceOnUse'
                >
                  <rect
                    x={0}
                    y={0}
                    width={4}
                    height={4}
                    className='text-gray-200 dark:text-gray-500'
                    fill='currentColor'
                  />
                </pattern>
              </defs>
              <rect width={404} height={392} fill='url(#02f20b47-fd69-4224-a62a-4c9de5c763f7)' />
            </svg>
          </div>
          <div className='relative mx-auto max-w-md px-4 sm:max-w-3xl sm:px-6 lg:max-w-none lg:px-0 lg:py-20'>
            <div className='relative overflow-hidden rounded-2xl pb-10 pt-64 shadow-xl'>
              <Image
                quality={85}
                className='absolute inset-0 h-full w-full object-cover'
                src='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms7ai6lj08v608pknr66yszg'
                alt='Dr Asha S Vijay - IVF Specialist in Bangalore'
                width={600}
                height={600}
              />
              <div className='absolute inset-0 bg-gray-200 mix-blend-multiply' />
              <div className='absolute inset-0 bg-gradient-to-t from-brandPink via-gray-400 mix-blend-multiply dark:from-gray-700' />
              <div className='relative px-8'>
                <blockquote className='mt-8'>
                  <div className='relative text-lg font-medium text-white md:flex-grow'>
                    <svg
                      className='absolute left-0 top-0 h-8 w-8 -translate-x-3 -translate-y-2 transform text-brandPink'
                      fill='currentColor'
                      viewBox='0 0 32 32'
                      aria-hidden='true'
                    >
                      <path d='M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z' />
                    </svg>
                    <p className='relative font-content text-sm font-semibold italic'>
                      Fertility treatment asks a lot of a couple. At GarbhaGudi IVF centre, our
                      fertility doctors, embryologists and staff plan each step together and explain
                      it in detail, so you can make every decision with full information.
                    </p>
                  </div>

                  <footer className='mt-4'>
                    <p className='font-content text-base font-semibold text-purple-300'>
                      Dr Asha S Vijay, Founder & Medical Director at GarbhaGudi
                    </p>
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </div>

        <div className='relative mx-auto max-w-md px-4 sm:max-w-3xl sm:px-6 lg:px-0'>
          <div className='pt-12 sm:pt-16 lg:pt-20'>
            <h2 className='font-heading text-3xl font-extrabold tracking-tight text-gray-800 dark:text-gray-200 sm:text-4xl lg:mt-10'>
              Welcome to GarbhaGudi IVF Centre, Bangalore
            </h2>
            <div className='mt-3 font-content text-base text-gray-800 dark:text-gray-200 sm:mt-5 sm:text-xl lg:text-lg xl:text-base'>
              <p className='text-md lg:text-lg'>
                Since 2011, GarbhaGudi IVF Centre fertility specialists, nurses and embryologists
                have cared for couples facing female and male infertility. Expect appropriate
                answers, quick responses and a team that treats you warmly at every visit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
