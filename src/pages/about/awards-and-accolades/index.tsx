import apolloClient from 'lib/apollo-graphcms';
import { gql } from '@apollo/client';
import Link from 'next/link';
import BreadCrumbs from 'components/breadcrumbs';
import Head from 'next/head';
import Image from 'next/image';

export const getStaticProps = async () => {
  const { data } = await apolloClient.query({
    query: gql`
      query {
        awards(orderBy: createdAt_DESC) {
          id
          title
          slug
          image {
            url
          }
          imageUrl
        }
      }
    `,
  });

  return {
    props: {
      award: data.awards,
    },
    revalidate: 180,
  };
};

interface Award {
  award: {
    id: string;
    title: string;
    slug: string;
    image: {
      url: string;
    };
    imageUrl: string;
  }[];
}

const Awards = ({ award }: Award) => {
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
              "name": "Awards & Accolades",
              "item": "https://www.garbhagudi.com/about/awards-and-accolades"
            }
          ]
        }`,
    };
  }
  return (
    <div>
      <Head>
        {/* Primary Tags */}
        <link rel='dns-prefetch' href='https://media.graphassets.com' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <title>Awards &amp; Certifications | GarbhaGudi IVF Centre</title>
        <meta name='title' content={`Awards & Certifications | GarbhaGudi IVF Centre`} />
        <meta
          name='description'
          content='See the awards and certifications GarbhaGudi IVF Centre has received, with the awarding body and year for each. Talk to our team to learn more.'
        />

        {/* Open Graph / Facebook */}

        <meta property='og:title' content={`Awards & Certifications | GarbhaGudi IVF Centre`} />
        <meta property='og:site_name' content='GarbhaGudi IVF Centre' />
        <meta property='og:url' content='https://garbhagudi.com' />
        <meta
          property='og:description'
          content='See the awards and certifications GarbhaGudi IVF Centre has received, with the awarding body and year for each. Talk to our team to learn more.'
        />
        <meta property='og:type' content='website' />
        <meta
          property='og:image'
          content='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8v87qr57nu07plks7j7nzs'
        />

        {/* Twitter*/}

        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:site' content='@garbhagudiivf' />
        <meta name='twitter:title' content={`Awards & Certifications | GarbhaGudi IVF Centre`} />
        <meta
          name='twitter:description'
          content='See the awards and certifications GarbhaGudi IVF Centre has received, with the awarding body and year for each. Talk to our team to learn more.'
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
        link1='/about/overview'
        text1='About'
        text2={`Awards & Accolades`}
        link2={`/about/awards-and-accolades`}
        link3={''}
        text3={''}
        link4={''}
        text4={''}
      />
      <div className='relative px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-28 lg:pt-24'>
        <div className='absolute inset-0'>
          <div className='h-1/3 bg-white dark:bg-gray-800 sm:h-2/3' />
        </div>
        <div className='relative mx-auto max-w-7xl'>
          <div className='text-center'>
            <h1 className='font-heading text-3xl font-extrabold tracking-tight text-gray-800 drop-shadow-xl dark:text-gray-200 sm:text-4xl'>
              Awards and Accolades
            </h1>
          </div>
          <div className='w mx-auto mt-12 grid max-w-xl gap-8 lg:max-w-none lg:grid-cols-3'>
            {award?.map((item) => (
              <div
                key={item?.id}
                className='flex flex-col overflow-hidden rounded-lg shadow-lg duration-300 hover:-translate-x-2 hover:-translate-y-2 hover:shadow-2xl hover:transition-all'
              >
                <Link href={`/about/awards-and-accolades/${item?.slug}`} passHref>
                  <div className='flex-shrink-0'>
                    <Image
                      quality={85}
                      className='h-38 w-full cursor-pointer rounded-t-lg object-contain'
                      src={item?.image?.url}
                      alt={item?.title}
                      width={500}
                      height={200}
                      priority
                    />
                  </div>
                </Link>
                <div className='flex flex-1 flex-col justify-between p-6 text-gray-800 dark:bg-gray-700 dark:text-gray-200'>
                  <div className='flex-1'>
                    <Link href={`/about/awards-and-accolades/${item?.slug}`} passHref>
                      <p className='cursor-pointer font-heading text-lg font-semibold'>
                        {item?.title}
                      </p>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Awards;
