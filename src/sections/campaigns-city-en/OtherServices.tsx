import Image from 'next/image';

import Features, { features } from 'sections/campaigns-bangalore-en/Features';

/* Same cards minus the success-rate one; "Best in Class" is reworded. */
const getCityFeatures = (city: string) =>
  features
    .filter((feature) => feature.name !== 'High Success Rate')
    .map((feature) =>
      feature.name === 'Best in Class Facilities'
        ? {
            ...feature,
            name: 'Advanced Facilities',
            content: `Our IVF centre in ${city} is equipped to handle challenging cases with state of art technology at our disposal`,
          }
        : feature
    );

/* City-LP version of campaigns-bangalore-en/OtherServices: same layout, copy
 * without the "best IVF centre" award and success-rate claims. */
export default function OtherServices({ city }: { city: string }) {
  return (
    <div className='bg-white pb-16 pt-8'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='lg:text-center'>
          <h2 className='mt-5 text-center text-2xl font-bold leading-8 text-[#363636] underline sm:text-3xl'>
            What makes GarbhaGudi IVF Centre special?
          </h2>
        </div>

        <div className='mt-5 flex flex-col gap-1.5 text-center'>
          {/* Same infographic as the ad-channel pages. It still shows "High Success
           * Rate" — kept on purpose (business call), unlike the page copy. */}
          <Image
            quality={85}
            src='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms75xwflh0uw07pn7azbdz58'
            alt='Banner Image'
            width={730}
            height={420}
            sizes='(min-width: 1024px) 730px, 100vw'
            className='mx-auto h-auto w-full object-contain lg:w-3/5'
          />
          <strong>IVF centre in {city}</strong>
          <p className='text-justify'>
            GarbhaGudi IVF Centre is trusted by thousands of couples and is your partner in the
            journey to parenthood. We provide advanced fertility treatments at an affordable price,
            helping make your dream of having a baby come true. Our transparent{' '}
            <strong>IVF cost in {city}</strong> and personalized care plans mean you get the right
            treatment without hidden expenses. If you’re searching for a reliable fertility centre
            close to you in {city}, GarbhaGudi brings compassionate doctors and world-class
            facilities together under one roof. Begin your journey today with GarbhaGudi – where
            hope meets happiness.
          </p>
        </div>
        <Features items={getCityFeatures(city)} centered />
        <div className='mx-auto mt-6 max-w-4xl'>
          <div className='mx-auto max-w-3xl py-6 text-center font-bold'>
            <h3 className='text-2xl font-bold text-[#363636] sm:text-3xl'>
              Trusted by over{' '}
              <span className='bg-gradient-to-r from-brandPink to-brandPurpleDark bg-clip-text text-transparent'>
                15000+ couples{' '}
              </span>
              across the world for over{' '}
              <span className='bg-gradient-to-r from-brandPink to-brandPurpleDark bg-clip-text text-transparent'>
                15 Years{' '}
              </span>
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}
