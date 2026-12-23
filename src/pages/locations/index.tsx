import Banner from 'sections/location/banner';
import apolloClient from 'lib/apollo-graphcms';
import { gql } from '@apollo/client';
import Link from 'next/link';
import Image from 'next/image';
import Head from 'next/head';
import BreadCrumbs from 'components/breadcrumbs';
import { generateBreadcrumbSchema } from 'lib/schema-utils';

const Locations = ({ branches }) => {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://www.garbhagudi.com/' },
    { name: 'Locations', url: 'https://www.garbhagudi.com/locations' },
  ]);

  return (
    <div>
      <Head>
        {/* Primary Tags */}
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <title>
          IVF and Fertility Centres in Bangalore, Davanagere & Hosur | GarbhaGudi IVF Centre
        </title>
        <meta
          name='title'
          content='IVF and Fertility Centres in Bangalore, Davanagere & Hosur | GarbhaGudi IVF Centre'
        />
        <meta
          name='description'
          content='Find a GarbhaGudi IVF Centre near you: 10 centres across Bangalore, Davanagere and Hosur. See each address and Book a consultation or call for an appointment +91 9108910832.'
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
          content='IVF and Fertility Centres in Bangalore, Davanagere & Hosur | GarbhaGudi IVF Centrea'
        />
        <meta property='og:site_name' content='GarbhaGudi IVF Centre' />
        <meta property='og:url' content='https://garbhagudi.com' />
        <meta
          property='og:description'
          content='Find a GarbhaGudi IVF Centre near you: 10 centres across Bangalore, Davanagere and Hosur. See each address and Book a consultation or call for an appointment +91 9108910832.'
        />
        <meta property='og:type' content='website' />
        <meta
          property='og:image'
          content='Find a GarbhaGudi IVF Centre near you: 10 centres across Bangalore, Davanagere and Hosur. See each address and Book a consultation or call for an appointment +91 9108910832.'
        />

        {/* Twitter*/}

        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:site' content='@garbhagudiivf' />
        <meta
          name='twitter:title'
          content='IVF and Fertility Centres in Bangalore, Davanagere & Hosur | GarbhaGudi IVF Centre'
        />
        <meta
          name='twitter:description'
          content='GarbhaGudi is a place where dreams come alive, hopes never fade, and possibilities never end. We ceaselessly work to help you cherish the golden moment of holding your little bundles of joy.'
        />
        <meta
          name='twitter:image'
          content='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/OcUgBsZ5SLu7zAASMeqt'
        />
        <link rel='canonical' href='https://garbhagudi.com/locations' />
      </Head>
      <BreadCrumbs text1='Locations' link1='/locations' text2='' link2='' />
      <div className=''>
        <Banner branchTitle={''} />
        <h1 className='pt-10 text-center font-heading text-3xl font-bold lg:pt-16 lg:text-4xl'>
          Find a Centre Near You
        </h1>
        <div className='mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 py-10 lg:py-16'>
          {branches.map((items) => (
            <Link
              href={`locations/${items?.slug}`}
              key={items?.id}
              className='rounded-xl transition-all duration-150 hover:shadow-2xl'
            >
              <div className='mx-auto flex max-w-sm flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-brandPink'>
                <div className='overflow-hidden'>
                  <Image
                    quality={50}
                    src={items?.branchPictureUrl}
                    alt='GarbhaGudi IVF Centre, locations'
                    width={480}
                    height={100}
                    className='h-80 overflow-hidden transition-all duration-500 hover:scale-125'
                    loading='lazy'
                  />
                </div>
                <div className='flex w-full items-center justify-evenly border-t-2 border-brandPink px-3 py-3'>
                  <div className='ml-4 font-heading text-xl font-bold'>{items?.title}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Locations;

export const getStaticProps = async () => {
  const { data } = await apolloClient.query({
    query: gql`
      query {
        branches {
          branchPicture {
            url
          }
          branchPictureUrl
          title
          slug
          id
        }
      }
    `,
  });

  return {
    props: {
      branches: data.branches,
    },
    revalidate: 180,
  };
};
