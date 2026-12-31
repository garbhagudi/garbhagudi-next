import Link from 'next/link';

const Banner = () => {
  return (
    <div>
      <div className='flex flex-col items-center justify-center py-5 text-gray-800 dark:text-gray-200'>
        <div className='w-full text-center md:w-11/12 lg:w-3/4'>
          <div className='font-heading text-xl font-bold xl:text-2xl'>
            Experience the hope of starting a family with{' '}
            <h1 className='inline-block'>IUI treatment in Bangalore</h1>
          </div>
          <div className='mt-4 font-content text-base font-semibold'>
            IUI in Bangalore, planned around your reports and explained at every step.
          </div>
          <div className='pt-5 font-content text-base'>
            Considering IUI treatment in Bangalore? At GarbhaGudi IVF Centre, our
            <Link href={'/fertility-experts '} className='text-brandPink hover:underline'>
              fertility specialists
            </Link>{' '}
            checks whether IUI suits you, times each step of your cycle and explains what happens
            and why. Our doctor will explain the risks and whether IUI is right for you.
          </div>
        </div>
        <Link
          href='/contact/enquiry'
          className='mt-5 rounded-lg bg-gg-500 px-3 py-2 font-content text-lg font-semibold text-white hover:bg-gg-400 dark:bg-gray-500 dark:hover:bg-gg-500'
        >
          Consult Now
        </Link>
      </div>
    </div>
  );
};

export default Banner;
