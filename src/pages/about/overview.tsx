import apolloClient from 'lib/apollo-graphcms';
import Link from 'next/link';
import Head from 'next/head';
import { gql } from '@apollo/client';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import BreadCrumbs from 'components/breadcrumbs';
import { generateBreadcrumbSchema } from 'lib/schema-utils';
const Header = dynamic(() => import('sections/about/header'), { ssr: true });
const CoreVision = dynamic(() => import('sections/about/coreVision'), { ssr: false });
const Overview = ({ directors }) => {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://www.garbhagudi.com/' },
    { name: 'About', url: 'https://www.garbhagudi.com/about/overview' },
  ]);

  return (
    <div>
      <Head>
        {/* Primary Tags */}

        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <title>About GarbhaGudi IVF Centre: Fertility Care Since 2011</title>
        <meta name='title' content='About GarbhaGudi IVF Centre: Fertility Care Since 2011' />
        <meta
          name='description'
          content='Founded in 2011 by Dr Asha S Vijay, GarbhaGudi IVF Centre has 10 fertility centres in Karnataka and Tamil Nadu. Meet our founders and read our values.'
        />

        {/* Breadcrumb Schema */}
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: breadcrumbSchema }}
          id='breadcrumbs-jsonld'
        />

        {/* Open Graph / Facebook */}

        <meta
          property='og:title'
          content='About GarbhaGudi IVF Centre: Fertility Care Since 2011'
        />
        <meta property='og:site_name' content='GarbhaGudi IVF Centre' />
        <meta property='og:url' content='https://garbhagudi.com' />
        <meta
          property='og:description'
          content='Founded in 2011 by Dr Asha S Vijay, GarbhaGudi IVF Centre has 10 fertility centres in Karnataka and Tamil Nadu. Meet our founders and read our values.'
        />
        <meta property='og:type' content='website' />
        <meta
          property='og:image'
          content='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8v87qr57nu07plks7j7nzs'
        />

        {/* Twitter*/}

        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:site' content='@garbhagudiivf' />
        <meta
          name='twitter:title'
          content='About GarbhaGudi IVF Centre: Fertility Care Since 2011'
        />
        <meta
          name='twitter:description'
          content='Founded in 2011 by Dr Asha S Vijay, GarbhaGudi IVF Centre has 10 fertility centres in Karnataka and Tamil Nadu. Meet our founders and read our values.'
        />
        <meta
          name='twitter:image'
          content='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8v87qr57nu07plks7j7nzs'
        />
      </Head>
      <BreadCrumbs text1='About' link1='/about/overview' text2='' link2='' />
      <Header />
      <div className='bg-white dark:bg-gray-800'>
        <div className='mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-24'>
          <div className='space-y-12 lg:grid lg:grid-cols-3 lg:gap-8 lg:space-y-0'>
            <div className='space-y-5 sm:space-y-4'>
              <h2 className='font-content text-4xl font-bold tracking-tight text-gray-800 dark:text-gray-200 sm:text-5xl md:text-6xl'>
                Founders and Directors
              </h2>
            </div>
            <div className='lg:col-span-2'>
              <ul className='space-y-12 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 sm:space-y-0 lg:gap-x-8'>
                {directors.map((item) => (
                  <li key={item.id}>
                    <Link href={`/about/executive-team/${item.slug}`} passHref>
                      <div className='space-y-4'>
                        <div className='aspect-square'>
                          <Image
                            quality={85}
                            className='object-fit h-96 w-96 rounded-3xl shadow-2xl'
                            src={item?.image?.url}
                            alt={item.name}
                            width={1000}
                            height={700}
                            loading='lazy'
                          />
                        </div>
                        <div className='space-y-2 text-lg font-medium leading-6'>
                          <h3 className='text-brandDark font-heading text-2xl font-semibold'>
                            {item.name}
                          </h3>
                          <p className='font-qs text-sm font-semibold text-gg-500 dark:text-gg-400'>
                            {item.details}
                          </p>
                        </div>
                        <div className='text-lg'>
                          <p className='font-content text-gray-800 dark:text-gray-200'>
                            {item.description}
                          </p>
                          <p className='mt-3 cursor-pointer font-content text-sm text-brandPurple2 underline hover:text-brandPink'>
                            Read More {'>'}{' '}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <CoreVision />
        </div>
      </div>
    </div>
  );
};

export default Overview;

export const getStaticProps = async () => {
  const { data } = await apolloClient.query({
    query: gql`
      query {
        directors {
          name
          details
          slug
          image {
            url
          }
          imageUrl
          id
          description
        }
      }
    `,
  });
  return {
    props: {
      directors: data.directors,
    },
    revalidate: 180,
  };
};
