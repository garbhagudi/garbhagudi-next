import GarbhaGudiWay from 'sections/tools/gg-way';
import Head from 'next/head';
import BreadCrumbs from 'components/breadcrumbs';
import { generateBreadcrumbSchema } from 'lib/schema-utils';

const GGWays = () => {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://www.garbhagudi.com/' },
    { name: 'About', url: 'https://www.garbhagudi.com/about/overview' },
    { name: 'GarbhaGudi Way', url: 'https://www.garbhagudi.com/about/garbhagudi-way' },
  ]);

  return (
    <div>
      <Head>
        {/* Primary Tags */}

        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <title>The GarbhaGudi Way: Our 11 Guiding Principles | GarbhaGudi IVF Centre</title>
        <meta name='title' content='About | GarbhaGudi IVF Centre' />
        <meta
          name='description'
          content='How the GarbhaGudi IVF Centre team in works: 11 principles that shape how we welcome couples, take responsibility and act with transparency.'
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
          content='The GarbhaGudi Way: Our 11 Guiding Principles | GarbhaGudi IVF Centre'
        />
        <meta property='og:site_name' content='GarbhaGudi IVF Centre' />
        <meta property='og:url' content='https://garbhagudi.com' />
        <meta
          property='og:description'
          content='How the GarbhaGudi IVF Centre team in works: 11 principles that shape how we welcome couples, take responsibility and act with transparency.'
        />
        <meta property='og:type' content='website' />
        <meta
          property='og:image'
          content='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8v87qr57nu07plks7j7nzs'
        />

        {/* Twitter*/}

        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:site' content='@garbhagudiivf' />
        <meta name='twitter:title' content='GarbhaGudi | GarbhaGudi IVF Centre' />
        <meta
          name='twitter:description'
          content='How the GarbhaGudi IVF Centre team in works: 11 principles that shape how we welcome couples, take responsibility and act with transparency.'
        />
        <meta
          name='twitter:image'
          content='https://ap-south-1.graphassets.com/ATvkR6mxuRke4HGT9LQrhz/cms8v87qr57nu07plks7j7nzs'
        />
      </Head>
      <BreadCrumbs text1='About' link1='/about/overview' text2='GarbhaGudi Way' link2='' />
      <GarbhaGudiWay />
    </div>
  );
};

export default GGWays;
