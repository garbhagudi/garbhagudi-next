import React from 'react';
import Image from 'next/image';
// import Link from 'next/link';

const metrics = [
  {
    id: 2,
    stat: '',
    emphasis: 'Fertility awareness camps in the community',
  },
  {
    id: 3,
    stat: '10',
    emphasis: 'Infertility Centres in Karnataka and Tamil Nadu',
  },
];

const Stat = () => {
  return (
    <div className='relative mx-auto bg-white dark:bg-gray-800'>
      <div className='absolute bottom-0 h-80 w-full xl:inset-0 xl:h-full'>
        <div className='h-full w-full xl:grid xl:grid-cols-2'>
          <div className='h-full xl:relative xl:col-start-2'>
            <Image
              quality={85}
              className='h-full w-full object-cover opacity-70 xl:absolute xl:inset-0'
              src='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms7ai6m708va08pkgt5xrll1'
              alt='Successful IVF Treatment In Banglore'
              height={1024}
              width={1024}
              loading='lazy'
            />
            <div
              aria-hidden='true'
              className='absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white to-transparent dark:from-gray-800 xl:inset-y-0 xl:left-0 xl:h-full xl:w-32 xl:bg-gradient-to-r'
            />
          </div>
        </div>
      </div>
      <div className='mx-auto max-w-4xl px-4 sm:px-6 lg:max-w-7xl lg:px-8 xl:grid xl:grid-flow-col-dense xl:grid-cols-2 xl:gap-x-8'>
        <div className='relative pb-64 pt-12 sm:pb-64 sm:pt-24 xl:col-start-1 xl:pb-24'>
          <p className='mt-3 font-heading text-3xl font-extrabold text-gray-800 dark:text-gray-200'>
            How We Support You
          </p>
          <p className='mt-5 font-content text-lg text-gray-800 dark:text-gray-200'>
            From diagnosis to treatment and follow-up, we stay with you at every stage. Alongside
            medical care, here is what that looks like:
          </p>
          <div className='mt-12 flex flex-col gap-x-6 gap-y-8'>
            {metrics.map((item) => (
              <p key={item.id}>
                {item?.stat && (
                  <span className='block font-heading text-2xl font-bold text-gray-800 dark:text-gray-200'>
                    {item.stat}
                  </span>
                )}
                <span className='mt-1 block text-base text-gray-800 dark:text-gray-200'>
                  <span className='font-content font-medium text-gray-800 dark:text-gray-200'>
                    {item.emphasis}
                  </span>{' '}
                </span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Stat;
