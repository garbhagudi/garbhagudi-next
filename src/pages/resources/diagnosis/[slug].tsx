import { RichText } from '@graphcms/rich-text-react-renderer';
import Head from 'next/head';
import BreadCrumbs from 'components/breadcrumbs';
import { useRouter } from 'next/router';
import Loading from 'components/Loading';
import apolloClient from 'lib/apollo-graphcms';
import { gql } from '@apollo/client';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import RichTextIframe from 'components/RichTextIframe';
import baseRichTextRenderers from 'components/richTextRenderers';
const Cta = dynamic(() => import('sections/gg-care/cta'), { ssr: false });
const Share = dynamic(() => import('components/share'), { ssr: false });
export const getStaticProps = async ({ params }) => {
  if (!params?.slug || params.slug === '[slug]' || params.slug === 'undefined') {
    return { redirect: { destination: '/', permanent: false } };
  }
  const { data } = await apolloClient.query({
    query: gql`
      query ($slug: String!) {
        diagnosis(where: { slug: $slug }) {
          id
          slug
          title
          image {
            url
          }
          imageUrl
          content {
            raw
            text
          }
          metaTitle
          metaDescription
        }
      }
    `,
    variables: {
      slug: params.slug,
    },
  });
  if (data?.error || !data.diagnosis) {
    return { redirect: { destination: '/', permanent: false } };
  }
  return {
    props: {
      diagnosis: data.diagnosis,
    },
    revalidate: 180,
  };
};

export const getStaticPaths = async () => {
  const { data } = await apolloClient.query({
    query: gql`
      query {
        diagnoses {
          title
          slug
        }
      }
    `,
  });

  return {
    paths: data.diagnoses.map(({ slug }) => ({ params: { slug } })),
    fallback: true,
  };
};

