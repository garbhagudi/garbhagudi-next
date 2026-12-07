import { gql } from '@apollo/client';

import apolloClient from 'lib/apollo-graphcms';
import { CITIES, type CityKey } from 'sections/campaigns-bangalore-en/campaigns';

export type CityDoctor = {
  id: string;
  name: string;
  qualification: string | null;
  designation: string | null;
  image: { url: string };
  bio: { raw: unknown } | null;
};

const CITY_DOCTORS_QUERY = gql`
  query CampaignCityDoctors($where: BranchWhereInput) {
    branches(where: $where) {
      doctors(orderBy: order_ASC) {
        id
        name
        qualification
        designation
        order
        image {
          url
        }
        imageUrl
        bio {
          raw
        }
      }
    }
  }
`;

/* Everyone attached to the city's branches, in the website's doctor order.
 * Dr Asha and the embryology team sit on every Bangalore branch, hence the
 * de-duplication. The CMS imageAlt is left out on purpose: it carries "Best
 * IVF Specialist" SEO copy, and these pages make no "best" claims — the
 * cards fall back to the doctor's name. For getStaticProps only. */
export async function getCityDoctors(city: CityKey): Promise<CityDoctor[]> {
  const { data } = await apolloClient.query({
    query: CITY_DOCTORS_QUERY,
    variables: { where: CITIES[city].branchWhere },
  });

  const byId = new Map();
  for (const branch of data.branches) {
    for (const doctor of branch.doctors) byId.set(doctor.id, doctor);
  }

  return [...byId.values()]
    .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
    .map(({ id, name, qualification, designation, image, imageUrl, bio }) => ({
      id,
      name,
      qualification,
      designation,
      image: { url: image?.url || imageUrl },
      bio,
    }))
    .filter((doctor) => doctor.image.url);
}
