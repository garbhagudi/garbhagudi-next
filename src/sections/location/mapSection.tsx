'use client';

import Link from 'next/link';
import { RichText } from '@graphcms/rich-text-react-renderer';
import Image from 'next/image';
import { useState } from 'react';
import type { RichTextContent } from '@graphcms/rich-text-types';
import baseRichTextRenderers from 'components/richTextRenderers';
import RichTextImage from 'components/RichTextImage';

interface MapSectionProps {
  maplink: string;
  address: string;
  phone?: string;
  branchManagerPhone?: string;
  description: RichTextContent;
  doctors: {
    id: string;
    image: {
      url: string;
    };
    imageUrl: string;
    name: string;
    designation: string;
    slug: string;
  }[];
  title: string;
  areasDescription?: RichTextContent;
  areasServed?: {
    raw: RichTextContent;
  };
}

// Hygraph values may carry a trunk 0 after the country code ("+91 088800 00909"),
// which must be dropped for the tel: link to dial correctly.
const toTelHref = (phone: string) => {
  const digits = phone.replace(/\D/g, '').replace(/^910/, '91');
  return `tel:+${digits}`;
};

const MapSection = ({
  maplink,
  address,
  phone,
  branchManagerPhone,
  description,
  doctors,
  title,
  areasDescription,
  areasServed,
}: MapSectionProps) => {
  const [showFullText, setShowFullText] = useState(false);
  const phoneNumber = phone?.trim();
  const branchManagerNumber = branchManagerPhone?.trim().replace(/\s+/g, ' ');

  return (
    <div className='px-3'>
      <div className='body-font relative mx-auto max-w-7xl text-gray-600'>
        <div className='inset-0 flex flex-wrap py-6 lg:flex-nowrap'>
          {/* Map Iframe */}
          <div className='relative flex h-[42rem] w-full items-end justify-start overflow-hidden rounded-lg border-2 border-brandPurpleDark bg-gray-300 p-2 md:ml-auto lg:w-1/2 lg:p-10'>
            <iframe
              width='100%'
              height='100%'
              className='absolute inset-0 dark:brightness-75 dark:contrast-150 dark:grayscale dark:invert'
              loading='lazy'
              title='map'
              src={maplink}
            ></iframe>

            {/* Address & Contact Info */}
            <div className='shadow-3xl relative flex flex-wrap rounded-3xl bg-white py-6 dark:bg-gray-800'>
              <div className='px-6 lg:w-1/2'>
                <div className='title-font font-qs text-xs font-semibold tracking-widest text-gray-800 dark:text-gray-200'>
                  ADDRESS
                </div>
                <p className='mt-1 font-content text-sm text-gray-800 dark:text-gray-200'>
                  {address}
                </p>
              </div>
              <div className='mt-4 px-6 lg:mt-0 lg:w-1/2'>
                <div className='font-qs text-xs font-semibold tracking-widest text-gray-800 dark:text-gray-200'>
                  EMAIL
                </div>
                <div className='leading-relaxed'>
                  <Link
                    href='mailto:dreams@garbhagudi.com'
                    className='font-qs text-sm text-brandPink'
                  >
                    dreams@garbhagudi.com
                  </Link>
                </div>
                {phoneNumber && (
                  <>
                    <div className='mt-4 font-qs text-xs font-semibold tracking-widest text-gray-800 dark:text-gray-200'>
                      PHONE
                    </div>
                    <p className='font-qs text-sm leading-relaxed text-gray-800 dark:text-gray-200'>
                      <Link href={toTelHref(phoneNumber)}>{phoneNumber}</Link>
                    </p>
                  </>
                )}
                {branchManagerNumber && (
                  <>
                    <div className='mt-4 font-qs text-xs font-semibold tracking-widest text-gray-800 dark:text-gray-200'>
                      BRANCH MANAGER
                    </div>
                    <p className='font-qs text-sm leading-relaxed text-gray-800 dark:text-gray-200'>
                      <Link href={toTelHref(branchManagerNumber)}>{branchManagerNumber}</Link>
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className='flex flex-col items-center px-6 font-content text-gray-800 dark:text-gray-200 lg:w-1/2'>
            <h2 className='py-3 font-heading text-xl font-bold lg:text-2xl'>
              {/* GarbhaGudi IVF Centre, {title} */}
              Garbhagudi - Best IVF Centre in {title}
            </h2>

            <div
              className={`relative w-full text-justify transition-all duration-500 ease-in-out ${
                showFullText ? 'max-h-full' : 'max-h-[580px] overflow-hidden'
              }`}
            >
              <RichText
                content={description}
                renderers={{
                  ...baseRichTextRenderers,
                }}
              />

              {!showFullText && (
                <div className='pointer-events-none absolute bottom-0 left-0 h-24 w-full bg-gradient-to-t from-white to-transparent dark:from-gray-900'></div>
              )}
            </div>

            <button
              onClick={() => setShowFullText(!showFullText)}
              className='mt-4 text-sm font-semibold text-brandPink transition hover:underline'
            >
              {showFullText ? 'Show Less' : 'Read More'}
            </button>
          </div>
        </div>

        {/* Areas Served */}
        {areasServed && (
          <div className='w-full py-6 md:py-8 lg:py-12'>
            <h3 className='py-3 font-heading text-xl font-bold text-gray-800 dark:text-gray-200 md:text-2xl lg:text-3xl'>
              Areas Served by Our {title} IVF Centre
            </h3>
            {areasDescription && (
              <div className='mb-4 font-content text-gray-700 dark:text-gray-300 md:mb-6 md:text-base'>
                <RichText
                  content={areasDescription}
                  renderers={{
                    ...baseRichTextRenderers,
                  }}
                />
              </div>
            )}
            {areasServed && (
              <div className='w-full overflow-x-auto'>
                <div className='w-full overflow-hidden rounded-2xl border border-gray-300 dark:border-gray-600'>
                  <RichText
                    content={areasServed?.raw}
                    renderers={{
                      img: (props) => <RichTextImage {...props} />,
                      table: ({ children }) => (
                        <table className='w-full min-w-full border-collapse text-xs md:text-sm lg:text-base'>
                          {children}
                        </table>
                      ),

                      table_row: ({ children }) => (
                        <tr className='border-b border-gray-300 even:bg-gray-50 dark:border-gray-600 dark:even:bg-gray-700'>
                          {children}
                        </tr>
                      ),

                      table_cell: ({ children }) => (
                        <td className='border-r border-gray-300 px-4 py-4 font-content text-gray-800 last:border-r-0 dark:border-gray-600 dark:text-gray-200'>
                          {children}
                        </td>
                      ),

                      p: ({ children }) => <span className='m-0 block'>{children}</span>,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Fertility Specialists */}
        <div className='flex w-full flex-col pb-8 md:mt-0'>
          <h2 className='py-10 text-center font-heading text-2xl font-semibold text-gray-800 dark:text-gray-200 lg:mt-0'>
            Fertility Specialists at {title}
          </h2>
          <div className='mx-auto grid grid-cols-2 gap-3 space-y-0 sm:gap-8 sm:space-y-0 lg:grid-cols-6'>
            {(doctors ?? []).map((item) => (
              <div
                className='mx-auto mb-2 flex transform flex-col items-center justify-start text-center transition-all duration-500 ease-in-out hover:scale-105'
                key={item?.id}
              >
                <Link href={`/fertility-experts/${item?.slug}`} passHref>
                  <div className='space-y-4'>
                    <div className='relative mx-auto h-40 w-40'>
                      <div className='bg-[length: 400%] absolute h-full w-full animate-rotate rounded-full bg-gradient-to-br from-brandPink3/80 to-purple-500/40'></div>
                      <Image
                        quality={85}
                        className='rounded-full bg-transparent shadow-2xl drop-shadow-2xl'
                        src={item?.image?.url}
                        alt={item?.name}
                        width={500}
                        height={500}
                      />
                    </div>
                    <div className='space-y-4'>
                      <div className='space-y-1 text-lg font-medium leading-6'>
                        <h3 className='text-brandDark font-content text-gray-800 dark:text-gray-200'>
                          {item?.name}
                        </h3>
                        <p className='font-content text-sm text-gg-500 dark:text-gg-400'>
                          {item?.designation}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapSection;
