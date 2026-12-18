import Link from 'next/link';
import Head from 'next/head';
import apolloClient from 'lib/apollo-graphcms';
import { gql } from '@apollo/client';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import BreadCrumbs from 'components/breadcrumbs';
import { generateBreadcrumbSchema } from 'lib/schema-utils';
const Cta = dynamic(() => import('sections/gg-care/cta'), { ssr: false });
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
    { name: 'Solutions', url: 'https://www.garbhagudi.com/solutions' },
  ]);

  return (
    <div>
      <Head>
        {/* Primary Tags */}

        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <title>
          Explore the Different Options For Fertility Treatments | GarbhaGudi IVF Centre
        </title>
        <meta name='title' content='Solutions | GarbhaGudi IVF Centre' />
        <meta
          name='description'
          content='Explore fertility treatments IVF/IUI/ICSI at GarbhaGudi IVF Centre.Book a consultation or call for an appointment +91 9108910832.'
        />

        {/* Breadcrumb Schema */}
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: breadcrumbSchema }}
          id='breadcrumbs-jsonld'
        />

        {/* Open Graph / Facebook */}

        <meta property='og:title' content='Solutions | GarbhaGudi IVF Centre' />
        <meta property='og:site_name' content='GarbhaGudi IVF Centre' />
        <meta property='og:url' content='https://garbhagudi.com' />
        <meta
          property='og:description'
          content='Explore fertility treatments IVF/IUI/ICSI at GarbhaGudi IVF Centre.Book a consultation or call for an appointment +91 9108910832.'
        />
        <meta property='og:type' content='website' />
        <meta
          property='og:image'
          content='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8v87qr57nu07plks7j7nzs'
        />

        {/* Twitter*/}

        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:site' content='@garbhagudiivf' />
        <meta name='twitter:title' content='Solutions | GarbhaGudi IVF Centre' />
        <meta
          name='twitter:description'
          content='Explore fertility treatments IVF/IUI/ICSI at GarbhaGudi IVF Centre.Book a consultation or call for an appointment +91 9108910832.'
        />
        <meta
          name='twitter:image'
          content='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8v87qr57nu07plks7j7nzs'
        />
      </Head>
      <BreadCrumbs text1='Solutions' link1='/solutions' text2='' link2='' />
      <h1 className='mx-auto max-w-7xl pt-12 text-center font-heading text-4xl font-semibold'>
        Treatments For All Fertility Issues
      </h1>
      <p className='mx-auto max-w-7xl px-1 pt-6 text-center font-content font-semibold'>
        Every couple's situation is different, so every plan starts with your test reports. Browse
        the treatments below, then talk to a fertility specialist about which ones fit you.
      </p>
      <div className='mx-auto flex max-w-7xl py-6 sm:py-12'>
        <div className='mx-auto grid grid-cols-1 gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
          {articles?.map((item) => (
            <Link href={`solutions/${item?.slug}`} passHref key={item?.id} className='group'>
              <div className='mx-auto flex w-80 cursor-pointer rounded-2xl border-2 border-solid border-brandPink px-4 py-3 transition-colors duration-100 hover:border-transparent hover:bg-brandPink hover:text-white dark:border-gray-600 dark:hover:bg-gray-600 md:w-96'>
                <div className='w-1/3'>
                  <Image
                    quality={85}
                    className='h-24 w-24 rounded-lg object-cover transition-all duration-300 group-hover:grayscale-0 dark:grayscale'
                    src={
                      item?.logoUrl ||
                      'https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8vedmm58v307plpau6ntfd'
                    }
                    alt='Infertility treatment at GarbhaGudi IVF Centre, Bangalore'
                    width={100}
                    height={100}
                    loading='lazy'
                  />
                </div>
                <div className='flex w-2/3 flex-col justify-center text-center text-gray-800 dark:text-gray-200'>
                  <p className='line-clamp-2 font-lexend text-xl font-medium'>{item?.title}</p>
                </div>
              </div>
            </Link>
          ))}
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
        articles(where: { articleType: solutions }) {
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