const Diagnosis = ({ diagnosis }) => {
  const router = useRouter();

  if (router.isFallback) {
    return <Loading />;
  }

  const pageUrl = `https://www.garbhagudi.com/resources/diagnosis/${diagnosis?.slug}`;
  const description = diagnosis?.metaDescription || diagnosis?.content?.text?.slice(0, 160) || '';
  const imageUrl = diagnosis?.image?.url;

  // JSON.stringify escapes quotes; "<" is escaped so content can't close the script tag
  const toJsonLd = (data: object) => ({
    __html: JSON.stringify(data).replace(/</g, '\\u003c'),
  });

  const breadcrumbsJsonLd = toJsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Resources',
        item: 'https://www.garbhagudi.com/resources',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Diagnosis',
        item: 'https://www.garbhagudi.com/resources/diagnosis',
      },
      { '@type': 'ListItem', position: 3, name: diagnosis?.title, item: pageUrl },
    ],
  });

  const productJsonLd = toJsonLd({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: diagnosis?.title,
    ...(imageUrl && { image: imageUrl }),
    description,
    brand: { '@type': 'Brand', name: 'GarbhaGudi IVF Centre' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '604' },
  });

  const title = diagnosis?.metaTitle || `${diagnosis?.title} | GarbhaGudi`;
  const ogTitle = diagnosis?.metaTitle || `${diagnosis?.title} | GarbhaGudi IVF Centre`;
  return (
    <div>
      <Head>
        {/* Primary Tags */}
        <link rel='canonical' href={pageUrl} />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <title>{title}</title>
        <meta name='title' content={ogTitle} />
        <meta name='description' content={description} />

        {/* Open Graph / Facebook */}

        <meta property='og:title' content={ogTitle} />
        <meta property='og:site_name' content='GarbhaGudi IVF Centre' />
        <meta property='og:url' content={pageUrl} />
        <meta property='og:description' content={description} />
        <meta property='og:type' content='website' />
        <meta property='og:image' content={diagnosis?.image?.url} />

        {/* Twitter*/}

        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:site' content='@garbhagudiivf' />
        <meta name='twitter:title' content={ogTitle} />
        <meta name='twitter:description' content={description} />
        <meta name='twitter:image' content={diagnosis?.image?.url} />

        {/* Ld+JSON Data */}
        <script
          id='breadcrumbs-jsonld'
          type='application/ld+json'
          dangerouslySetInnerHTML={breadcrumbsJsonLd}
        />
        <script
          id='review-jsonld'
          type='application/ld+json'
          dangerouslySetInnerHTML={productJsonLd}
        />
      </Head>
      <BreadCrumbs
        link1='/resources/diagnosis'
        text1='Resources'
        link2={'/resources/diagnosis'}
        text2={'Diagnosis'}
        link3={'#'}
        text3={diagnosis?.title}
        link4=''
        text4=''
      />
      <div className='relative overflow-hidden bg-white py-16 dark:bg-gray-800'>
        <div className='hidden lg:absolute lg:inset-y-0 lg:block lg:h-full lg:w-full'>
          <div className='relative mx-auto h-full max-w-prose text-lg' aria-hidden='true'>
            <svg
              className='absolute left-full top-12 translate-x-32 transform'
              width={404}
              height={384}
              fill='none'
              viewBox='0 0 404 384'
            >
              <defs>
                <pattern
                  id='74b3fd99-0a6f-4271-bef2-e80eeafdf357'
                  x={0}
                  y={0}
                  width={20}
                  height={20}
                  patternUnits='userSpaceOnUse'
                >
                  <rect
                    x={0}
                    y={0}
                    width={4}
                    height={4}
                    className='text-gray-200 dark:text-gray-700'
                    fill='currentColor'
                  />
                </pattern>
              </defs>
              <rect width={404} height={384} fill='url(#74b3fd99-0a6f-4271-bef2-e80eeafdf357)' />
            </svg>
            <svg
              className='absolute right-full top-1/2 -translate-x-32 -translate-y-1/2 transform'
              width={404}
              height={384}
              fill='none'
              viewBox='0 0 404 384'
            >
              <defs>
                <pattern
                  id='f210dbf6-a58d-4871-961e-36d5016a0f49'
                  x={0}
                  y={0}
                  width={20}
                  height={20}
                  patternUnits='userSpaceOnUse'
                >
                  <rect
                    x={0}
                    y={0}
                    width={4}
                    height={4}
                    className='text-gray-100 dark:text-gray-700'
                    fill='currentColor'
                  />
                </pattern>
              </defs>
              <rect width={404} height={384} fill='url(#f210dbf6-a58d-4871-961e-36d5016a0f49)' />
            </svg>
            <svg
              className='absolute bottom-12 left-full translate-x-32 transform'
              width={404}
              height={384}
              fill='none'
              viewBox='0 0 404 384'
            >
              <defs>
                <pattern
                  id='d3eb07ae-5182-43e6-857d-35c643af9034'
                  x={0}
                  y={0}
                  width={20}
                  height={20}
                  patternUnits='userSpaceOnUse'
                >
                  <rect
                    x={0}
                    y={0}
                    width={4}
                    height={4}
                    className='text-gray-200 dark:text-gray-700'
                    fill='currentColor'
                  />
                </pattern>
              </defs>
              <rect width={404} height={384} fill='url(#d3eb07ae-5182-43e6-857d-35c643af9034)' />
            </svg>
          </div>
        </div>
        <div className='relative px-4 sm:px-6 lg:px-8'>
          <div className='mx-auto max-w-7xl'>
            <h1>
              <span className='mt-4 block text-center font-heading text-2xl font-bold leading-8 tracking-tight text-gray-800 dark:text-gray-200 sm:text-4xl'>
                {diagnosis?.title}
              </span>
            </h1>
            <figure>
              <Image
                quality={75}
                className='mb-5 mt-10 w-full rounded-lg'
                src={diagnosis?.image?.url}
                alt={diagnosis?.title}
                width={1300}
                height={500}
                priority={true}
              />
            </figure>
            <div className='text-justify text-gray-800 dark:text-gray-200'>
              <RichText
                content={diagnosis?.content?.raw?.children}
                renderers={{
                  ...baseRichTextRenderers,
                  iframe: (props) => <RichTextIframe {...props} />,
                }}
              />
            </div>
            <div>
              <Share pinmedia={diagnosis?.image?.url} />
            </div>
          </div>
        </div>
      </div>
      <Cta />
    </div>
  );
};
export default Diagnosis;
