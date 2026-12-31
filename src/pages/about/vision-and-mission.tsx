import React from 'react';
import Head from 'next/head';
import BreadCrumbs from 'components/breadcrumbs';
import Image from 'next/image';
import Link from 'next/link';

const VisionMission = () => {
  function addBreadcrumbsJsonLd() {
    return {
      __html: `{
          "@context": "https://schema.org/",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": "1",
              "name": "Home",
              "item": "https://www.garbhagudi.com/"
            },
            {
              "@type": "ListItem",
              "position": "2",
              "name": "About",
              "item": "https://www.garbhagudi.com/about/overview"
            },
            {
              "@type": "ListItem",
              "position": "3",
              "name": "Mission & Vision",
              "item": "https://www.garbhagudi.com/about/vision-and-mission"
            }
          ]
        }`,
    };
  }
  return (
    <div>
      <Head>
        {/* Primary Tags */}

        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <title>Vision &amp; Mission | GarbhaGudi IVF Centre</title>
        <meta name='title' content='Vision &amp; Mission | GarbhaGudi IVF Centre' />
        <meta
          name='description'
          content='Dr Asha S Vijay founded GarbhaGudi IVF Centre to help couples in Bangalore understand infertility, its treatment and its cost.'
        />

        {/* Open Graph / Facebook */}

        <meta property='og:title' content='Vision and Mission | GarbhaGudi IVF Centre' />
        <meta property='og:site_name' content='GarbhaGudi IVF Centre' />
        <meta property='og:url' content='https://garbhagudi.com' />
        <meta
          property='og:description'
          content='Dr Asha S Vijay founded GarbhaGudi IVF Centre to help couples in Bangalore understand infertility, its treatment and its cost.'
        />
        <meta property='og:type' content='website' />
        <meta
          property='og:image'
          content='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8v87qr57nu07plks7j7nzs'
        />

        {/* Twitter*/}

        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:site' content='@garbhagudiivf' />
        <meta name='twitter:title' content=' | GarbhaGudi IVF Centre' />
        <meta
          name='twitter:description'
          content='Dr Asha S Vijay founded GarbhaGudi IVF Centre to help couples in Bangalore understand infertility, its treatment and its cost.'
        />
        <meta
          name='twitter:image'
          content='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8v87qr57nu07plks7j7nzs'
        />
        <script
          id='breadcrumbs-jsonld'
          type='application/ld+json'
          dangerouslySetInnerHTML={addBreadcrumbsJsonLd()}
        />
      </Head>
      <BreadCrumbs
        text1='About'
        link1='/about/overview'
        text2='Mission &amp; Vision'
        link2='#'
        link3={''}
        text3={''}
        link4={''}
        text4={''}
      />
      <section className='body-font text-gray-800 dark:text-gray-200'>
        <div className='container mx-auto px-5 py-24'>
          <h1 className='pb-16 text-center font-heading text-4xl font-bold underline lg:text-5xl'>
            Mission & Vision of GarbhaGudi
          </h1>
          <div className='-mx-4 -mb-10 flex flex-wrap text-center'>
            <div className='mb-10 px-4 sm:w-1/2'>
              <h2 className='title-font mb-3 mt-6 font-heading text-3xl font-semibold text-gray-800 dark:text-gray-200'>
                Vision
              </h2>
              <div className='h-64 overflow-hidden rounded-lg'>
                <Image
                  quality={85}
                  alt='content'
                  className='mb-2 h-full w-full object-cover object-center'
                  src='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8in1bg3ple07plyuim0she'
                  width={500}
                  height={500}
                />
              </div>

              <p className='text-brandDark mt-2 text-left font-content text-lg leading-relaxed'>
                A mission, followed with dedication and hard work, becomes a vision. Ours is to
                reach more people with detailed information about infertility and its treatment, and
                to build GarbhaGudi IVF Centre into a reproductive health university grounded in a
                strong scientific approach, ethical values and a humane touch.
              </p>
            </div>
            <div className='mb-10 px-4 sm:w-1/2'>
              <h2 className='title-font mb-3 mt-6 font-heading text-3xl font-semibold text-gray-800 dark:text-gray-200'>
                Mission
              </h2>
              <div className='h-64 overflow-hidden rounded-lg'>
                <Image
                  quality={85}
                  alt='content'
                  className='mb-2 h-full w-full object-cover object-center'
                  src='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8in1c33pli07pl9dmbstur'
                  width={500}
                  height={500}
                />
              </div>

              <p className='text-brandDark mt-2 text-left font-content text-lg leading-relaxed'>
                <Link href='/fertility-experts/dr-asha-s-vijay' className='text-gg-500 underline'>
                  Dr Asha S Vijay (MBBS, DNB (OBG), DGO, PGD-RM&E)
                </Link>
                completed her postgraduate training in Obstetrics & Gynaecology at Bangalore Medical
                College. She began her career at Kidwai Institute of Oncology, Bangalore, and later
                set up her own practice at Sannidhi Multi-Specialty Hospital. Over the years she saw
                how many infertility patients struggled, and how many had no one to explain the
                condition, its treatment, its cost or its procedures. She set out to change that.
                GarbhaGud IVF Centre is the result of that mission.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VisionMission;
