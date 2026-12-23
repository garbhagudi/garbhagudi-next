import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Banner = ({ branchTitle }) => {
  const path = usePathname();
  return (
    <div>
      <div className='relative shadow-2xl'>
        <Image
          quality={85}
          src='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8vb8pz586107pldfljrjaq'
          alt='GarbhaGudi IVF Centre, locations'
          aria-hidden='true'
          fill
          priority
          sizes='100vw'
          className='object-cover object-right sm:object-center'
        />
        <div className='relative h-full w-full bg-gradient-to-r from-white to-transparent py-6 dark:from-gray-800 dark:to-gray-800/10'>
          <div className='mx-auto flex h-[50vh] max-w-5xl items-center'>
            <div className='absolute z-10'>
              <div className='mx-auto w-full px-3 text-center text-base text-gray-800 dark:text-gray-200 md:max-w-lg md:text-left'>
                <span className='font-heading text-3xl font-bold leading-tight lg:text-4xl'>
                  Welcome to GarbhaGudi{' '}
                </span>
                <h1 className='font-heading text-3xl font-bold leading-tight lg:text-4xl'>
                  {' '}
                  GarbhaGudi IVF Centres in Bangalore, Davanagere and Hosur
                  {branchTitle && <span className='text-brandPink'> in {branchTitle}</span>}
                </h1>
                <h3 className='mt-4 font-content font-semibold leading-7 text-gray-800 dark:text-gray-200'>
                  Fertility specialists, embryologists and andrologists in one team, at 10
                  GarbhaGudi IVF Centres across Karnataka and Tamil Nadu.
                </h3>
              </div>
              <div className='text-center lg:px-3 lg:text-left'>
                <button className='mt-4 rounded-lg bg-gg-500 px-4 py-2 font-content font-semibold text-white hover:bg-gg-400 dark:bg-gray-500 dark:hover:bg-gg-400'>
                  <Link href={`/contact/enquiry?pageVisit=${path}`}>Contact Us</Link>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
