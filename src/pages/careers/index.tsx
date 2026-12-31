import Link from 'next/link';
import { gql } from '@apollo/client';
import Head from 'next/head';
import BreadCrumbs from 'components/breadcrumbs';
import apolloClient from 'lib/apollo-graphcms';
import Image from 'next/image';
import dynamic from 'next/dynamic';
const Cta = dynamic(() => import('sections/gg-care/cta'), { ssr: false });

interface CareerProps {
  position: string;
  slug: string;
  location: string;
  id: string;
  experience: string;
  qualification: string;
  image: {
    url: string;
  };
}
const IndexPage = ({ careers }) => {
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
              "name": "Careers",
              "item": "https://www.garbhagudi.com/careers"
            }
          ]
        }`,
    };
  }
  return (
    <div>
      <Head>
        {/* Preload main image */}
        <link
          rel='preload'
          href='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8v87su57o607pl1ryd58m2'
          as='image'
        />
        {/* Preconnect to external resources */}
        <link rel='dns-prefetch' href='https://ap-south-1.graphassets.com' />
        {/* Primary Tags */}
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <title>Careers | GarbhaGudi</title>
        <meta name='title' content='Careers in Fertility Care, Bangalore | GarbhaGudi IVF Centre' />
        <meta
          name='description'
          content='Want a career in fertility care? See open roles at GarbhaGudi IVF Centre in Bangalore, Hosur, Davanagere and Tumkur, from nursing to marketing. Apply online.'
        />

        {/* Open Graph / Facebook */}

        <meta
          property='og:title'
          content='Careers in Fertility Care, Bangalore | GarbhaGudi IVF Centre'
        />
        <meta property='og:site_name' content='GarbhaGudi IVF Centre' />
        <meta property='og:url' content='https://garbhagudi.com' />
        <meta
          property='og:description'
          content='Want a career in fertility care? See open roles at GarbhaGudi IVF Centre in Bangalore, Hosur, Davanagere and Tumkur, from nursing to marketing. Apply online.'
        />
        <meta property='og:type' content='website' />
        <meta
          property='og:image'
          content='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8v87su57o607pl1ryd58m2'
        />

        {/* Twitter*/}

        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:site' content='@garbhagudiivf' />
        <meta
          name='twitter:title'
          content='Careers in Fertility Care, Bangalore | GarbhaGudi IVF Centre'
        />
        <meta
          name='twitter:description'
          content='Want a career in fertility care? See open roles at GarbhaGudi IVF Centre in Bangalore, Hosur, Davanagere and Tumkur, from nursing to marketing. Apply online.'
        />
        <meta
          name='twitter:image'
          content='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8v87su57o607pl1ryd58m2'
        />

        <script
          id='breadcrumbs-jsonld'
          type='application/ld+json'
          dangerouslySetInnerHTML={addBreadcrumbsJsonLd()}
        />
      </Head>
      <BreadCrumbs
        text1='Careers'
        link1={'/careers'}
        link2={''}
        text2={''}
        link3={''}
        text3={''}
        link4={''}
        text4={''}
      />
      <div className='mx-auto max-w-7xl'>
        <div>
          <h1 className='py-6 text-center font-heading text-2xl font-bold text-gray-800 dark:text-gray-200 sm:text-4xl'>
            Careers at GarbhaGudi IVF Centre, Bangalore
          </h1>
          <Link href='/about/awards-and-accolades/garbhagudi-certified-healthy-workplace'>
            <div>
              <Image
                quality={85}
                src='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8iqmee3ps107pl57mgs6ms'
                alt='arogya world banner'
                className='rounded-xl'
                width={1524}
                height={764}
                priority
              />
            </div>
          </Link>
        </div>
        <div className='px-2 text-gray-800 dark:text-gray-200'>
          <div className='mb-4 pt-12 text-center font-heading text-2xl font-semibold sm:text-4xl'>
            Careers at GarbhaGudi
          </div>
          <p className='mx-auto mt-4 max-w-7xl py-2 font-content text-lg'>
            At GarbhaGudi, we’re all on a mission to transform the way infertility is treated, one
            patient at a time.{' '}
          </p>
          <div className='mx-auto mt-2 max-w-7xl font-content text-lg'>
            We question old habits and keep looking for clearer, kinder ways to care for every
            patient who walks in. Here you take on real responsibility early, see what your work
            changes each day and grow quickly.
          </div>
          <div className='mx-auto mt-2 max-w-7xl font-content text-lg'>
            If you feel that you need an organization where you can do your best work, apply now!
          </div>
        </div>
        <div className='pt-8 text-center font-heading text-3xl font-semibold'>
          Current Opportunities
        </div>
        <div className='container mx-auto mb-2 flex w-full items-center justify-center'>
          <div className='mt-6 grid grid-cols-1 gap-6 px-3 pb-6 md:grid-cols-2 lg:grid-cols-3'>
            {careers?.map((items: CareerProps) => (
              <Link
                href={`careers/${items?.slug}`}
                passHref
                key={items?.id}
                className='group h-full'
              >
                <div className='flex h-full flex-col rounded-lg border bg-gradient-to-br from-pink-50 to-purple-50 shadow-md duration-300 hover:-translate-x-2 hover:-translate-y-2 hover:bg-gradient-to-br hover:from-pink-100 hover:via-brandPurple2 hover:to-brandPurple hover:shadow-2xl hover:transition-all dark:border-gray-600 dark:from-gray-800 dark:to-slate-800 dark:hover:from-gray-700 dark:hover:to-transparent'>
                  <div className='flex flex-1 flex-col justify-between p-4 leading-normal'>
                    <div className='flex items-center space-x-2'>
                      <Image
                        quality={85}
                        src={items?.image?.url}
                        alt={items?.position}
                        className='h-24 w-24 shrink-0 object-contain'
                        width={100}
                        height={100}
                        loading='lazy'
                      />
                      <h5 className='mb-2 font-content text-xl font-bold tracking-tight text-gray-800 dark:text-gray-200'>
                        {items?.position}
                      </h5>
                    </div>
                    <div className='flex-1 text-gray-800 dark:text-gray-200'>
                      <p className='mb-1 font-content text-sm font-semibold'>
                        Location: {items?.location}
                      </p>
                      <p className='mb-1 font-content text-sm font-semibold'>
                        Experience: {items?.experience}
                      </p>
                      <p className='mb-1 font-content text-sm font-semibold'>
                        Qualification: {items?.qualification}
                      </p>
                    </div>
                    <button className='mt-4 w-32 rounded-lg border-2 border-gg-500 px-3 py-1.5 font-content font-semibold hover:bg-brandPink hover:text-white dark:border-gray-500 group-hover:dark:border-gg-500'>
                      Apply Now
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <Cta />
    </div>
  );
};

export default IndexPage;

export const getStaticProps = async () => {
  const { data } = await apolloClient.query({
    query: gql`
      query {
        careers(orderBy: publishedAt_DESC) {
          position
          slug
          location
          id
          experience
          qualification
          image {
            url
          }
        }
      }
    `,
  });

  return {
    props: {
      careers: data.careers,
    },
    revalidate: 180,
  };
};
