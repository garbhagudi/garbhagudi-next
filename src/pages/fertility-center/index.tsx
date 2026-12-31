import Link from 'next/link';
import Head from 'next/head';
import apolloClient from 'lib/apollo-graphcms';
import { gql } from '@apollo/client';
import Image from 'next/image';
import BreadCrumbs from 'components/breadcrumbs';
import { generateBreadcrumbSchema } from 'lib/schema-utils';

interface Article {
  articles: {
    articleType: string;
    icon: {
      url: string;
    };
    logoUrl: string;
    slug: string;
    id: string;
    title: string;
  }[];
}

const IndexPage = ({ articles }: Article) => {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://www.garbhagudi.com/' },
    { name: 'Fertility Center', url: 'https://www.garbhagudi.com/fertility-center' },
  ]);

  return (
    <div>
      <Head>
        {/* Primary Tags */}

        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <title>Fertility Centre in Bangalore | GarbhaGudi IVF Centre</title>
        <meta name='title' content='Fertility Centre in Bangalore | GarbhaGudi IVF Centre' />
        <meta
          name='description'
          content='Explore IVF, IUI and male fertility care at GarbhaGudi IVF Centre, meet a fertility specialist and Book a consultation or call for an appointment +91 9108910832.'
        />

        {/* Breadcrumb Schema */}
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: breadcrumbSchema }}
          id='breadcrumbs-jsonld'
        />

        {/* Open Graph / Facebook */}

        <meta property='og:title' content='Fertility Centre in Bangalore | GarbhaGudi IVF Centre' />
        <meta property='og:site_name' content='GarbhaGudi IVF Centre' />
        <meta property='og:url' content='https://garbhagudi.com' />
        <meta
          property='og:description'
          content='Explore IVF, IUI and male fertility care at GarbhaGudi IVF Centre, meet a fertility specialist and Book a consultation or call for an appointment +91 9108910832.'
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
          content='Fertility Centre in Bangalore | GarbhaGudi IVF Centre'
        />
        <meta
          name='twitter:description'
          content='Explore IVF, IUI and male fertility care at GarbhaGudi IVF Centre, meet a fertility specialist and Book a consultation or call for an appointment +91 9108910832.'
        />
        <meta
          name='twitter:image'
          content='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8v87qr57nu07plks7j7nzs'
        />
      </Head>
      <BreadCrumbs text1='Fertility Center' link1='/fertility-center' text2='' link2='' />
      <h1 className='mx-auto max-w-7xl pt-12 text-center font-heading text-4xl font-semibold'>
        Fertility Centre in Bangalore
      </h1>
      <p className='mx-auto max-w-7xl px-1 pt-6 text-center font-content font-semibold'>
        Just starting to ask questions, or ready to plan fertility treatment? Choose the service you
        need below. At GarbhaGud IVF Centre, a fertility specialist reads your medical reports and
        walks you through each option.
      </p>
      <div className='mx-auto flex max-w-7xl py-6 sm:py-12'>
        <div className='mx-auto grid grid-cols-1 gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
          {articles.map((item) => (
            <Link href={`fertility-center/${item?.slug}`} passHref key={item?.id} className='group'>
              <div className='mx-auto flex w-80 cursor-pointer rounded-2xl border-2 border-solid border-brandPink px-4 py-3 transition-colors duration-100 hover:border-transparent hover:bg-brandPink hover:text-white dark:border-gray-600 dark:hover:bg-gray-600 md:w-96'>
                <div className='w-1/3'>
                  <Image
                    quality={85}
                    className='h-24 w-24 rounded-lg object-cover transition-all duration-300 group-hover:grayscale-0 dark:grayscale'
                    src={
                      item?.logoUrl ||
                      'https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8vb8nw585l07plf4sf8qyo'
                    }
                    alt={item?.title}
                    width={100}
                    height={100}
                    loading='lazy'
                  />
                </div>
                <div className='flex w-2/3 flex-col justify-center text-center text-gray-800 dark:text-gray-200'>
                  <p className='font-lexend text-xl font-medium'>{item?.title}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IndexPage;

export const getStaticProps = async () => {
  const { data } = await apolloClient.query({
    query: gql`
      query {
        articles(where: { articleType: fertilityCenter }) {
          icon {
            url
          }
          logoUrl
          slug
          id
          title
        }
      }
    `,
  });
  return {
    props: {
      articles: data.articles,
    },
    revalidate: 180,
  };
};
