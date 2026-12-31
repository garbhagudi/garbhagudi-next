import Link from 'next/link';

const Overview = () => {
  return (
    <div>
      <div>
        <h2 className='py-4 font-heading text-2xl font-bold text-gray-800 underline dark:text-gray-200'>
          Overview
        </h2>
        <p className='font-lexend text-gray-800 dark:text-gray-200'>
          Welcome to the{' '}
          <Link href='/' className='text-gg-500 underline'>
            GarbhaGudi IVF Centre
          </Link>{' '}
          Media Kit. Journalists, content creators and partners will find our mission, our story
          since 2011, our key personnel, and our logos, fonts and brand guidelines in one place.
        </p>
        <h3 className='py-4 font-heading text-2xl font-bold text-gray-800 underline dark:text-gray-200'>
          Purpose
        </h3>
        <p className='font-lexend text-gray-800 dark:text-gray-200'>
          Use this kit to write about GarbhaGudi IVF Centre accurately: who we are, what we value
          and the reproductive health services we provide. Please check any figure or medical
          statement with us before you publish it.
        </p>
        <p className='pt-4 font-lexend text-gray-800 dark:text-gray-200'>
          We encourage you to explore each section, and we remain available for any additional
          information or media inquiries. Thank you for your interest in GarbhaGudi IVF Centre.
        </p>
      </div>
    </div>
  );
};

export default Overview;
