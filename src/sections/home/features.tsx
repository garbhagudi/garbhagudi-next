import React from 'react';
import Link from 'next/link';
import { CiPercent, CiMedicalCase, CiBank } from 'react-icons/ci';
import { BsCurrencyRupee } from 'react-icons/bs';
import { GiMeditation } from 'react-icons/gi';
import { ImLab } from 'react-icons/im';

const features = [
  {
    id: 1,
    name: 'A Plan Built According Your Medical  Reports',
    icon: <CiPercent />,
    content: 'GarbhaGudi has one of the highest IVF treatments success rates in the industry.',
    link: '/features/success-rates-of-ivf',
    imgAlt: 'Treatment planning at GarbhaGudi IVF Centre',
  },
  {
    id: 2,
    name: 'Specialists for Every Part of Your Care',
    icon: <CiMedicalCase />,
    content:
      'Team of fertility specialists like gynecologists, embryologists, technicians and staff to help you conceive.',
    link: '/fertility-experts',
    imgAlt: 'GarbhaGudi IVF Centre fertility specialists',
  },
  {
    id: 3,
    name: 'Know Your Treatment Costs Before You Begin',
    icon: <BsCurrencyRupee />,
    content:
      'Every inclusion is explained at your first consultation, before you commit to anything.',
    link: '/features/affordable-treatments',
    imgAlt: 'IVF laboratory at GarbhaGudi IVF Centre',
  },
  {
    id: 4,
    name: 'Pay in Monthly Instalments',
    icon: <CiBank />,
    content:
      'EMI options are available for selected treatments. Our counsellor explains the terms at your consultation.',
    link: '/features/financing-options',
    imgAlt: 'Laboratory equipment at GarbhaGudi IVF Centre',
  },
  {
    id: 5,
    name: 'Holistic Approach',
    icon: <GiMeditation />,
    content:
      'At GarbhaGudi we are committed to Treating infertility through the holistic mind-body-soul programs.',
    link: '/features/holistic-approach',
    imgAlt: 'Why couples choose GarbhaGudi IVF Centre in Bangalore',
  },
  {
    id: 6,
    name: 'Scans, Tests and Lab Under One Roof',
    icon: <ImLab />,
    content:
      'Your scans, tests and embryology lab work happen in-house, so your reports and treatment stay in one place.',
    link: '/features/best-in-class-facilities',
    imgAlt: 'IVF treatment at GarbhaGudi IVF Centre, Bangalore',
  },
];

const Features = () => {
  return (
    <div className='sm:py-18 relative bg-white py-8 dark:bg-gray-800' id='features'>
      <div className='mx-auto max-w-md px-4 text-center sm:max-w-3xl sm:px-6 lg:max-w-7xl lg:px-8'>
        <h2 className='mt-2 font-heading text-3xl font-extrabold tracking-tight text-gray-800 dark:text-gray-200 sm:text-4xl'>
          Our Versatile Approach
        </h2>
        <p className='text-md mx-auto mt-5 max-w-prose font-content text-gray-800 dark:text-gray-200'>
          At GarbhaGudi, we understand that fertility treatments can be mentally and physically
          stressful. We are always committed to providing a world of options and bringing a new ray
          of hope to many who are trying to conceive. So, you can expect:
        </p>
        <div className='mt-8'>
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            {features.map((feature) => (
              <Link href={feature.link} key={feature.id} passHref className='group h-full'>
                <div className='group mx-auto h-full max-w-sm pt-3'>
                  <div className='shadow-3xl h-full overflow-hidden rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-2xl'>
                    <div className='grid h-full grid-cols-6'>
                      <div className='col-span-1 flex h-full items-center justify-center bg-gg-500 dark:bg-gray-600 dark:group-hover:bg-gg-500'>
                        <div className='text-4xl font-bold text-white'>{feature.icon}</div>
                      </div>
                      <div className='col-span-5 flex flex-col rounded-br-lg rounded-tr-lg border-2 border-gg-500 px-2 dark:border-gray-600 dark:group-hover:border-gg-500'>
                        <h3 className='mt-3 font-heading text-base font-semibold tracking-tight text-gray-800 dark:text-gray-200'>
                          {feature.name}
                        </h3>
                        <p className='mt-2 pb-3 font-content text-sm font-normal text-gray-800 antialiased dark:text-gray-200'>
                          {feature.content}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
